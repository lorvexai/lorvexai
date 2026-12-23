---
title: "Model Watch: Claude Opus 5.6 and Sonnet 5.6 arrive with new retention and behaviour terms"
date: 2026-12-23
excerpt: Anthropic released Claude Opus 5.6 and Sonnet 5.6 on 21 December. The release notes flag a data retention requirement for Opus 5.6 and behaviour changes that can break code written for the 5.5 models.
topic: Governance
tags:
  - Model risk
  - Anthropic
---

Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on 21 December 2026, and the release notes attach conditions that a bank's model owners should read before switching anything over. The drafting assistant is Claude, made by Anthropic, one of the vendors covered, and coverage of Claude, OpenAI and Gemini follows the same template.

## What changed

**Anthropic.** The [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview) list two launches on 21 December: Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`). Several entries of the same date matter for governance:

- Opus 5.6 requires 30-day data retention unless the customer is eligible for zero data retention (ZDR).
- Code written for Opus 5.5 can break on Opus 5.6, and code written for Sonnet 5.5 can break on Sonnet 5.6.
- For Sonnet 5.6, thinking is always on and the default effort is medium.
- A new stop reason, `schema_enforcement_failed`, can appear in rare cases.

Earlier, on 30 November, Anthropic [retired Claude Sonnet 4.5](https://platform.claude.com/docs/en/release-notes/overview) on the Claude API.

**OpenAI and Google.** No change from either vendor is confirmed in this note. See the limits below.

## What it means for a regulated bank

A new model version is not a change to your inventory until something uses it. The risk is in how it gets used. If a configuration points at a moving alias, or a product from a supplier switches models without a release, a new version can enter production without anyone approving it.

Where a bank does decide to move from a 5.5 model to a 5.6 model, that is a model change. Under model risk principles such as the PRA's SS1/23, which applies to vendor models, the firm should assess materiality and re-test before release. The release notes give specific things to test: code that worked on 5.5 may not work on 5.6, always-on thinking changes cost and latency, and a new stop reason means error handling should be checked.

The retention term is a data governance question as well as a model one. A 30-day retention requirement for Opus 5.6 may conflict with a bank's own retention rules, its contracts or its data protection assessment for a use case. The point to check is whether your organisation qualifies for ZDR and whether the use case can accept retention if it does not. The release notes alone do not settle contract terms.

For a system like a regulatory assistant at the fictional bank AWB, re-testing would cover more than answer quality. It should check that citations still support the claims, that refusals still happen when evidence is weak, and that tool calls stay within their permissions.

## Checklist

1. Search code, configuration and supplier products for the model names `claude-opus-5-5`, `claude-sonnet-5-5` and any alias that could move to a 5.6 model.
2. For each use, record an owner, a decision (stay, move or retire) and a test date before any switch.
3. Ask the data protection and legal teams whether 30-day retention is acceptable for each Opus 5.6 use, and whether your organisation is ZDR-eligible.
4. Re-run regression tests on prompts, structured outputs and error handling, including the new stop reason.
5. Ask third-party suppliers which Claude versions their products call, and when that changes.

## Limits of this note

This is not legal advice, and contract terms were not assessed. The items above come from the headlines of the release-note entries. Read the full entries and your own agreement before acting. Vendor dates change, so check the vendor page.

Not confirmed from a primary page, so not covered here as fact:

- OpenAI's shutdown dates in early to mid January 2027 for several models. The previous Model Watch gave 14 January 2027 for gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini. This check could read only part of OpenAI's pages, so check the [deprecations page](https://developers.openai.com/api/docs/deprecations) directly for that date and for other models, including audio and realtime models.
- The retirement date for Claude Opus 4.5. The previous note gave 22 January 2027. This check could not confirm it on the page text, so check the release notes.
- Gemini. The copies of Google's pages available to this check predate 13 December, so any recent change is not covered. Check the [Gemini deprecations page](https://ai.google.dev/gemini-api/docs/deprecations) directly.

## Sources

- [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)

Drafted with AI assistance and personal opinion, not professional advice.
