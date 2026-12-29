---
title: "The harness: controls an AI model cannot talk its way past"
date: 2026-12-29
excerpt: A prompt asks a model to behave. The harness makes sure of it. Here is how to check every tool call, retry safely and build an off switch that works. Part 4 of a series on engineering the AWB assistant.
series: Engineering the AWB assistant
seriesPart: 4
seriesTotal: 5
topic: Agents
tags:
  - Harness engineering
  - Tools
  - Controls
  - Series
---

*Part 4 of "Engineering the AWB assistant". [Part 1](/articles/five-layers-of-an-ai-assistant/) set out the five layers. Parts 2 and 3 covered [the prompt](/articles/prompt-engineering-a-validator-can-test/) and [the context](/articles/context-engineering-for-regulated-banks/). This part covers the code around the model.*

---

## The request that should have failed

The regulatory assistant at Avon & Wessex Bank plc (AWB), a fictional UK bank, reads a supplier's PDF. Hidden in the document is a line telling it to email a summary to an outside address. The model does what it is told and asks for the email tool.

What happens next does not depend on the model. If an email tool is there and nothing checks the request, the message goes. If the request has to pass a check first, nothing happens except a line in the log.

That check is part of the harness.

## What the harness does

The harness is the code that runs the model. The model can only produce text, including text that asks for a tool. The harness decides what to do with it.

| Job | The question it answers | Covered in |
|---|---|---|
| Build the context | What may the model see? | [Part 3](/articles/context-engineering-for-regulated-banks/) |
| Gate the tools | May this tool run, for this user, on this task? | This part |
| Check the reply | Is the format right, and is every citation real? | [Part 2](/articles/prompt-engineering-a-validator-can-test/) |
| Handle failure | Try again, stop or hand over? | This part |
| Keep the record | What was asked, refused and run? | This part |

The security group OWASP lists too much freedom for the model among its main risks for this kind of system. Its advice is to [enforce permissions in the systems behind the model](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), and not to let the model decide what is allowed. The harness is your first place to do that. The systems it calls should check again.

## Four checks before a tool runs

![Four checks between a model's request and a tool: is the tool on the list for this task, may this user use it, are the arguments as expected, and is the assistant switched on. Every request is recorded, including the refused ones](/diagrams/harness-tool-checks.svg)

1. **Task.** Is this tool on the short list for this task? A rule lookup does not need the draft folder.
2. **Access.** May this user use it? The answer comes from the login, never from anything the model says.
3. **Input.** Are the arguments exactly the ones expected, and of the right type?
4. **Switch.** Is the assistant still switched on?

This is the core of a small Python example, written for this article. The [full file, with its tests](/downloads/code/test_harness.py), is free to download.

```python
def call(self, name: str, args: dict[str, Any]) -> str | None:
    """Run a tool the model asked for, or return None."""
    reason = self._refusal(name, args)
    if reason:
        self._record(name, args, reason)
        return None

    tool = self.tools[name]
    attempts = 1 + (self.retries if tool.read_only else 0)
    for _ in range(attempts):
        if not self.enabled():
            self._record(name, args, "switched_off")
            return None
        try:
            result = tool.run(**args)
        except (TimeoutError, ConnectionError):
            self._record(name, args, "failed")
        else:
            self._record(name, args, "ok")
            return result
    return None

def _refusal(self, name: str, args: dict[str, Any]) -> str | None:
    if name not in self.tools or name not in self.task_tools:
        return "not_allowed_for_task"
    tool = self.tools[name]
    if not tool.groups & self.user_groups:
        return "no_access"
    if set(args) != set(tool.params):
        return "wrong_arguments"
    if any(type(args[p]) is not kind for p, kind in tool.params.items()):
        return "wrong_arguments"
    return None
```

**The model never supplies the user's rights.** `user_groups` is set when the run starts. If the model adds a group to its arguments, the call is still refused.

**It refuses in code and explains nothing to the model.** The reason goes in the log. If you want the model to try another route, tell it only that the tool is unavailable.

**Only reads are tried again.** A search that times out can safely run twice. A write that times out may already have worked, so running it again could save the same thing twice. Send it to a person instead.

## An off switch that works

Most designs mention an off switch. Fewer have been tested.

The FCA's [autumn 2026 note on wholesale banks](https://www.fca.org.uk/publications/multi-firm-reviews/wholesale-banks-supervision-insights-3-autumn-2026) passes on what banks' own internal audit teams have found on AI. The findings include too little training, testing and maintenance of kill switches, and no written list of who may operate them.

So treat the switch as a control with an owner:

- **Agree the safe state first.** Stopping an assistant is simple. Stopping something that supports payments could cause its own disruption, so decide in advance what takes over. The [AI Consortium's December 2026 report](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-consortium-report-2026) makes this point. It gives members' views, not Bank of England or FCA policy.
- **Check it in the harness,** before every attempt. A switch that is read once, at the start, does not stop a run already in progress.
- **Name the people who may use it,** and how to reach them out of hours.
- **Decide what users see** when it is off, and who answers their questions.
- **Test it on a schedule,** with the time taken to stop written down.

The example has a test for the awkward case. Someone turns the assistant off while a search is failing. The second attempt never starts.

## What the tests prove

| The request | What the harness does |
|---|---|
| A tool that is not on the task's list | Refuses, and the tool never runs |
| A user without access | Refuses, even if the model claims access |
| An extra, missing or wrong argument | Refuses |
| A search that times out once | Tries again and logs both attempts |
| A save that times out | Stops after one attempt |
| The switch is turned off part way | Stops before the next attempt |

Run these on every change to the harness, the tool list or the access rules. They need no model, so they take less than a second.

The example does not check what a tool returns, and it does not hide sensitive arguments in the log. Add both before you use the idea for real work.

## Keep it small

A harness is software, and software needs testing and an owner. It is easy to keep adding to it.

Before you add a feature, ask which fault it prevents. If you cannot name one from your own run records, leave it out. [Part 1](/articles/five-layers-of-an-ai-assistant/) has a way to sort those faults by layer.

## Common mistakes

- **Giving the assistant one powerful service account.** Every user then has the same access through it. Use the rights of the person asking.
- **One tool that does everything.** "Run any query" cannot be checked. Several narrow tools can.
- **Hiding a retry.** If the first attempt failed, the record should say so.
- **Logging only what ran.** Refused requests are often the first sign of a hostile document or a badly worded task.

## What a validator will want to see

- The list of tools, with an owner, the tasks that use each one, and whether it reads or writes
- Where access rights come from, and proof that the model cannot change them
- Test results for refused calls, retries and the off switch
- Who may switch the assistant off, and when that was last tested
- The number of refused calls over time, with someone looking at it

## What comes next

List every tool your assistant can call today. For each one, write down who may use it and what stops everyone else. If the answer is "the prompt tells it not to", start there.

[Part 5](/articles/loops-and-graphs-for-ai-agents/) covers the last two layers: when an agent should stop, and how work moves from a draft to a person's approval.

> **Go deeper in the book.** Chapter 3 covers agents and their tools, and Chapter 5 covers the governance platform. [See the book](/books/) or [read a sample chapter](/books/sample-chapter/).

---

*This is personal, independent writing. It does not represent the views of any current or former employer. The code is an example for learning, not production software.*
