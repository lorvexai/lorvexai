---
title: How to oversee AI you buy from a vendor
date: 2026-12-29
excerpt: A vendor can show you that its product works. Only you can show that it works for your bank. Here is what to ask for, what to test yourself, and what to do when the vendor changes the model or withdraws it.
topic: Governance
tags:
  - Vendor AI
  - Model risk
  - Third-party risk
  - SS1/23
---

Avon & Wessex Bank plc (AWB), a fictional UK bank, buys a tool that sorts customer complaints and drafts replies. The vendor's pack is good. It has a security certificate, a page on responsible AI and an accuracy figure of 94%.

Then a validator asks three questions. Was that 94% measured on complaints like ours? Which model is inside? Who tells us when it changes?

Nobody at the bank can answer. The product may be fine. AWB just has no evidence of its own.

## Why this is now a common problem

The Bank of England and FCA published their [2026 AI survey](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026) in October. Third parties supplied 39% of the AI systems firms reported, up from 33% in 2024. Among the systems that matter most, they supplied 53%, up from 35%.

Knowledge has not kept up. For those high-materiality systems, 77% of firms said they had deep knowledge of the ones they built. Only 24% said so for the ones they bought. For bought systems, 81% said they relied on vendor assurance and contract terms.

The same survey asked about governance. Applying model risk principles to vendor models was named as a challenge for 54% of the firms that answered, and overseeing systems shaped by third parties for 49%.

So this is not a niche issue. A growing share of important AI is bought, and it is the part firms know least about.

## What the regulators expect

For banks in scope of the PRA's [SS1/23](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss), vendor models count. Principle 2.6 keeps responsibility with your board and senior managers, and asks for three things:

| What the PRA expects | The question to answer |
|---|---|
| The vendor's model was validated to your own standards | What did the vendor test, and would we have accepted it from our own team? |
| The vendor's data and assumptions are relevant to you | Does the data look like our customers, products and language? |
| You validate your own use, and monitor it with your own results | How does it perform here, on our cases? |

The first two depend on the vendor. The third is always yours.

The FCA's [good practice on AI](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services) makes a similar point. It lists accepting vendor assurances without testing them as an area for improvement, along with relying on one provider with no way out. It sets no new rules, and says firms remain accountable.

## Sort the evidence into three piles

![Evidence for AI you buy, in four stages: before you buy, before go-live, while it is in use, and when it ends. For each stage, what the vendor gives you and what you produce yourself](/diagrams/vendor-ai-evidence.svg)

Asking for everything rarely works. A long questionnaire gets long answers that nobody uses. Sort what you need into three piles instead.

**1. What the vendor must give you.**

- Which model is inside, who made it, and which version you are on
- What the tool was tested on, how, and where it did badly
- What it should not be used for
- What happens to your data, including whether it is used for training
- Which other suppliers it depends on

**2. What you must test yourself.**

- Accuracy on your own cases, with answers agreed in advance
- The cases that matter most, such as vulnerable customers or unusual products
- What it does when it should not answer
- Whether your staff notice when it is wrong

**3. What you may never see.** You probably won't get the training data in detail, the model's inner workings or every test result. Write that gap down, and say how you make up for it. You might limit what the tool may do, check more of its output, or keep it away from decisions about customers.

If the gap is too large for the use you have in mind, that is a reason to say no. A smaller use may still be fine.

## Test it on your own cases

This is the step most worth doing, and you do not need to see inside the model to do it. Check first that the contract allows you to test, and that you may use the data this way.

For the complaints tool, AWB could take 200 past complaints, remove personal details, and have two experienced staff agree the right category for each. Then it runs the tool on the same 200 and compares.

Look past the average. If the tool scores 94% overall but misses half of the complaints that mention financial difficulty, the average is hiding the result that matters.

Keep the set. You will run it again every time something changes.

## Put four things in the contract

It is far easier to agree these before you sign.

1. **Notice of change.** The vendor tells you before it changes the model, with enough time to run your tests.
2. **A way back.** You can stay on the old version, or return to it, for an agreed period.
3. **Evidence.** The vendor provides updated test results and tells you about incidents that affect you.
4. **Exit.** You can take your data and records with you, and you know how much notice you get if the product ends.

The first two are in line with the vendor terms suggested in the [AI Consortium's December 2026 report](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-consortium-report-2026). It gives the views of industry members, and is not Bank of England or FCA policy.

You may not get all four from a large provider. If so, record what was refused, and plan for it. If you cannot get notice of a change, for example, run your test set every week so that you find out for yourself.

This is where legal and procurement teams help most. Bring them in while you still have a choice of vendor.

## Plan for the day it changes or stops

Models are retired, sometimes at short notice. The FCA describes a firm that built a product around a single model with no plan for replacing it. When the model was withdrawn, the firm had to redesign the product.

For each important tool, answer two questions:

- **If it stopped tomorrow, how would the work get done?** By hand is a fair answer, if you have the people and have tried it.
- **If the model changed tomorrow, how would we know?** Through the contract, your own tests, or both.

Then try it. Switch the tool off for a morning and see what happens. A fallback that nobody has used is only a guess.

## Look for the AI you did not buy

Some of the AI in your bank arrived as an update. A document system adds a summary button. A customer service tool starts suggesting replies.

There was no purchase, so there was no review. Ask your existing suppliers two questions once a year: what AI is in the product now, and what is planned? Add a line to the contract that new AI features stay off until you turn them on.

## Match the effort to the risk

A tool that tidies meeting notes does not need all of this. One that affects customers, money or a regulatory return does.

| What the tool does | A sensible minimum |
|---|---|
| Helps staff with low-risk work | An inventory entry, a data check and clear rules for use |
| Prepares work that a person checks | All of the above, your own test set, and a sample of outputs checked each month |
| Influences decisions about customers, capital or reporting | All of the above, independent validation, contract terms on change and exit, and a tested fallback |

These levels are my suggestion, not a regulatory standard. Use your own tiering if you have one.

## Common mistakes

- **Treating a security certificate as model evidence.** It tells you how data is protected, not whether the answers are right.
- **Accepting one accuracy figure.** Ask what it was measured on, and who chose the cases.
- **Doing the review once.** The tool you approved in January may not be the tool you have in June.
- **Leaving it all to procurement.** Someone in the business has to own how the tool is used.

## What a validator will want to see

- An inventory entry that names the vendor, the model inside and its version
- The vendor's evidence, with your notes on what is missing
- Your own test results, by type of case
- The controls that make up for what you cannot see
- The change log, and your tests after each change
- The date you last tried the fallback

## Where to start

Pick the vendor tool that would cause the most trouble if it were wrong. Ask the validator's three questions from the start of this article. If you cannot answer one of them, that is your first piece of work.

> **Read next.** [What SS1/23 means for LLMs and RAG systems](/articles/ss1-23-and-llms-what-model-risk-teams-should-do/) covers all five PRA principles. For what to watch after launch, see [monitoring LLM systems in production](/articles/monitoring-llm-systems-in-production/).

---

## Sources

- [Bank of England and FCA: AI in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026) (primary)
- [PRA SS1/23: Model risk management principles for banks](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss) (primary)
- [FCA: AI in financial services, good practice and areas for improvement](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services) (primary)
- [AI Consortium report 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-consortium-report-2026) (members' views)

*This is personal, independent writing. It does not represent the views of any current or former employer. AWB, its tool and its figures are invented for illustration. It is not legal or regulatory advice.*
