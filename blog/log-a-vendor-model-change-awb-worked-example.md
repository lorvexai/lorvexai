---
title: "Logging a vendor model change: four AWB entries"
date: 2026-12-01
excerpt: How to use the toolkit's vendor model change log, with four fictional entries from Avon & Wessex Bank covering a version routing change, a terms change, an irrelevant notice and a retirement.
topic: Model Risk
tags:
  - Model risk
  - Vendors
  - Toolkit
  - AWB
---

# Logging a vendor model change: four AWB entries

*A companion to the [vendor model change log](/toolkit/#vendor-model-change-log). Avon & Wessex Bank (AWB) and the vendors in it are fictional. For real vendor changes, see [Model Watch](/model-watch).*

---

## Why a log, and not just an email

A vendor can change a model without the bank doing anything. It can route a version name to a newer model, retire a model, or change how long it keeps data. Each of those can make an inventory entry or an approval out of date. If the only record is an email to someone who has since moved teams, the bank cannot show what it noticed or what it decided.

The change log is a plain register with one row per vendor change. Its job is to connect each change to the inventory rows it affects and to record an assessment, an owner and an outcome.

## The columns

Log ID, date noticed, vendor, model or service, affected inventory IDs, change type, vendor notice date, effective date, source, a summary, the potential impact, the assessment owner, the outcome, whether the inventory was updated, status, closing date and notes. Days open is calculated.

Two of these are easy to get wrong. The source column should hold the link to the vendor's own notice, so someone can check it later. In the template the sample rows say "Vendor notice (add URL)" because the vendors are fictional. And "inventory updated?" matters because it closes the loop: a change that was assessed but never reached the inventory has not really been dealt with.

## Four AWB entries

**CL-001, version routing change.** Vendor A announces that a pinned version alias will route to a newer version from 15 December. It affects AI-001 and AI-005. The potential impact is that citation behaviour and refusal rates could change, and AWB's approved evidence pack was built on the pinned version. The outcome is "Revalidate", the status is "In assessment" and the inventory is not yet updated. The days-open figure keeps running until it is closed, which is what makes a row like this visible.

**CL-002, terms or data-handling change.** Vendor B changes how long meeting transcripts are retained by default. It affects AI-003. AWB's assessment is that meeting content can include confidential material, so the original low rating no longer fits. The outcome is "Re-tier", the inventory is updated and the row is closed. The same event shows up in the [tiering worked example](/articles/tier-an-ai-use-case-awb-worked-example), where AI-003 is raised from Tier 1 to Tier 2.

**CL-003, a notice that does not apply.** Vendor A deprecates an older model family that AWB does not use. The row is still worth keeping. It records "No action" with the note "Checked against inventory". That one line shows someone looked, and it takes a minute to write.

**CL-004, retirement.** Vendor C will retire an embedding model on 31 March 2027, and the replacement needs the document index to be rebuilt. It affects AI-001. The outcome is "Migrate" and the status is "Open". The effective date sits months away, but the work, a rebuild and a new test run, needs a window planned early.

## What the supervisors say about vendors

PRA SS1/23 covers vendor models. As I read its approach to externally developed models, firms should confirm that the vendor's validation meets their own standards, check that the vendor's data and assumptions are relevant, validate their own use of the product, and monitor outcomes using their own data. Boards and senior management remain responsible when models are outsourced.

The US guidance that replaced SR 11-7, SR 26-2, says proprietary components can limit access to code, data or methodology but the same principles still apply. Sound practice includes validating vendor products, ongoing monitoring and outcomes analysis, and documenting and justifying customisation. Generative and agentic AI are outside that guidance's scope, so US firms using vendor LLMs rely on their own risk management to decide the controls.

The log does not meet either on its own. It is evidence that the process exists and was followed.

## Running it

- Check vendor release notes and deprecation pages on a schedule, and log anything that touches a model you use.
- Assign an owner at the time of logging.
- Do not close a row until the inventory is updated or you have recorded why it does not need to be.
- Review open rows regularly. Retirement dates arrive on time even when the review does not.

*This is educational material. It is not legal, regulatory, model validation or other professional advice. The sample entries, vendors and dates are fictional illustrations. Vendor dates and terms change, so check each vendor's own page before acting. Paragraph-level reading of SS1/23 should be confirmed against the PRA Rulebook.*
