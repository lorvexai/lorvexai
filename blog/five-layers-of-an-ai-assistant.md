---
title: "Five layers of an AI assistant, and how to tell which one is failing"
date: 2026-12-27
excerpt: Prompt, context, harness, loop and graph are five places an AI assistant can go wrong. Here is what each one does in a bank, with tested Python to find the layer at fault. Part 1 of a series on engineering the AWB assistant.
series: Engineering the AWB assistant
seriesPart: 1
seriesTotal: 5
topic: Agents
tags:
  - AI engineering
  - Agents
  - Python
  - Series
---

*Part 1 of "Engineering the AWB assistant", a hands-on companion to [The AWB Build](/articles/why-rag-demos-fail-in-regulated-banks/). That series explains what to control. This one shows how to build and test it.*

The regulatory assistant at Avon & Wessex Bank plc (AWB), a fictional UK bank, gives a wrong answer. Someone rewrites the prompt. It gets that question right and three others wrong. A week later the prompt is twice as long and nobody trusts it.

The prompt may never have been the problem. An assistant has several layers, and a fault in one often looks like a fault in another. Find the layer first, then fix it.

## The five layers

| Layer | The question it answers | At AWB |
|---|---|---|
| **Prompt** | Are the instructions clear? | "Cite a passage for every claim, or refuse" |
| **Context** | Did the model see the right evidence? | The rule in force on the date asked, and nothing the user may not read |
| **Harness** | What surrounds the model and enforces the rules? | Tool permissions, citation checks, retries and logs |
| **Loop** | When does it try again, and when does it stop? | Search again if evidence is thin, up to a fixed limit |
| **Graph** | How do steps, agents and people connect? | Draft, then verify, then a named person approves |

Each layer wraps the one before it. The prompt is part of the context. The harness runs the model with that context. The loop repeats that run. The graph connects loops, checks and people.

## A note on the names

These terms are new and people use them differently. IBM describes [loop engineering](https://www.ibm.com/think/topics/loop-engineering) as designing workflows that guide an agent towards a goal over repeated steps. DataCamp describes [graph engineering](https://www.datacamp.com/tutorial/graph-engineering-guide) as making the control flow explicit in code, and notes that some people dismiss the label. Some writers, including [Hugo Bowne-Anderson](https://www.oreilly.com/radar/stop-overengineering-your-agent-harness/), treat the loop as one of the harness's jobs.

I use the names as labels for five different kinds of fault. If the words change next year, the faults will still be there.

## The same symptom, five causes

An analyst reports: "It gave me the wrong treatment." Here are five ways that can happen.

- **Prompt.** The right rule was there, but the instructions did not say what to do when two rules conflict.
- **Context.** The assistant was shown last year's rule.
- **Harness.** The answer cited a passage that was never retrieved, and nothing checked it.
- **Loop.** The assistant ran the same search until it hit its limit, then answered with what it had.
- **Graph.** The draft went out without the verification step.

Only the first one is fixed by editing the prompt.

## Find the layer with a run record

You can sort most faults without asking a model, as long as you recorded the run. This example uses Python 3.10 or later and only the standard library. It is written for this article and is not taken from the book's repository.

```python
from collections import Counter
from dataclasses import dataclass


@dataclass(frozen=True)
class Run:
    needed: frozenset[str]           # passages an expert says the answer needs
    shown: frozenset[str]            # passages the model was given
    cited: frozenset[str]            # passages the answer cites
    allowed_tools: frozenset[str]
    calls: tuple[tuple[str, str], ...]  # each tool call and its arguments
    hit_limit: bool                  # stopped by the step limit
    required_steps: frozenset[str]   # for example, verify and approve
    completed_steps: frozenset[str]
    released: bool                   # the user received the answer
    correct: bool                    # an expert's judgement


def find_faults(run: Run) -> list[tuple[str, str]]:
    faults: list[tuple[str, str]] = []

    if missing := run.needed - run.shown:
        faults.append(("context", f"never shown: {sorted(missing)}"))

    unsupported = run.cited - run.shown
    if unsupported and run.released:
        faults.append(("harness", f"unchecked citations: {sorted(unsupported)}"))
    if barred := {tool for tool, _ in run.calls} - run.allowed_tools:
        faults.append(("harness", f"tools not allowed: {sorted(barred)}"))

    if any(count > 1 for count in Counter(run.calls).values()):
        faults.append(("loop", "repeated an identical call"))
    if run.hit_limit and run.released:
        faults.append(("loop", "answered after reaching the step limit"))

    skipped = run.required_steps - run.completed_steps
    if skipped and run.released:
        faults.append(("graph", f"released without: {sorted(skipped)}"))

    if not run.correct and not faults:
        faults.append(("prompt or model", "right evidence, wrong answer"))

    return faults
```

Two choices matter here.

**It lists every fault it finds.** Real failures often have more than one cause. A missing rule can lead to repeated searches, a limit reached and an invented citation. Fix the missing rule first, then run the case again, because the others may disappear.

**The prompt comes last.** The code points at the prompt or the model only when the evidence was right and every control held. It is tempting to start the other way round.

It is a triage tool, not proof. It tells you where to look, and it depends on an expert marking the answer and the passages it needed.

## Test the triage

```python
from dataclasses import replace

GOOD = Run(
    needed=frozenset({"P1"}), shown=frozenset({"P1", "P2"}),
    cited=frozenset({"P1"}), allowed_tools=frozenset({"search"}),
    calls=(("search", "rule X"),), hit_limit=False,
    required_steps=frozenset({"verify"}),
    completed_steps=frozenset({"verify"}), released=True, correct=True,
)


def layers(run):
    return [layer for layer, _ in find_faults(run)]


def test_a_good_run_has_no_faults():
    assert layers(GOOD) == []


def test_the_right_rule_was_never_shown():
    run = replace(GOOD, shown=frozenset({"P2"}), cited=frozenset({"P2"}), correct=False)
    assert layers(run) == ["context"]


def test_an_invented_citation_got_through():
    assert layers(replace(GOOD, cited=frozenset({"P7"}), correct=False)) == ["harness"]


def test_a_blocked_answer_is_not_a_harness_fault():
    run = replace(GOOD, cited=frozenset({"P7"}), released=False)
    assert layers(run) == []


def test_it_kept_repeating_itself():
    run = replace(GOOD, calls=(("search", "rule X"),) * 3, hit_limit=True)
    assert layers(run) == ["loop", "loop"]


def test_verification_was_skipped():
    assert layers(replace(GOOD, completed_steps=frozenset())) == ["graph"]


def test_the_prompt_is_the_last_suspect():
    assert layers(replace(GOOD, correct=False)) == ["prompt or model"]
```

Look at the skipped verification test. The answer in that run was correct, and it is still reported as a fault. In a bank, a right answer that bypassed a control is a control failure that happened to turn out well.

## Fix the smallest layer that solves it

Once you know the layer, resist adding a bigger one. A second agent does not fix a missing document. A longer prompt does not enforce a permission.

You also do not need all five layers for every task:

| Task | What it needs |
|---|---|
| Look up one rule | Prompt, context and a small harness |
| Answer a question that needs several lookups | Add a loop with a limit |
| Produce a draft that someone must approve | Add a simple graph with an approval step |

Bowne-Anderson argues that many business agents need less harness than the current discussion suggests. That matches the advice in [Multi-agent orchestration without chaos](/articles/multi-agent-orchestration-without-chaos/): start with one agent, and add only when you must. Every extra layer is something else to validate.

## What a validator will want to see

- A short description of each layer, with an owner
- A run record that shows what the model saw, called and skipped
- Failures sorted by layer, with the trend over time
- For each fix, the layer it changed and the tests that were run again

The third item is the useful one. If most failures sit in one layer, you know where to spend the next month.

## What comes next

[Part 2](/articles/prompt-engineering-a-validator-can-test/) starts with the innermost layer: writing a prompt you can version, test and defend. [Part 3](/articles/context-engineering-for-regulated-banks/) covers context. The harness comes after that, followed by loops and graphs together.

> **Go deeper in the book.** Chapters 3 and 4 cover agents and AWB's Regulatory Knowledge Assistant. [See the book](/books/) or [read a sample chapter](/books/sample-chapter/).

*This is personal, independent writing. It does not represent the views of any current or former employer. The code is an example for learning, not production software.*
