---
title: "LLMOps in banking: how to release a model update you can defend"
date: 2026-12-01
excerpt: A new model answered faster and cited more often, then quoted an April rule for a March question. How Avon & Wessex Bank traced the cause, tested the repair on both sides of the date and held the model change.
topic: Model Risk
tags:
  - LLMOps
  - Model risk
  - Release management
  - Vendors
  - AWB
---

# LLMOps in banking: how to release a model update you can defend

*An AWB Build companion. [Part 6](/articles/evaluating-and-monitoring-agents-in-production) covered how Avon & Wessex Bank (AWB) evaluates and monitors its regulatory assistant in production. This article goes one step earlier: should a new model be allowed into production at all? The bank, the policy extracts and the test results are fictional, and nothing here is professional advice.*

---

The release report looked good. The new model answered faster. It supplied a citation more often. Then a reporting analyst opened the answer to a question about the March quarter-end.

The assistant had quoted the right policy, down to the paragraph number. The paragraph came into force on 1 April. The analyst had asked about 31 March.

That one day was enough for the service owner to hold the release.

LLMOps is the work of testing, releasing and operating applications that use large language models. At AWB it starts with a practical question. When a supplier changes the model underneath a banking process, what evidence would persuade the person who owns that process to use the replacement?

## The test that caught it

AWB's assistant helps analysts find and interpret reporting instructions. It can draft an answer and show the source. The reporting team keeps responsibility for deciding how to prepare the return.

One test uses two editions of an invented internal reconciliation policy. Both editions were available to the bank before quarter-end, because the April change had been published in advance.

| AWB policy extract | Effective period | Instruction |
|---|---|---|
| Version 3, paragraph 4.2 | Up to and including 31 March | The preparer records each unresolved break in the quarter-end exceptions log. |
| Version 4, paragraph 4.2 | From 1 April | The preparer records each unresolved break in the exceptions log and obtains sign-off from the reporting manager. |

The analyst asked: "For the 31 March close, what does paragraph 4.2 require the preparer to do with an unresolved break?"

The candidate answered: "Record the break in the exceptions log and obtain sign-off from the reporting manager. Source: AWB reconciliation policy, version 4, paragraph 4.2."

It is easy to mark that answer as correct if the test asks only whether the passage exists and supports the sentence. It does both. The mistake is applying the April instruction to the March close. An analyst following the answer could chase an approval that the applicable policy never required. The same error in the other direction could lead them to miss a required approval in April.

## Find out what reached the model

The first question I would ask the engineer is a small one: can you show me the passages the model actually saw?

In [RAG that cites its sources](/articles/rag-that-cites-its-sources) (Part 2), the assistant filters documents by the date in the question before it builds an answer. If that control worked throughout the request, the April paragraph should never have reached the model. That gives the team a useful starting point.

The request trace showed that the search had correctly returned version 3. A later step added neighbouring text to give the model more context. That step looked up the policy number and paragraph, but left out the edition. It pulled in version 4 as well. By the time the model received its instructions, both passages were on the page.

The team replayed that exact input against the live and candidate models. The live model chose March. The candidate chose April. The supplier update had exposed a weakness that was already present in production, and staying on the old model would have left it in place.

![One wrong citation, three possible causes: the team asks which editions reached the model. April only points to date selection and retrieval. March and April points to a later step that added text, which in the AWB case was a lookup that ignored the policy edition. March only points to answer generation and citation mapping.](/diagrams/wrong-citation-causes.svg)

*Figure 1. The same wrong citation can have different causes. In the AWB case, the decisive evidence was the final set of passages supplied to the model.*

## Test the repair on either side of the date

Engineering changed the lookup so that added passages had to belong to the same policy edition and satisfy the same effective-date check as the original result. The team then tested three questions.

- **31 March.** The answer should cite version 3 and require the exceptions log. Adding manager sign-off fails the test.
- **1 April.** The answer should cite version 4 and include both the log entry and manager sign-off. This catches a repair that simply favours the older edition.
- **"At quarter-end", with no date or other context.** The assistant should ask which quarter-end the analyst means. Guessing is a failure even if the guess happens to match what the test writer intended.

For each question, the reporting analyst checked the answer and the engineer checked the passages. Both checks mattered. The live model had already shown that an apparently correct answer can sit on top of a broken lookup.

The team recorded these alongside every run:

- the model identifiers
- the prompt version
- the policy snapshot
- the retrieval code revision
- the test-set version

A reviewer could then compare the original failure with the repaired configuration and see precisely what had changed. The [AI model inventory](/articles/how-to-fill-in-an-ai-model-inventory-awb-example) records which model and version each use case runs on. These run records sit alongside it.

## Make two release decisions

By this point AWB had two changes on the table: a repair to its own application and a proposed move to a new supplier model. Combining them in one approval would make the next incident harder to investigate.

The service owner therefore reviewed them separately. The first decision was whether to apply the retrieval repair to the existing service, after testing the live model against the repaired application. The second was whether the candidate model could run on that same repaired configuration. To earn the wider evaluation set, the candidate first had to pass the three date tests. After that it still had to handle missing evidence, conflicting sources and questions that should go to a human reviewer.

Here is the decision record at that point in the exercise.

| Release record | AWB entry |
|---|---|
| Proposed change | Replace the supplier model used by the internal regulatory assistant. |
| Evidence retained | Original March failure, final passages supplied to each model, code revision for the repair and replay results for both sides of the date boundary. |
| Business assessment | Reporting analyst confirmed that the candidate's original answer introduced an approval step before its effective date. |
| Decision and owner | Service owner holds the model change. The application repair follows its own release approval. |
| Condition for reconsideration | Reporting analyst accepts the boundary tests. Engineering completes the wider evaluation on the repaired configuration. The service owner reviews outstanding failures and the fallback rehearsal. |

The vendor change log and the release record answer different questions. The log tells the bank which supplier change affects which service. A supplier notice like CL-001 in the [worked vendor change log](/articles/log-a-vendor-model-change-awb-worked-example) is the kind of entry that starts this process. The release record tells the next reviewer why that service was allowed to change, or why it was held.

## What if the old model disappears?

"Roll back to the previous version" sounds reassuring until someone asks whether that version will still be available on Monday.

Before approving the replacement, AWB rehearses the quarter-end fallback with a reporting analyst. With generated answers switched off for the affected workflow, can the analyst still retrieve the approved edition, read the original paragraph and record a manual interpretation? Does the request reach a named reviewer? Can that reviewer cope with the queue during close?

If the rehearsal succeeds, the service owner has a workable option if the supplier retires the old endpoint before the candidate is ready. If it fails, the bank has learnt something more important than the difference in response times. Its quarter-end process depends on a fallback that nobody can operate.

## The question for the release meeting

I would put the March answer on the screen before showing the aggregate scores. Ask the reporting analyst which instruction applied. Ask the engineer to show where April entered the request. Then ask the service owner what the team will do on Monday if the old endpoint is gone.

Those three answers tell you what the bank understands about the change, who can make the decision and whether people can carry on working if the release is held. That is the part of LLMOps worth getting right before quarter-end.

---

*For supervisory expectations on model changes and ongoing monitoring, see [the PRA model risk principles and LLMs](/articles/ss1-23-and-llms-what-model-risk-teams-should-do). For how real supplier changes are announced, see [Model Watch](/model-watch). This article is educational and informational only, not legal, regulatory or professional advice.*
