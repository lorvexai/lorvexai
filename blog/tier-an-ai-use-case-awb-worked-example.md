---
title: "Tiering an AI use case: scoring five AWB examples"
date: 2026-12-01
excerpt: How the toolkit's tiering worksheet turns nine factor scores into a suggested tier, using five fictional use cases from Avon & Wessex Bank, including one override.
topic: Model Risk
tags:
  - Model risk
  - Tiering
  - Toolkit
  - AWB
---

# Tiering an AI use case: scoring five AWB examples

*A companion to the [use-case risk tiering worksheet](/toolkit/#use-case-risk-tiering) and the [browser calculator](/tools). Avon & Wessex Bank (AWB) is fictional and the scores are illustrations.*

---

## The method in one paragraph

Each use case is scored from 1 (low) to 3 (high) on nine factors. Four are impact factors: financial, customer or conduct, regulatory reporting, and prudential or operational risk. Five are complexity and exposure factors: degree of automation, complexity and explainability, data sensitivity, third-party dependency and reversibility of errors. The impact rating is the highest of the four impact scores. The complexity rating is the average of the five, rounded to the nearest whole number. The two ratings are then read off a three-by-three matrix to give Tier 1, 2 or 3.

That is simple on purpose. It is meant to make a conversation easier, not to replace judgement.

## Why the highest impact score and an average complexity

Impact uses the highest score because one serious consequence is enough to matter. A system with low financial impact that feeds a regulatory return should not be rated low just because three other impact factors are low.

Complexity uses an average because the five factors describe how hard the system is to control, and they tend to move together. The cost of an average is that it can hide a single high factor. A system with four 1s and one 3 averages 1.4 and rounds to 1. That is why the worksheet has a proposed tier column, a rationale column and a "challenged by" column. If the average looks wrong for a particular system, the override is the place to say so.

## Five AWB examples

**AI-001, regulatory change assistant.** Impact scores are 1, 1, 2 and 1, so the impact rating is 2, because outputs support regulatory change work. Complexity scores are 1, 2, 1, 2 and 1, an average of 1.4, which rounds to 1. The matrix gives Tier 2. The suggested tier was accepted, and the rationale notes that a person reviews every output.

**AI-002, retail credit scorecard challenger.** Three of the four impact factors score 3, so impact is 3. Complexity averages 2.4 and rounds to 2. Impact 3 gives Tier 3 whatever the complexity. It affects customer outcomes and lending decisions.

**AI-003, meeting notes summariser.** Every impact factor scores 1. Complexity scores are 1, 2, 2, 3 and 1, an average of 1.8, which rounds to 2. The matrix suggests Tier 1. AWB's proposed tier is Tier 2. The rationale says the vendor changed its terms and that meetings can contain confidential material, so the tier was raised pending a contract check, with Information Security as the challenger. This is the override the worksheet is built for: the numbers said one thing and a person with context said another, and both are recorded.

**AI-004, complaints triage classifier.** Impact is 2, driven by the customer score. Complexity averages 1.8 and rounds to 2. Tier 2, in pilot for one team.

**AI-005, regulatory report reconciliation agent.** Regulatory reporting impact scores 3, so impact is 3 and the matrix gives Tier 3. The rationale notes that formal governance should apply before any production use.

## How this lines up with the supervisors

PRA SS1/23 asks firms to use one consistent firm-wide approach that gives each model a materiality rating and a complexity rating, and to review the tiering approach itself periodically. The shape of the worksheet is similar, but its definitions are simpler and are not taken from the SS. If your firm is in scope of SS1/23, your own tiering approach should be built from the text and your own policy.

The US guidance, SR 26-2, describes materiality as a combination of exposure and purpose, says some models may be treated as immaterial but should be identified and watched for when they become material, and says higher materiality warrants more rigorous oversight. Generative and agentic AI are outside its scope, though it still expects firms to set appropriate controls through their own risk management. Several AWB examples above are LLM workflows or agents, so US readers should treat them as governed by the firm's own approach, not by that guidance.

Tiering is also separate from classification under the EU AI Act. AWB is a UK bank, and a use case such as a credit scorecard would only raise Act questions if there is an EU connection. The worksheet does not decide that.

## Using it well

- Have someone other than the owner challenge the scores.
- Write the rationale in a sentence a validator could follow.
- Revisit the tier when something material changes, such as a vendor terms change, as in AI-003.
- Replace the scales and the matrix with your own. The ones in the template are examples.

*This is educational material. It is not legal, regulatory, model validation or other professional advice, and the scales, scores and tier descriptions are illustrations, not a regulatory standard. Check your own policies and the primary documents before you act.*
