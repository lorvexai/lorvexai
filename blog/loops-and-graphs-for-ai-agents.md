---
title: "Loops and graphs: when an AI agent should stop, and who decides next"
date: 2026-12-29
excerpt: An agent that keeps trying can look like it is working. Here is how to stop it for the right reason, and how to make sure nobody can skip the check or change the text after approval. Part 5 of a series on engineering the AWB assistant.
series: Engineering the AWB assistant
seriesPart: 5
seriesTotal: 5
topic: Agents
tags:
  - Loop engineering
  - Graph engineering
  - Human oversight
  - Series
---

*Part 5 of "Engineering the AWB assistant". [Part 4](/articles/harness-engineering-for-ai-assistants/) covered the harness, which checks each step. This last part covers the two layers around it: the loop, which repeats steps, and the graph, which connects them to people.*

---

## Two ways to go wrong

At Avon & Wessex Bank plc (AWB), a fictional UK bank, an analyst asks which of the bank's controls a new rule affects. Two things can go wrong, even if every single step is right.

**The loop does not know when to stop.** The assistant searches, finds little, and searches again with nearly the same words. At its limit, it answers with whatever it has.

**The graph has a gap.** The draft is checked and approved. Then someone tidies one sentence, and the version that goes out is not the version that was approved.

Neither is a prompt problem. Both need rules in code.

## Part one: the loop

A loop lets an agent decide its next step from what it has just found. Anthropic's guide to [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) says it is common to add a stopping condition, such as a maximum number of steps. If the steps are always the same, it suggests fixed code instead of an agent.

A step limit is necessary, but it is a poor reason to stop. It tells you the agent ran out of attempts, not whether it was getting anywhere. AWB's loop has four ways to stop:

| Why it stopped | What it means | What happens next |
|---|---|---|
| Enough evidence | Every item on the checklist is covered | Draft an answer |
| Repeated search | The agent has run out of ideas | Hand over, with what was found |
| Nothing new | Two searches in a row added nothing | Hand over, with what was found |
| Step limit | Something else is wrong | Hand over, and look into it |

Only the first one leads to an answer.

This is the core of a small Python example, written for this article. The [full file, with its tests](/downloads/code/test_loop_and_graph.py), is free to download.

```python
def gather(
    next_query: Callable[[dict[str, str], tuple[str, ...]], str],  # the model
    search: Callable[[str], dict[str, str]],  # returns passages by id
    enough: Callable[[dict[str, str]], bool],  # a check in code, not the model
    *,
    max_steps: int = 6,
    max_empty: int = 2,
) -> tuple[str, dict[str, str], tuple[str, ...]]:
    evidence: dict[str, str] = {}
    tried: tuple[str, ...] = ()
    empty = 0

    for _ in range(max_steps):
        query = " ".join(next_query(evidence, tried).lower().split())
        if query in tried:
            return "repeated_search", evidence, tried
        tried += (query,)

        new = {k: v for k, v in search(query).items() if k not in evidence}
        evidence |= new
        if enough(evidence):
            return "enough", evidence, tried

        empty = 0 if new else empty + 1
        if empty == max_empty:
            return "nothing_new", evidence, tried

    return "step_limit", evidence, tried
```

**The model suggests the next search. Code decides whether to continue.** An agent asked "do you have enough?" can say yes too early. A checklist cannot. For AWB, the checklist might need the rule's scope, its start date and at least one matching control.

**It always says why it stopped.** Count the reasons each week. More repeated searches may mean a gap in your documents. More step limits may mean the task is too big for one agent.

It only catches repeats with the same words. An agent that rewords the same question is caught by the "nothing new" rule instead, which is why you need both. Six steps and two empty searches are examples, so set yours from testing.

## Part two: the graph

A graph is a list of the steps allowed, and what may follow each one. If a move is not on the list, it cannot happen.

![From search to release: the loop gathers evidence, then the work moves from drafted to verified, approved and released. It can be sent back to be redrafted, or handed to a person. No route skips the verification or the approval](/diagrams/loop-and-graph.svg)

```python
MOVES = {
    ("drafted", "verify"): "verified",
    ("drafted", "send_back"): "returned",
    ("verified", "approve"): "approved",
    ("verified", "send_back"): "returned",
    ("returned", "redraft"): "drafted",
    ("approved", "release"): "released",
    ("approved", "send_back"): "returned",
    ("drafted", "hand_over"): "with_person",
    ("returned", "hand_over"): "with_person",
    ("verified", "hand_over"): "with_person",
}
```

Look for a route from `drafted` to `released` that skips `verified` or `approved`. There is none. A reviewer who does not write code can check that too, which is the main reason to write it this way.

"Released" here means the draft reaches the analyst who asked for it. Nothing goes outside the bank. If a tool that could do so exists, it stays off the task's list, as in [Part 4](/articles/harness-engineering-for-ai-assistants/).

## Four rules the arrows do not show

The list says which moves exist. The code also checks who is making the move, and with what.

1. **Nobody checks their own work.** The author of a draft cannot verify or approve it, whether that is a model or a person.
2. **Only named people approve.** The list comes from your access system, not from the case.
3. **Approval covers the exact text.** The code stores a fingerprint of the approved text. If one word changes, release is blocked. The case has to be sent back, redrafted, verified and approved again.
4. **Redrafting has a limit.** After two tries, the only way forward is a person.

The third rule fixes the tidied sentence at the start. The change may well be an improvement. It still has to be approved.

## Why this matters now

Weak approvals are not only a theory. The FCA's [autumn 2026 note on wholesale banks](https://www.fca.org.uk/publications/multi-firm-reviews/wholesale-banks-supervision-insights-3-autumn-2026) passes on findings from banks' own internal audit teams. They include conditional approvals that were recorded as full ones, and a use case that went live under an exception nobody had documented.

Its [good practice on AI](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services) also warns that human review can become a box-ticking exercise. A graph makes sure the review happens. It cannot make the review a good one. For that, show the reviewer the evidence beside the draft, and measure how often they change something. The article on [human-in-the-loop gates](/articles/human-in-the-loop-gates-for-ai-agents/) covers both.

If your approvals can be conditional, give that its own state, with a route that closes each condition before release. Do not record it as a yes with a note attached.

## What the tests prove

| What someone tries | What happens |
|---|---|
| Search with the same words again | The loop stops and says why |
| Approve a draft that was not verified | Blocked |
| Approve their own draft | Blocked |
| Approve without being on the list | Blocked |
| Change the text after approval | Release is blocked |
| Redraft, then skip the second check | Blocked |
| Redraft a third time | Blocked, a person takes over |

## Do you need a framework?

You can buy or download tools that run graphs like this, and save progress so that a case can wait days for an approval. That is useful for real work, and this example does not do it.

Whichever tool you use, keep the list of allowed moves short enough to read on one page. If you cannot draw it, you will struggle to validate it.

## Common mistakes

- **Letting the agent decide it has finished.** Give it a checklist that code can test.
- **Treating the step limit as normal.** If runs often reach it, something is wrong.
- **Answering anyway.** A run that stopped early should not produce a confident answer.
- **Approving a file name or a case number.** Approve the text itself.
- **Adding agents to fix a missing step.** [Multi-agent orchestration without chaos](/articles/multi-agent-orchestration-without-chaos/) explains when a second agent helps.

## What a validator will want to see

- The checklist that defines "enough", and who agreed it
- Why runs stopped, counted by reason, over time
- The list of allowed moves, on one page
- Tests that try to skip each control
- For any released answer, who verified it, who approved it, and proof that the text did not change

## The five layers together

| Layer | The control to build first |
|---|---|
| [Prompt](/articles/prompt-engineering-a-validator-can-test/) | A version, and a test set that runs before release |
| [Context](/articles/context-engineering-for-regulated-banks/) | Checks on access and date, and a record of what was left out |
| [Harness](/articles/harness-engineering-for-ai-assistants/) | A gate in front of every tool, and an off switch you have tested |
| Loop | A checklist for "enough", and a reason for every stop |
| Graph | A short list of allowed moves, and approval of the exact text |

You do not need all of it on the first day. Start with the run record from [Part 1](/articles/five-layers-of-an-ai-assistant/), because it shows which layer needs work first.

> **Go deeper in the book.** Chapter 3 builds AWB's Credit Decision Agent, with four agents working together. Chapter 5 covers the governance platform. [See the book](/books/) or [read a sample chapter](/books/sample-chapter/).

---

*This is personal, independent writing. It does not represent the views of any current or former employer. The code is an example for learning, not production software, and the limits are illustrative.*
