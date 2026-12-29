---
title: "Context engineering for a regulated bank"
date: 2026-12-27
excerpt: A good prompt cannot rescue the wrong evidence. Here is how to control what an AI assistant sees, using dates, access rights, token limits and an audit record. Part 3 of a series on engineering the AWB assistant.
series: Engineering the AWB assistant
seriesPart: 3
seriesTotal: 5
topic: RAG
tags:
  - Context engineering
  - RAG
  - Controls
  - Series
---

*Part 3 of "Engineering the AWB assistant". [Part 1](/articles/five-layers-of-an-ai-assistant/) set out the five layers, and [Part 2](/articles/prompt-engineering-a-validator-can-test/) covered the prompt. This part covers what the model is allowed to see.*

---

## A good answer from the wrong rule

An analyst at Avon & Wessex Bank plc (AWB), a fictional UK bank, asks the regulatory assistant a simple question: how should we treat this exposure? The answer is fluent, cites a real document and is wrong. The model was given last year's rule.

Rewriting the prompt will not fix that. The model did what it was asked with what it was shown. The fault is in the context, so that is the part to engineer.

## What context engineering means

Prompt engineering is about how you word the instructions. Context engineering is about everything the model sees when it answers: instructions, retrieved passages, conversation history, tool results and the question itself. [Anthropic's engineering team](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes it as a step on from prompt engineering, and treats context as a limited resource.

More text is not safer. [Liu and colleagues](https://arxiv.org/abs/2307.03172) found that the models they tested did worse when the key information sat in the middle of a long input. Newer models may behave differently, so test your own. The principle holds either way: send the evidence the question needs, and leave the rest out.

For a bank, there is a second reason. Whatever goes into the context can come out in the answer. Choosing it is a control over accuracy, access and evidence, not only a way to improve quality.

## Four questions for every passage

![What the model is allowed to see: each candidate passage must pass checks on access, date, strength and size before it enters the context, and every passage left out is recorded with a reason](/diagrams/context-checks.svg)

Before a passage reaches the model, AWB's assistant asks four questions, in this order:

1. **May this user see it?** Access rights come first. The model cannot leak what it was never given.
2. **Was it in force on the date asked?** A question about last March needs the rule as it stood last March.
3. **Is it strong enough evidence?** Weak matches are left out. If nothing passes, the assistant refuses.
4. **Does it fit?** A passage goes in whole or not at all. Cutting a rule in half can remove the exception that changes its meaning.

[RAG that cites its sources](/articles/rag-that-cites-its-sources/) covers how passages are prepared, searched and ranked. This article starts where that one stops, with a ranked list of candidates and a decision about what the model sees.

## Set a budget first

Give each part of the context a fixed share before you build anything. This example is illustrative, for a total of 8,000 tokens:

| Part | Tokens | Why it has a limit |
|---|---|---|
| Instructions | 900 | Long instructions compete with the evidence |
| Question and conversation summary | 900 | Old turns can carry old rules |
| Retrieved passages | 3,500 | Room for five short passages with their labels |
| Tool results | 1,500 | One large table can push out everything else |
| Space for the answer | 1,200 | Without it, answers are cut off |

Your numbers will differ. What matters is that they are written down, versioned and tested, like any other setting.

## The context builder

This is the core of a small Python example, written for this article. The [full file, with its tests](/downloads/code/test_context_builder.py), is free to download.

```python
def build_context(
    passages: list[Passage],
    *,
    as_of: date,
    groups: set[str],
    count_tokens: Callable[[str], int],
    budget: int,
    min_score: float,
    max_passages: int = 5,
) -> tuple[str | None, dict]:
    kept: list[Passage] = []
    dropped: dict[str, str] = {}
    seen: set[str] = set()
    used = 0
    full = False

    for p in sorted(passages, key=lambda x: x.score, reverse=True):
        in_force = p.effective_from <= as_of and (
            p.effective_to is None or as_of < p.effective_to
        )
        same_text = " ".join(p.text.lower().split())
        cost = count_tokens(render(p))

        if p.group not in groups:
            dropped[p.id] = "no_access"
        elif not in_force:
            dropped[p.id] = "not_in_force"
        elif p.score < min_score:
            dropped[p.id] = "weak_match"
        elif same_text in seen:
            dropped[p.id] = "duplicate"
        elif len(kept) == max_passages:
            dropped[p.id] = "passage_limit"
        elif full or used + cost > budget:
            full = True  # never swap strong evidence for weaker text that fits
            dropped[p.id] = "over_budget"
        else:
            kept.append(p)
            seen.add(same_text)
            used += cost

    context = "\n\n".join(render(p) for p in kept) if kept else None
    record = {
        "as_of": as_of.isoformat(),
        "groups": sorted(groups),
        "settings": {
            "budget": budget,
            "min_score": min_score,
            "max_passages": max_passages,
        },
        "kept": [(p.id, p.version) for p in kept],
        "dropped": dropped,
        "tokens": used,
        "sha256": hashlib.sha256((context or "").encode()).hexdigest(),
    }
    return context, record
```

Three choices are worth explaining.

**It refuses by returning nothing.** If no passage survives, the context is `None` and the calling code must hand the question to a person. The model is never asked to answer without evidence.

**It stops when the budget is full.** It would be easy to skip a long passage and add a shorter, weaker one. That quietly replaces your best evidence, so the builder stops instead. If the best passage alone is too big, the result is a refusal you can see and fix.

**It records what it left out.** The list of dropped passages is often more useful than the list of kept ones. Keep it in the audit log and never show it to the user, because a `no_access` entry reveals that a restricted document exists.

Use the token counter for the model you call. Counts differ between models, so an estimate from another one can put you over the limit.

## Test the rules, not the wording

These checks need no model, so they run in seconds on every change. The download includes five:

| Test | What must happen |
|---|---|
| A rule replaced on 1 January | Left out from that day, and used for dates before it |
| A document the user may not read | Never in the context, and recorded as `no_access` |
| Only weak matches | No context, so the assistant refuses |
| The best passage is too long | Refused, not swapped for a weaker one |
| A document that tries to close its own label | Stays inside its label |

The last test needs a caution. Each passage goes in with a label, and any special characters in it are neutralised. That keeps passages separate, but it does not stop a model from following hidden instructions. The real protection is that the assistant has no tool that can send, file or change anything, as covered in [From chatbot to agent](/articles/from-chatbot-to-agent/).

## Conversation history is evidence too

Teams filter their documents carefully, then paste the whole conversation back in. That brings two problems.

- **Old rules return.** A passage quoted ten turns ago may have been replaced since, or may belong to a different date. Store passage IDs in the history, then fetch and check them again on each turn.
- **Access can change.** A user who has moved teams may still have restricted text in an old conversation. Checking again on each turn closes that gap.

Summaries need the same care. A summary is new text written by a model, so it should never be cited as a source.

## When an answer is wrong, look here first

| What you see | Likely cause in the context | What to check |
|---|---|---|
| Correct citation, outdated rule | Date filter missing, or wrong dates in the metadata | `as_of` and the versions kept |
| Misses an exception | The rule was split from its conditions | How the document was divided |
| "I cannot find this" when it exists | Strong passage dropped | The reasons in `dropped` |
| Different answer for two people | Different access rights, which may be correct | `groups` in each record |
| Worse answers in long conversations | History is crowding out evidence | Tokens used by each part |

The record makes this quick. Without it, every wrong answer looks like a model problem.

## Common mistakes

- **Relying on the prompt for access.** "Do not mention restricted documents" is not a control. Leave them out.
- **Filling the space.** A large context window is a limit, not a target.
- **Cutting text to fit.** Half a rule can be worse than no rule.
- **Recording only what went in.** The reasons for leaving things out explain most wrong answers.

## What a validator will want to see

- The rules for what enters the context, with an owner and a version
- The reason for each limit and threshold, based on your own tests
- Test results for dates, access, refusal and hostile documents
- For any past answer, the passages and versions the model was given
- A trigger to test again when the model, the token counter or the documents change

The hash in the record shows whether a stored context has changed. It does not store the text, so keep the context itself, or the exact passage versions needed to rebuild it, for as long as your records policy requires.

## What comes next

Take ten wrong answers from your own assistant. For each one, find out exactly what the model was shown. If you cannot, build the record first. If you can, sort the failures using the table above. You may find that few of them need a better prompt.

[Part 4](/articles/harness-engineering-for-ai-assistants/) moves out again, to the harness: the code around the model that checks replies, limits tools and keeps the record.

> **Go deeper in the book.** Chapter 4 covers AWB's Regulatory Knowledge Assistant, including retrieval and citations. [See the book](/books/) or [follow the Building AI systems path](/learn/building-ai-systems/).

---

*This is personal, independent writing. It does not represent the views of any current or former employer. The code is an example for learning, not production software, and the thresholds are illustrative.*
