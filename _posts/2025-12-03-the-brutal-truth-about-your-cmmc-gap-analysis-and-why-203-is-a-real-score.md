---
title: "The Brutal Truth About Your CMMC Gap Analysis (And Why -203 is a Real Score)"
description: "CMMC scoring starts at 110 and can fall to -203. Learn how the points work, why contractors overrate themselves, and how to run an honest gap analysis."
date: 2025-12-03
last_modified_at: 2026-12-26
image: "images/posts/12-03-2025/the-brutal-truth-about-your-cmmc-gap-analysis-and-why-203-is-a-real-score.png"
categories: ["Assessment Prep"]
excerpt: "If you are a defense contractor, you probably think your company is “pretty secure.” You have a firewall. You run antivirus software. You have passwords on everything."
---

If you are a defense contractor, you probably think your company is “pretty secure.” You have a firewall. You run antivirus software. You have passwords on everything.

So, when you hear about the Cybersecurity Maturity Model Certification (CMMC) and its 110 controls, you might figure, “We’ll probably score fairly decently. Maybe a 70 to 80% compliant.”

**Wrong.**

In the world of CMMC and NIST 800-171, you don’t start at zero and earn points for good behavior. You start at a perfect score of **110**… and then the Department of Defense starts subtracting.

And the math is brutal.

## The -203 Reality Check

Most people are shocked to learn that the lowest possible score for a CMMC assessment isn’t zero. It’s **-203**.

How is that possible?

The DoD’s scoring methodology weights each control by what a gap would do to your security.

- **1 point:** a limited or indirect effect.

- **3 points:** a specific and confined effect.

- **5 points:** a gap that could lead to significant exploitation of your network or loss of CUI.

Don’t assume the basics are cheap. Many basic requirements are worth 5 points.

Here is the kicker: If you miss a 5-point control, like  CA.L2-3.12.1 – SECURITY CONTROL ASSESSMENT, you don’t just get a zero for that question. You *lose* those 5 points from your total score.

If you have a System Security Plan and nothing else in place, you score -203. Without a current System Security Plan, there is no valid score at all. In our experience, most contractors doing their first honest self-assessment land somewhere between **-50 and +20**. If that’s you, don’t panic. That is normal for a first run. But you need to know that number so you can fix it.

## The “Pencil Whipping” Trap

The single biggest mistake contractors make during a gap analysis is **“Pencil Whipping.”** (This also opens yourself up to the False Claims Act)

This happens when you mark a control as “Met” because you *kind of* do it.

- **Example:** Control 3.1.1 requires you to limit system access to authorized users.

- **The Trap:** You may think, “We have passwords, so check!”

- **The Reality:** The assessment objective really asks: *Have you identified the authorized users? What about those processes acting on behalf of those users? What about those devices? (oh, by the way, is this written in a policy/procedure anywhere to show you have proof of doing so?)*

If you miss **one** part of that objective ([Check out the CMMC L2 Assessment Guide Here](https://dodcio.defense.gov/Portals/0/Documents/CMMC/AssessmentGuideL2v2.pdf)), the score for the entire control is **zero**. There is almost no partial credit in CMMC. The [only two exceptions](https://www.ecfr.gov/current/title-32/section-170.24) are multi-factor authentication (3.5.3) and FIPS-validated encryption (3.13.11), but don’t bank on those saving you. Furthermore, you can get a conditional certification with less than 110 but you need 110 for the final certification!

## The Two Documents You Can’t Live Without

A [gap analysis](/cmmc-gap-analysis/) isn’t just a test; it’s a to-do list. Once you have your brutal, honest score, you have the raw material for the two most important documents you will ever own:

1. **The System Security Plan (SSP):** This is your compliance blueprint. It details every system, every policy, and every tool you use to protect Controlled Unclassified Information (CUI).

2. **The Plan of Action & Milestones (POA&M):** This is your remediation roadmap. It lists every failure, who is going to fix it, and when it will be done.

## Stop Guessing. Start Calculating.

If you are serious about keeping your DoD contracts, you need to stop assuming you are secure and start proving it.

Open our [SPRS score calculator](/sprs-score-calculator/) and go through the 110 controls. Be honest. If your score is negative, that’s fine. But you can’t fix what you don’t measure.

Get your number. Then let’s get to work.

## Official Sources

- [32 CFR 170.24](https://www.ecfr.gov/current/title-32/section-170.24): the scoring methodology, including point values and partial credit
- [32 CFR 170.21](https://www.ecfr.gov/current/title-32/section-170.21): what a Conditional status allows
