---
title: "How to fill in an AI model inventory: six AWB entries"
date: 2026-12-01
excerpt: A walk through the toolkit's inventory template using six fictional entries from Avon & Wessex Bank, from a credit scorecard to a retired chatbot.
topic: Model Risk
tags:
  - Model risk
  - Inventory
  - Toolkit
  - AWB
---

# How to fill in an AI model inventory: six AWB entries

*A companion to the [AI model inventory template](/toolkit/#ai-model-inventory). The bank, Avon & Wessex Bank (AWB), is fictional, as in [The AWB Build](/awb-build). The entries are illustrations, not real systems.*

---

## Start with one row per use case

An inventory is useful when someone can answer three questions from it: what AI is in use, who owns it, and when it was last looked at. The template keeps that to one row per use case, with sixteen columns. Most of them are plain text. A few do real work, and those are worth getting right.

The six sample rows are AI-001 to AI-006. They cover a retrieval assistant, a credit scorecard, a vendor feature, a complaints classifier, an agent in a sandbox and a retired chatbot. The mix is deliberate: an inventory that only lists "models" in the narrow sense will miss most of what teams actually run.

## The columns that do the work

**Model and version.** For AI-001 the entry says a hosted model from a vendor, with the version pinned, plus a separate embedding model. Recording the pinned version matters because a vendor can later route that name to something newer. Without the version, nobody can tell whether the thing that was approved is the thing now running. The [vendor model change log](/toolkit/#vendor-model-change-log) uses the inventory ID to connect the two.

**Human oversight.** AI-001 says a named reviewer checks every output before use. AI-005 says an analyst approves each proposed explanation and that the agent has no write access. These are the sentences a validator will read first, so they should be specific about who does what and where the boundary is.

**Materiality tier and approval status.** AI-002, the credit scorecard challenger, is Tier 3 and approved. AI-005 is also Tier 3 but marked "Experimental, not approved for production", with a note that it runs in a sandbox only and makes no live submissions. Two rows with the same tier and different status is normal. Tier says how much governance a system needs. Status says where it has got to.

## Three rows worth a closer look

**AI-003, the meeting notes summariser.** It is a feature inside a vendor's collaboration suite, so nobody at AWB built it, and it would be easy to leave off. The row shows why it belongs: it processes meeting audio and transcripts. Its tier is Tier 2, and the note records that it was raised from Tier 1 after a vendor terms change. A reader can follow the reasoning without asking anyone.

**AI-005, the reconciliation agent.** An agent that flags breaks between report figures and source ledgers touches regulatory reporting, even in a sandbox. Listing it before it goes live means governance starts before production, not after.

**AI-006, the retired FAQ assistant.** It is marked "Retired" but the row stays. PRA SS1/23 expects an inventory that covers models in use, under development and decommissioned, so removing retired entries would go against that. A retired row also answers the audit question of what was running in a given period.

## What the supervisors say

PRA SS1/23 sets out inventory expectations under its first principle. As I read it, the inventory should be complete, held firm-wide, and capture purpose and use, limitations, validation findings and governance details. The SS applies initially to firms with internal model approval for regulatory capital, and others may find it useful. The US guidance that replaced SR 11-7 in April 2026, SR 26-2, says inventories commonly hold comprehensive information on models, and that the level of detail can vary but should be enough to understand model risk individually and in aggregate.

Both leave the format to the firm. The template is one reasonable way to meet that, not a prescribed one. See the [crosswalk](/crosswalk) for how five frameworks treat inventories.

## Common mistakes

- Leaving off vendor features because nobody on the team built them.
- Recording the product name but not the version.
- Having no monitoring owner, so a row is accurate on the day it is written and never again.
- Treating the tier as a label rather than something that drives review dates. In the template, the next review date is calculated from the tier, using intervals you should replace with your own policy.

## Using the template

Delete the six AWB rows, keep the drop-downs and add your own use cases. Edit the lists on the Lists sheet so the values match your policy. If you want a way to reach an indicative tier, the [tiering calculator](/tools) uses the same method as the tiering worksheet.

*These templates and examples are educational. They are not legal, regulatory, model validation or other professional advice, and the sample entries, tiers and review intervals are illustrations. Check your own policies and the primary documents, and take advice where needed. Paragraph-level reading of SS1/23 should be confirmed against the PRA Rulebook.*
