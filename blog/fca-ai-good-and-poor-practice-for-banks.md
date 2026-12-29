---
title: What the FCA's good and poor practice on AI means for banks
date: 2026-12-29
excerpt: The FCA has published 20 short case studies on how firms use AI, including what went wrong. Here are the six lessons that matter most to a bank, each turned into a check you can run.
topic: Regulation
tags:
  - FCA
  - AI governance
  - Human oversight
  - Consumer Duty
---

In October 2026 the FCA published [AI in financial services: good practice and areas for improvement](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services). It has 20 short case studies, labelled A to T, on what firms did with AI and how it turned out.

It is worth an hour of your time. If you only have ten minutes, this article picks six lessons that matter most to a bank and turns each one into a check.

## What it is, and what it is not

The FCA says the examples are illustrative and do not create new requirements. They sit under rules you already follow, such as the Consumer Duty and the Senior Managers regime.

That does not make them optional reading. They show what the FCA has seen and what it thinks of it. If your firm does something listed as an area for improvement, be ready to explain why.

Two limits to know about:

- **Many examples are about consumers.** A wholesale bank will need to translate them. The FCA's [autumn note on wholesale banks](https://www.fca.org.uk/publications/multi-firm-reviews/wholesale-banks-supervision-insights-3-autumn-2026) is a useful companion.
- **It does not mention SS1/23.** If the PRA's model risk principles apply to you, you need both. [What SS1/23 means for LLMs and RAG systems](/articles/ss1-23-and-llms-what-model-risk-teams-should-do/) covers that side.

![Six lessons from the FCA's examples, each with a check: name the owner first, let reviewers disagree, agree the action early, measure the outcome, plan for it to stop, and keep the record](/diagrams/fca-ai-six-checks.svg)

## 1. Name the owner before you build

**What the FCA saw.** One firm put AI tools live before it had set up governance. When risks appeared, each team thought another team was in charge. Fixing it afterwards was hard and left gaps (case study J).

Another firm settled it at the design stage. The senior manager for that business area was accountable for each use, and a separate model owner looked after the technical build. Both roles were written down before launch (case study L).

**The check.** Pick any live AI tool. Can you name the accountable senior manager and the model owner in five minutes, from a document rather than from memory?

## 2. Let reviewers disagree

**What the FCA saw.** At one firm, nobody was clear what the human reviewer was there to do. Over time, reviewers challenged the AI less and accepted more, even when there were signs of error (case study O).

A second firm had staff judge affordability cases without seeing what the AI proposed. It could then compare two independent views (case study N).

The FCA also warns against leaning on human review too much. A careful reviewer can hide a weak model for a long time.

**The check.** Take a small sample each month and have it reviewed blind, before the AI's answer is shown. Then look at two numbers: how often people disagree with the AI in the blind sample, and how often they overrule it in normal work.

If they disagree 10% of the time when blind, but overrule it only 1% of the time in normal work, your reviewers may be going along with the machine.

## 3. Agree the action before you need it

**What the FCA saw.** Two firms used red, amber and green levels. One set out what to do in an outage, or when results looked wrong, from closer monitoring up to a temporary shutdown (case study M). The other turned its risk appetite into performance levels, each with an action agreed in advance (case study P).

**The check.** For each important tool, write one line per level. For example:

| Level | What we see | What we do |
|---|---|---|
| Green | Results within the agreed range | Carry on, monthly review |
| Amber | Outside the range for two weeks | The owner investigates, and we check twice as many outputs |
| Red | A serious error reaches a customer or a return | Stop the tool, use the fallback, tell the senior manager the same day |

These levels are examples. What matters is that the person who has to act agreed to them beforehand.

## 4. Measure the outcome, not only the model

**What the FCA saw.** Some firms watched technical measures and missed what was happening to customers. In one case, a firm added guardrails to stop the tool giving unexpected replies. They worked, but the replies became so general that some customers were steered towards options that did not suit them (case study C).

**The check.** For each tool, write down one thing that would show a customer or a report was worse off. For a complaints tool, it could be the share of complaints reopened. For a reporting assistant, it could be corrections made after sign-off. Report that number beside the technical ones.

When you add a guardrail, test what it does to good requests as well as bad ones.

## 5. Plan for it to stop

**What the FCA saw.** Some firms left AI out of their resilience planning, even as they used it for more important work. One had built a product on a single model. When the model was retired, the product had to be redesigned (case study T).

**The check.** Look at your list of important business services. For each one, ask which AI tools it now depends on, and which provider sits behind them. Then try the fallback.

Much of this turns on suppliers. [How to oversee AI you buy from a vendor](/articles/how-to-oversee-ai-you-buy-from-a-vendor/) covers what to ask them and what to put in the contract.

## 6. Keep the record as you go

**What the FCA saw.** Good firms kept prompts, outputs, model versions and decisions to escalate. The records helped with monitoring, complaints and investigations. Weaker firms had little to show how decisions had been made.

**The check.** Choose one AI-assisted output from three months ago. Can you show what went in, which version was used, what came out, who reviewed it and what they changed? If not, find out which part is missing.

## What this means for each team

| Team | Start with |
|---|---|
| Senior managers | Checks 1 and 3: who owns it, and what happens at red |
| Model risk | Checks 2 and 4: blind review, and outcome measures |
| Operations and technology | Checks 5 and 6: fallback, and records |
| Compliance | Read the consumer sections in full, against your Consumer Duty work |
| Internal audit | Run all six on one tool, and see where the evidence runs out |

## Common mistakes

- **Mapping every line to a policy.** A large spreadsheet can show full coverage while the reviewer still clicks "accept".
- **Reading only the good practice.** The areas for improvement are more useful, because they show how sensible firms went wrong.
- **Adding a person and calling it a control.** Say what they check, what they can stop and how you know it works.
- **Treating it as finished.** The FCA says the examples will change as practice develops.

## Where to start

Choose one AI tool that affects customers or a regulatory return, and run the six checks on it this month. Write down what you could not answer. That list is a better plan than a general review of everything.

---

## Sources

- [FCA: AI in financial services, good practice and areas for improvement](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services), 19 October 2026 (primary)
- [FCA: Wholesale banks supervision, Insights 3](https://www.fca.org.uk/publications/multi-firm-reviews/wholesale-banks-supervision-insights-3-autumn-2026), 2 November 2026 (primary)

*This is personal, independent writing. It does not represent the views of any current or former employer. The case studies are summarised in my own words, and the checks, levels and percentages are my suggestions, not the FCA's. It is not legal or regulatory advice.*
