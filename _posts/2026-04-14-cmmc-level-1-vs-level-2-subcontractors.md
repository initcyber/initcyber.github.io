---
title: "CMMC Level 1 vs Level 2: What’s the Actual Difference for Subcontractors"
description: "CMMC Level 1 or Level 2? Compare the controls, assessment type, and effort for subcontractors, and learn which contract clauses tell you what applies."
date: 2026-04-14
last_modified_at: 2026-12-26
categories: ["CMMC Fundamentals"]
excerpt: "Level 1 is a 15-control annual self-attestation. Level 2 is a 110-control requirement for DoD subcontractors handling CUI. Your contract determines whether you need a Level 2 self-assessment or a C3PAO assessment."
---

*Level 1 is a 15-control annual self-attestation. Level 2 is a 110-control requirement for DoD subcontractors handling CUI. Your contract determines whether you need a Level 2 self-assessment or an assessment by a Certified Third-Party Assessment Organization (C3PAO). The gap between the two is significant – in documentation burden, remediation cost, and time to certification.*

## What Is CMMC Level 1?

CMMC Level 1 applies to contractors who handle Federal Contract Information (FCI) but not Controlled Unclassified Information (CUI). It covers 15 practices drawn from FAR 52.204-21 ([52.240-93](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-40) in newer contracts): basic cybersecurity hygiene covering antivirus, access control, password management, and similar foundational controls.

Level 1 is self-attested annually. You document your implementation, a senior official signs off, and you submit to the Supplier Performance Risk System (SPRS). No third-party assessor required.

## What Is CMMC Level 2?

CMMC Level 2 aligns directly to NIST SP 800-171 Rev 2 – all 110 security requirements across 14 domains. It applies to any contractor or subcontractor whose work involves CUI: technical specifications, controlled drawings, export-controlled data, military design documents, and similar sensitive material.

Your contract determines whether you need a Level 2 self-assessment or a C3PAO assessment. Either one is repeated every three years. If the solicitation specifies a C3PAO assessment, it has to come from a C3PAO authorized by the Cyber AB.

## How Do You Know Which Level Applies to You?

Look at your contract. If DFARS 252.204-7012 is present, check whether you'll receive or create CUI. The clause appears in most DoD contracts, so its presence alone doesn't mean Level 2 applies. If your contract references FAR 52.204-21 only and does not involve CUI, Level 1 is your baseline.

When in doubt, ask your contracting officer what data you handle under the contract and whether any of it is CUI under the National Archives CUI Registry. If the answer is yes, plan for Level 2.

## The Practical Difference in Cost and Effort

Level 1 self-attestation can typically be completed in a few days with basic documentation. Level 2 is a different scope entirely. How long a [gap analysis](/cmmc-gap-analysis/) takes depends on your scope and the size of your environment. Remediation can run months and tens of thousands of dollars depending on your environment. The C3PAO assessment itself is a formal engagement with evidence review, interviews, and a final report.

This is why the readiness phase matters. Before you spend on remediation, you need to know what you are actually remediating and what your current SPRS score reflects.

## What If I Am a Subcontractor to a Prime?

Flow-down is the key concept. If a prime contractor receives CUI and passes any portion of that work or related data to you, the CMMC requirement flows down. Your level depends on what data you process, store, or transmit on your own systems, not whether your name is on the prime contract.

[The rule](https://www.ecfr.gov/current/title-32/section-170.23) sets these minimums:

| What you handle | What the prime contract requires | Your minimum status |
| --- | --- | --- |
| FCI only | Any level | Level 1 (Self) |
| CUI | Level 2 (Self) | Level 2 (Self) |
| CUI | Level 2 (C3PAO) or Level 3 | Level 2 (C3PAO) |

Many subcontractors underestimate this. If you manufacture to controlled specifications or support a system that processes CUI, assume Level 2 applies and verify with your prime.

## Official Sources

- [32 CFR 170.15](https://www.ecfr.gov/current/title-32/section-170.15): Level 1 self-assessment requirements
- [32 CFR 170.17](https://www.ecfr.gov/current/title-32/section-170.17): Level 2 certification assessment requirements
- [32 CFR 170.23](https://www.ecfr.gov/current/title-32/section-170.23): which level flows down to subcontractors

*Init Cyber provides fixed-fee or hourly CMMC Level 2 gap assessments and program management for DoD prime and subcontractors.*
