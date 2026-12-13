---
title: "Model Watch: GPT-6.3 Astra arrives as GPT-4 era models near shutdown"
date: 2026-12-13
excerpt: OpenAI added GPT-6.3 Astra on 11 December and lists GPT-4o and GPT-4.1 models for shutdown on 14 January 2027. Banks should confirm which systems still call them.
topic: Governance
tags:
  - Model risk
  - OpenAI
  - Anthropic
  - Google
---

The most urgent item is OpenAI's 14 January 2027 shutdown of several GPT-4o and GPT-4.1 models, about a month away. The drafting assistant is Claude, made by Anthropic, one of the vendors covered, and coverage of Claude, OpenAI and Gemini follows the same template.

## What changed

**OpenAI.** GPT-6.3 Astra became available in the Responses API and Chat Completions on 11 December 2026, according to the [API changelog](https://developers.openai.com/api/docs/changelog). The same entry announces persistent reasoning in beta, allowing up to 24 hours in a single turn.

The [deprecations page](https://developers.openai.com/api/docs/deprecations) lists a 14 January 2027 shutdown for gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini, including dated snapshots. Notice was given on 14 October 2026. It also lists 15 December 2026 for the self-serve fine-tuning API and dashboard.

**Anthropic.** Claude Sonnet 4.5 was retired on the Claude API on 30 November 2026. Claude Opus 4.5 is deprecated, with retirement scheduled for 22 January 2027 ([release notes](https://platform.claude.com/docs/en/release-notes/overview)). Dates on other platforms can differ.

**Google.** See the limits below.

## What it means for a regulated bank

A retired model forces a change, whether or not the business asked for one. If an inventory entry names one of these models, moving to a replacement is a model change. Under model risk principles such as the PRA's SS1/23, which applies to vendor models, the firm should assess how material it is and re-test before release.

For a system like a regulatory assistant at the fictional bank AWB, re-testing would cover more than answer quality. It should check that citations still support the claims, that refusals still happen when evidence is weak, and that tool calls stay within their permissions.

A new model such as Astra is not a change to your inventory until you use it. Check whether any configuration points to a moving alias or a default that could pick up a new model without a release.

Long-running turns also raise a control question: what stops a run, who can cancel it, and what is logged while it is still going.

## Checklist

1. Search code, configuration and vendor products for the model names above.
2. Record an owner, a replacement and a test date for each use, well before 14 January.
3. Ask third-party suppliers which underlying models their products call.
4. If you rely on self-serve fine-tuning, check what the 15 December change stops and what happens to existing fine-tuned models.
5. Set time and cost limits before enabling long-running reasoning.

## Limits of this note

This is not legal advice, and contract terms were not assessed. Vendor dates and prices change, so check the vendor page. Cloud platforms that resell these models may follow different dates.

Gemini changes reported for December, including automatic routing from some older model names to newer ones, are not covered because I could not confirm them. Check the [Gemini deprecations page](https://ai.google.dev/gemini-api/docs/deprecations) directly.

## Sources

- [OpenAI API changelog](https://developers.openai.com/api/docs/changelog)
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

Drafted with AI assistance and personal opinion, not professional advice.
