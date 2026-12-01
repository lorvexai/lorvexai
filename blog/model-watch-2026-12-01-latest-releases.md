---
title: "Model Watch: Anthropic, OpenAI and Google, latest changes as at 1 December 2026"
date: 2026-12-01
excerpt: Anthropic retired Claude Sonnet 4.5 on 30 November, and OpenAI has a batch of retirements due on 11 December. Each vendor has also changed retention, storage or routing terms that a bank's model inventory should record.
topic: Governance
tags:
  - Model risk
  - Anthropic
  - OpenAI
  - Google
---

Anthropic retired Claude Sonnet 4.5 on 30 November, and OpenAI has several retirements due on 11 December. Each vendor has also changed retention, storage or routing terms in recent weeks. This note sets out what changed and what a bank's model inventory should record. Coverage of Claude, OpenAI and Gemini follows the same template. The drafting assistant is Claude, made by Anthropic, one of the vendors covered here.

## What changed

**Anthropic.** On 9 November Anthropic released [Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2). Fable 5.2 is priced at $8 per million input tokens and $40 per million output tokens. Mythos is offered only to organisations verified through Anthropic's programmes. The [platform release notes](https://platform.claude.com/docs/en/release-notes/overview) say both models require 30-day data retention and are not available under zero data retention unless Anthropic expressly authorises it. On 23 November, Anthropic launched Enterprise Frontier Safeguards in beta, described as zero data retention for eligible organisations. On 30 November, Claude Sonnet 4.5 was retired, so requests to it now error, and fast mode was removed for Claude Opus 4.8. Claude Opus 4.5 is scheduled to retire on 22 January 2027.

**OpenAI.** On 17 November OpenAI added [GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol) to its API. Astra is priced at $8 input and $40 output per million tokens, and Sol at $2 and $10. On 24 November the `chat-latest` alias was updated to point to the newest ChatGPT model. The [deprecations page](https://developers.openai.com/api/docs/deprecations) lists the gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro and o3 families for retirement on 11 December 2026, and GPT-4o and GPT-4.1 on 14 January 2027. It names GPT-6.1 and GPT-6 models as replacements. I found no retirement dates for the GPT-6 family.

**Google.** [Gemini 4 Argon](https://ai.google.dev/gemini-api/docs/changelog) became generally available on 13 October as `gemini-4-argon`. Its introductory price ended on 30 November, and the [latest-model page](https://ai.google.dev/gemini-api/docs/latest-model) lists $4 input and $20 output per million tokens from 1 December. On 8 October, `gemini-3.7-flash` and `gemini-3.5-flash` were deprecated, with requests automatically routed to newer versions. On 26 October, new paid-tier projects began storing Generate Content API requests by default. Existing projects keep their setting.

## What it means for a regulated bank

The PRA's [SS1/23](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss) applies to models used to inform business decisions, including vendor models. Its first principle covers model identification and risk classification, so every model a team calls should be in the inventory. A vendor change is a prompt to assess whether the inventory entry and its validation still hold.

A retirement, such as Sonnet 4.5 or the OpenAI families due on 11 December, is a forced change. Any use case still calling the old model will fail, so the question is whether a replacement was validated first. A silent route to a newer version, as with the Gemini Flash deprecations, may change behaviour without any change on your side, so test it before it reaches production. An alias such as `chat-latest` should not sit in a controlled process, because the model behind it can change without notice.

Retention terms matter as much as capability. A use case approved on a zero-retention basis cannot move to Fable 5.2 or Mythos 5.2 without a fresh data protection and outsourcing review. The same applies to the Gemini storage default for any new paid-tier project.

## Checklist

1. Search code, prompts and configuration for the retired or deprecated names above and any `*-latest` alias, and record each hit against an inventory entry.
2. Confirm that every use case affected by the Sonnet 4.5 retirement and the 11 December OpenAI retirements has a validated replacement.
3. Check retention and storage settings for each vendor account against the approval given for each use case.
4. Pin model versions in production and require a documented test before any alias or routing change.
5. Add the 22 January 2027 Opus 4.5 and 14 January 2027 GPT-4o and GPT-4.1 retirements to the deprecation calendar.

## Limits of this note

This is not legal advice, and it does not assess any vendor's contract terms. I read SS1/23's landing page, its principle titles and scope, but not the full text, so the points on change and revalidation are general model risk practice, not paragraph citations. Vendor dates and prices change, so check the vendor's own page before acting. I have left out anything I could not confirm from a primary page, including Anthropic's fallback behaviour and block rates.

## Sources

- [Introducing Claude Fable 5.2 and Claude Mythos 5.2, Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Claude Platform release notes, Anthropic](https://platform.claude.com/docs/en/release-notes/overview)
- [Introducing GPT-6.2 Astra and Sol, OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol)
- [API changelog, OpenAI](https://developers.openai.com/api/docs/changelog)
- [Deprecations, OpenAI](https://developers.openai.com/api/docs/deprecations)
- [Release notes, Gemini API](https://ai.google.dev/gemini-api/docs/changelog)
- [What's new in Gemini 4 Argon, Google](https://ai.google.dev/gemini-api/docs/latest-model)
- [SS1/23 Model risk management principles for banks, Bank of England](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss)

Drafted with AI assistance and reviewed by the author. Personal opinion, not professional advice.
