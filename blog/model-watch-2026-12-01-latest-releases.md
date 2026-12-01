---
title: "Model Watch: Anthropic, OpenAI and Google, latest changes as at 1 December 2026"
date: 2026-12-01
excerpt: No new model launched in the last day, but each vendor has made changes in recent weeks that a bank's model inventory should record. The most urgent is Anthropic's retirement of Claude Sonnet 4.5 on 30 November.
topic: Governance
tags:
  - Model risk
  - Anthropic
  - OpenAI
  - Google
---

No major model launched in the last 24 hours. This note covers the most recent changes from each vendor instead, because several of them bear on model inventories, retention terms and retirement dates. Coverage of Claude, OpenAI and Gemini follows the same template. The drafting assistant is Claude, made by Anthropic, one of the vendors covered here.

## What changed

**Anthropic.** On 9 November Anthropic released [Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2). Fable 5.2 is priced at $8 per million input tokens and $40 per million output tokens. Mythos is offered only to organisations verified through Anthropic's programmes. The [platform release notes](https://platform.claude.com/docs/en/release-notes/overview) say both models require 30-day data retention and are not available under zero data retention unless Anthropic expressly authorises it. They also add a preserved-thinking prefix check that returns an error if code edits the prefix. On 23 November, Anthropic launched Enterprise Frontier Safeguards in beta, described as zero data retention for eligible organisations. On 30 November, Claude Sonnet 4.5 was retired, so requests to it now error, and fast mode was removed for Claude Opus 4.8. Claude Opus 4.5 is scheduled to retire on 22 January 2027.

**OpenAI.** OpenAI introduced [GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol). Astra is described as the frontier model, priced at $8 input and $40 output per million tokens. Sol is the efficient model, at $2 and $10. The [API changelog](https://developers.openai.com/api/docs/changelog) also records a 24 November update to the `chat-latest` alias, which now points to the newest ChatGPT model, and new healthcare model configurations.

**Google.** [Gemini 4 Argon](https://ai.google.dev/gemini-api/docs/changelog) became generally available on 13 October as `gemini-4-argon`. Its introductory price ended on 30 November, and the [latest-model page](https://ai.google.dev/gemini-api/docs/latest-model) lists $4 input and $20 output per million tokens from 1 December. On 8 October, `gemini-3.7-flash` and `gemini-3.5-flash` were deprecated, with API requests automatically routed to newer versions. On 26 October, new paid-tier projects began storing Generate Content API requests by default (`store=true`). Existing projects keep their setting.

## What it means for a regulated bank

Under model risk principles such as the PRA's SS1/23, a change to a model in the inventory is a trigger to assess, not just a technical event. The three vendors show three different kinds of change.

A retirement, such as Sonnet 4.5, is a forced change. Any use case still calling it now fails, so the question is whether a replacement was validated before 30 November. A silent route to a newer version, as with the Gemini Flash deprecations, may change behaviour without a code change on your side, so it should be treated as a model change and tested before it reaches production. An alias such as `chat-latest` should not be used in a controlled process, because the underlying model can change without notice.

Retention terms matter as much as capability. If Fable 5.2 or Mythos 5.2 require 30-day retention, a use case approved on a zero-retention basis cannot move to them without a fresh data protection and outsourcing review. The same applies to the Gemini storage default for any new paid-tier project. New models and price changes usually need revalidation only where a use case moves to them, but the inventory entry and the deprecation calendar need updating either way.

## Checklist

1. Search code, prompts and configuration for `claude-sonnet-4-5`, `gemini-3.5-flash`, `gemini-3.7-flash` and any `*-latest` alias, and record each hit against an inventory entry.
2. Confirm that every use case affected by the Sonnet 4.5 retirement has a validated replacement, and log the 22 January 2027 Opus 4.5 retirement.
3. Check data retention and storage settings for each vendor account against the approval given for each use case.
4. Pin model versions in production and require a documented test before any alias or routing change.
5. Re-run cost forecasts for Gemini 4 Argon and GPT-6.2 Astra if either is in scope.

## What I could not verify

- Parts of the OpenAI changelog and Anthropic release notes were available to me only as summaries. The OpenAI release dates, including 17 November for GPT-6.2 and 24 November for the later entries, rest on that summary. The announcement page has no visible date.
- I did not open OpenAI's deprecations page, so I cannot say whether any GPT-6 model has a retirement date.
- The Anthropic fallback behaviour, block rates and Enterprise Frontier Safeguards eligibility came through summarised text, so I have left them out.
- I have not re-checked the wording of SS1/23 for this note. The inventory and change points above are general model risk practice.
- I did not assess any vendor's contract terms.

## Sources

- [Introducing Claude Fable 5.2 and Claude Mythos 5.2, Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Claude Platform release notes, Anthropic](https://platform.claude.com/docs/en/release-notes/overview)
- [Introducing GPT-6.2 Astra and Sol, OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol)
- [API changelog, OpenAI](https://developers.openai.com/api/docs/changelog)
- [Release notes, Gemini API](https://ai.google.dev/gemini-api/docs/changelog)
- [What's new in Gemini 4 Argon, Google](https://ai.google.dev/gemini-api/docs/latest-model)

Drafted with AI assistance and reviewed by the author. Personal opinion, not professional advice.
