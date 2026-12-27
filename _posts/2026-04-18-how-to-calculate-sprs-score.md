---
title: "How to Calculate Your SPRS Score Before Your Assessment"
description: "Learn how SPRS scoring works, how the 1, 3, and 5 point deductions add up, and how to calculate your own score before a C3PAO assessment."
date: 2026-04-18
last_modified_at: 2026-12-26
image: "images/posts/04-18-2026/how-to-calculate-sprs-score.png"
categories: ["Assessment Prep"]
excerpt: "Your SPRS score is visible to every DoD contracting officer who pulls your record. Knowing what it should be before a C3PAO confirms it lets you make informed decisions about remediation spending..."
---

*Your SPRS score is visible to every DoD contracting officer who pulls your record. Knowing what it should be before a C3PAO confirms it lets you make informed decisions about remediation spending and contract pursuit.*

## What the SPRS Score Is

The Supplier Performance Risk System (SPRS) score represents your self-assessed implementation of NIST SP 800-171. It starts at 110 and loses points for each requirement that is not fully implemented. Point values range from 1 to 5 per requirement depending on how DoD has weighted each control’s risk impact.

A score of 110 means all 110 requirements are fully implemented. Scores below 0 are possible and common for organizations that have not prioritized compliance. The score you submit to SPRS is based on your honest self-assessment, signed off by a senior official.

## How the Point Deductions Work

DoD’s scoring methodology assigns each of the 110 requirements a weight of 1, 3, or 5 points based on risk. Requirements that are not implemented deduct their full point value. Requirements that are partially implemented also deduct their full value, with two exceptions. Multi-factor authentication (3.5.3) deducts 3 points instead of 5 if it covers only remote and privileged users. Encryption that protects CUI (3.13.11) deducts 3 points instead of 5 if it is in use but not FIPS-validated.

This means a small number of high-weight unimplemented controls can significantly drag your score. Multi-factor authentication, audit logging, and incident response planning are among the higher-weighted requirements. Organizations that have not implemented these can find themselves well below zero before accounting for the rest of the gap.

## How to Run Your Own Pre-Assessment Calculation

Go through each of the 110 NIST 800-171 requirements and mark each as fully implemented, partially implemented, or not implemented. For each that is not fully implemented, note its DoD-assigned point value from the NIST scoring methodology. Subtract those values from 110.

The result is your projected SPRS score. Use our [SPRS score calculator](/sprs-score-calculator/) to run the numbers and see where your biggest point losses are. This tells you where remediation spending will have the highest score impact before your official assessment.

## What Happens If Your Score Is Very Low

A low or negative score may not automatically disqualify a company from contract pursuit, but contracting officers do review SPRS scores and can factor them into source selection. Your score must also reflect reality – submitting an inflated SPRS score is a False Claims Act exposure, not just a compliance issue.

If your score is low, submit it accurately with a POA&M that shows a credible remediation plan and timeline. Update the score in SPRS as you close gaps. Assessors and contracting officers will look more favorably at an organization with a -30 score and a substantive plan than one with an unexplained 95 that does not match observed controls.

## Official Sources

- [32 CFR 170.24](https://www.ecfr.gov/current/title-32/section-170.24): the CMMC scoring methodology, including point values and partial credit
- [NIST SP 800-171 DoD Assessment Methodology, Version 1.2.1](https://www.acq.osd.mil/asda/dpc/cp/cyber/docs/safeguarding/NIST-SP-800-171-Assessment-Methodology-Version-1.2.1-6.24.2020.pdf): the DoD document behind the SPRS score

*Already have a score? [SPRS score validation](/sprs-score-validation/) checks it independently. Init Cyber’s [gap assessments](/cmmc-gap-analysis/) include a projected SPRS score and prioritized POA&M so you know exactly where you stand before your C3PAO date. Fixed fee.*
