---
title: "Which CMMC Requirements Can Go on a POA&M?"
description: "At CMMC Level 2, only certain 1-point requirements can go on a POA&M, and you need a score of at least 88. See what is excluded and how closeout works."
date: 2027-01-05
image: "/images/posts/01-05-2027/which-cmmc-requirements-can-go-on-a-poam.jpg"
categories: ["Assessment Prep"]
excerpt: "At CMMC Level 2, most 1-point requirements can go on a POA&M if you score at least 88 out of 110. Six requirements can never go on one, and everything has to be closed within 180 days."
---

At CMMC Level 2, most 1-point requirements can go on a Plan of Action and Milestones (POA&M), as long as you score at least 88 out of 110. Requirements worth 3 or 5 points can't, with one exception for encryption. Six requirements can never go on one. Level 1 does not allow a POA&M at all.

If you meet those conditions, you get a Conditional status and 180 days to close every open item. The limits come from [32 CFR 170.21](https://www.ecfr.gov/current/title-32/section-170.21), and they are the same for a self-assessment and a C3PAO assessment.

## What can and can't go on a Level 2 POA&M?

| Requirement scored NOT MET | Allowed on a POA&M? |
|---|---|
| Worth 1 point, and not one of the six below | Yes |
| 3.13.11, encryption in use but not FIPS-validated (3 points) | Yes, the only exception |
| 3.13.11, no encryption in use (5 points) | No |
| 3.5.3, multi-factor authentication (3 or 5 points) | No |
| Anything else worth 3 or 5 points | No |
| 3.1.20, external connections | No |
| 3.1.22, control of public information | No |
| 3.10.3, escorting visitors | No |
| 3.10.4, physical access logs | No |
| 3.10.5, managing physical access | No |
| 3.12.4, System Security Plan (SSP) | No |

All of these conditions apply together. A score of 88 or more does not help if even one open item isn't allowed.

## Which ones do contractors get wrong?

**"It's only one point, so it can wait."** That is the most common wrong assumption. External connections, public information, escorting visitors, physical access logs and managing physical access are worth 1 point each, and people treat them as minor. The rule excludes all five by name.

**The SSP.** It has no point value because [without an up-to-date one, the assessment can't be completed](https://www.ecfr.gov/current/title-32/section-170.24).

**MFA.** Covering only remote and privileged users earns partial credit, but it still costs 3 points. That keeps it off a POA&M.

## How does the 88 minimum work?

You start at 110 and lose points for each requirement scored NOT MET. The rule requires at least 80 percent, which is 88. That leaves 22 points to lose:

- **22 one-point items open:** 110 − 22 = 88. You are exactly at the minimum.
- **Encryption in use but not FIPS-validated:** that takes 3 of the 22 points, which leaves room for 19 one-point items.

For how the points are assigned, see [How to Calculate Your SPRS Score](/2026/04/18/how-to-calculate-sprs-score/).

## Should you plan on a Conditional status?

No. Fix everything you can first. Plan for a Final status and treat Conditional as a safety net.

It is reasonable when what's left is a few 1-point items, and each one has:

- A known fix
- An owner
- A budget
- A date well inside 180 days

It is a bad plan if you don't yet know how you'll fix something. If that's where you are, start with a [gap analysis](/cmmc-gap-analysis/), not an assessment.

Some gaps never need to reach a POA&M. In a certification assessment, [a NOT MET requirement can be re-evaluated](https://www.ecfr.gov/current/title-32/section-170.17) during the assessment and for 10 business days afterward, if you have more evidence that it is met, the change doesn't affect other requirements already scored MET, and the findings report hasn't been delivered.

## What happens during the 180 days?

The clock starts on your Conditional CMMC Status Date. Before it runs out, you have to fix every open item and pass a closeout assessment, which looks only at the requirements on the POA&M. For a self-assessment, you do the closeout yourself. For a certification, an authorized or accredited C3PAO does it, and [the results have to be posted within the same 180 days](https://www.ecfr.gov/current/title-32/section-170.17).

If you miss the deadline, the Conditional status expires. You can't win new awards that require that status until you earn a new one, and your current contracts can be affected too.

Your Affirming Official also has to [submit an affirmation in SPRS](https://www.ecfr.gov/current/title-32/section-170.22) when you get the Conditional status, and again after a successful closeout.

The time usually goes to:

- Purchasing
- Vendor lead times
- Change approval
- Building evidence that the fix is working, not just installed

**Agree on the closeout with your C3PAO as soon as you get the Conditional status.** Aim to finish the fixes by about day 120, so there is room for the closeout.

**You only get to finalize it once.** [DoD's CMMC FAQ](https://dowcio.war.gov/Portals/0/Documents/CMMC/FAQsv6.pdf) says so for closeouts a C3PAO submits. If an item is still NOT MET at that point, the Conditional status ends and you need a new assessment.

A successful closeout does not restart the three-year clock. It still runs from [the date of the Conditional status](https://www.ecfr.gov/current/title-32/section-170.4).

## Can encryption wait?

Only if encryption is already in use and the problem is that it isn't FIPS-validated. These are the places to check:

- VPNs and firewalls not running in FIPS mode
- Laptops and servers where FIPS mode was never turned on
- Backups
- USB drives
- File transfer and remote access tools

A setting change is usually quick. Replacing hardware or a product can use most of the 180 days. Find out which one it is before the assessment.

Check the validation itself too. [NIST set September 21, 2026](https://csrc.nist.gov/projects/cryptographic-module-validation-program) as the date FIPS 140-2 certificates move to its Historical List, and says federal agencies can keep using those modules for existing systems only. You can look up a module's current status in [NIST's search of validated modules](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules/search).

## Is a POA&M the same as an operational plan of action?

No, and contractors often confuse them. [The rule defines them separately](https://www.ecfr.gov/current/title-32/section-170.4).

| | Assessment POA&M | Operational plan of action |
|---|---|---|
| **Covers** | Requirements scored NOT MET in the assessment | Temporary problems that come up after a control is in place, such as a patch |
| **Limit** | 180 days | None set by the rule |
| **Score** | NOT MET until closeout | [MET, if the plan addresses the problem properly](https://www.ecfr.gov/current/title-32/section-170.24) and shows progress |

[The rule gives a good example](https://www.ecfr.gov/current/title-32/section-170.4). If validated encryption needs a patch, and the patched version is no longer the validated one, that may be a temporary deficiency. It belongs in an operational plan of action.

An operational plan of action is not for a control you are still putting in place. That requirement is NOT MET. The rule leaves a narrow exception for specific issues found on a very small part of your equipment during a rollout.

## What does a good POA&M entry include?

- The requirement, and the exact assessment objective that failed
- The fix
- One owner
- The resources it needs
- Milestones with dates
- The evidence that will prove it's closed

A weak entry says "implement MFA, IT, Q2." It doesn't say what failed, who is responsible or how anyone will know it's done. And as covered above, MFA can't go on the assessment POA&M in the first place.

## Official Sources

- [32 CFR 170.21](https://www.ecfr.gov/current/title-32/section-170.21): the minimum score, the excluded requirements, the encryption exception and the 180-day closeout
- [32 CFR 170.24](https://www.ecfr.gov/current/title-32/section-170.24): point values, partial credit and assessment findings
- [32 CFR 170.4](https://www.ecfr.gov/current/title-32/section-170.4): definitions of POA&M, operational plan of action, temporary deficiency and CMMC Status Date
- [32 CFR 170.16](https://www.ecfr.gov/current/title-32/section-170.16) and [170.17](https://www.ecfr.gov/current/title-32/section-170.17): Conditional status for self-assessments and C3PAO assessments
- [32 CFR 170.22](https://www.ecfr.gov/current/title-32/section-170.22): affirmations in SPRS
- [DoD CMMC FAQs, July 2026](https://dowcio.war.gov/Portals/0/Documents/CMMC/FAQsv6.pdf): finalizing a closeout
- [NIST Cryptographic Module Validation Program](https://csrc.nist.gov/projects/cryptographic-module-validation-program): the FIPS 140-2 move to the Historical List

**Want to see where your score stands? [Open the SPRS score calculator](/sprs-score-calculator/).**
