---
title: "Is My MSP in Scope for CMMC?"
description: "Your MSP can be in scope for CMMC even if it never opens CUI. See what the rule says, which tools matter and what to ask your MSP for."
date: 2026-12-26
image: "/images/posts/12-26-2026/is-my-msp-in-scope-for-cmmc.jpg"
categories: ["Assessment Prep"]
excerpt: "Your MSP's services are in your CMMC Level 2 scope if CUI or security protection data is on the MSP's systems. It does not matter whether anyone at the MSP opens CUI."
---

Yes, if your managed service provider (MSP) processes, stores or transmits Controlled Unclassified Information (CUI) or security protection data on its own systems. Its services are then in your CMMC Level 2 assessment scope. It does not matter whether anyone at the MSP ever opens CUI.

For Level 2, the MSP does not need its own CMMC certificate. You do need to show what it does for you, and who is responsible for each requirement.

## What does the CMMC rule say about MSPs?

The rule does not use the term "MSP". It uses **External Service Provider (ESP)**: outside people, technology or facilities that you use for IT or cybersecurity services. Under [32 CFR 170.4](https://www.ecfr.gov/current/title-32/section-170.4), a provider counts as an ESP only when CUI or security protection data is processed, stored or transmitted on its assets.

**Security protection data** is the part people miss. It includes:

- Configuration data for your security tools
- Log files those tools create or collect
- Configuration or vulnerability information about in-scope systems
- Passwords that give access to the in-scope environment

[32 CFR 170.19](https://www.ecfr.gov/current/title-32/section-170.19) then sets out how each kind of provider is treated at Level 2:

| On the provider's systems | MSP, not a cloud provider | Cloud service provider |
|---|---|---|
| CUI, with or without security protection data | Its services are assessed as part of your assessment | Must meet the FedRAMP requirements in DFARS 252.204-7012 |
| Security protection data only | Its services are assessed as Security Protection Assets | Its services are assessed as Security Protection Assets |
| Neither | Not an ESP under CMMC | Not an ESP under CMMC |

Security Protection Assets are assessed against the Level 2 requirements that are relevant to what they do, not automatically against all 110.

## Is my MSP a cloud service provider?

Not just because it manages your cloud. DoD said in the [final CMMC rule](https://www.govinfo.gov/content/pkg/FR-2024-10-15/html/2024-22905.htm) that a provider managing a third-party cloud service for you is not a cloud service provider. Neither is one that uses cloud tools to deliver its services.

The license matters too. DoD's CMMC FAQ says that if the cloud tenant is licensed to you, your MSP is not a cloud service provider, even if it resells you the service. If the MSP holds the contract with the cloud provider and modifies the basic service, it may be one, and would have to meet the FedRAMP requirements.

An MSP that offers its own cloud service, such as hosting on its own platform, can be one. If CUI goes into that cloud, the offering must be FedRAMP Moderate authorized or meet DoD's requirements for equivalency.

## What are the two biggest mistakes?

**Assuming the MSP is out of scope because it never opens CUI.** Security data counts too: logs, configurations, passwords and vulnerability results.

**Assuming that hiring an MSP hands over the responsibility.** It does not. The MSP can do the work, but you still have to show that every requirement is met.

## Which MSP tools matter most?

Look at the tools, not just the contract. I start with remote management, because it has admin control of in-scope machines.

| Tool | Why it matters |
|---|---|
| Remote management | Has admin control of in-scope machines and holds information about how they are configured |
| Log monitoring | Collects logs from in-scope systems |
| Password vaults | Hold passwords to the in-scope environment |
| Endpoint security | Protects in-scope machines and holds their security data |
| Backups | Can hold CUI if they copy systems that store it |
| Ticketing | People paste in screenshots, configurations and sometimes CUI |

Ticketing is the one that gets overlooked.

For each tool, ask three questions:

1. What data does it hold?
2. What can it change?
3. Is it a cloud service?

The third question matters most when the answer to the first is CUI. A cloud ticketing or backup tool that holds CUI has to meet the FedRAMP requirements.

Encrypting the data does not change this. DoD's FAQ says encrypted CUI is still CUI, so a cloud backup of it needs the same FedRAMP standing.

## What if the MSP only connects to our systems remotely?

It depends on how it connects. DoD covered this in the final rule:

- **The MSP's staff work only on systems you provide.** If you supply all the processes, technology and facilities, the MSP does not need a CMMC assessment. Your policies and procedures apply to its staff.
- **The MSP connects its own equipment by VPN.** That equipment comes into your assessment scope. It has to meet your requirements for external access, and other requirements may apply depending on what the MSP does over that connection.
- **The MSP uses a virtual desktop.** Its device is out of scope if it is set up so that CUI cannot be processed, stored or transmitted on it beyond keyboard, video and mouse traffic. That covers the device only. If the MSP also keeps your logs, passwords or configurations on its own systems, those services are still in scope.

## What should I ask my MSP for?

These are the five things I ask for:

1. **A service description** that says what the MSP does for you.
2. **A customer responsibility matrix** that shows who does what for each requirement.
3. **A list of tools** and where their data lives.
4. **Evidence** for the requirements the MSP performs.
5. **Someone who can be interviewed** during the assessment.

The rule calls for the first two. It also requires your System Security Plan (SSP) to document the MSP, your relationship with it and the services it provides.

The matrix is usually the weak spot. It is missing, generic, or says "shared" without saying who does what. For every shared requirement, write down your part and the MSP's part. Then check that the matrix lines up with your SSP.

Expect this to come up early. External providers are one of the [seven questions a C3PAO will ask you first](/2026/03/27/7-questions-a-c3pao-will-ask-you-first/).

## What are the warning signs?

- **"We're CMMC compliant, so you're covered."** An MSP's status does not transfer to you.
- **They can't say which requirements they handle,** or won't put it in writing.
- **They won't provide evidence** or make staff available for the assessment.
- **They use shared admin accounts or have no multi-factor authentication** on their own tools.

If you hear one of these, deal with it before you schedule an assessment. Changing MSPs is one of the things that can [extend a Level 2 timeline](/2026/04/16/how-long-cmmc-level-2-certification/).

## Should my MSP get its own CMMC Level 2 certification?

The rule does not require it. An MSP can choose to be assessed, which can reduce its effort during your assessment.

| It makes more sense when the MSP | It makes less sense when the MSP |
|---|---|
| Supports many defense contractors | Has only one or two defense clients |
| Handles CUI | Has a small role |
| Keeps answering the same assessment questions for each client | |

If it does, the level and assessment type have to match or exceed what your contract requires, and the assessment has to cover the systems used to support you.

Either way, the MSP's certification does not certify you, and you still need the responsibility matrix.

## Where should I start?

Ask your MSP for the tool list and the responsibility matrix this week. Compare both with your SSP. If something doesn't match, a [gap analysis](/cmmc-gap-analysis/) will show what needs to be fixed.

## Official Sources

- [32 CFR 170.4](https://www.ecfr.gov/current/title-32/section-170.4): definitions of External Service Provider, Cloud Service Provider and Security Protection Data
- [32 CFR 170.19](https://www.ecfr.gov/current/title-32/section-170.19): CMMC scoping, including the External Service Provider table
- [32 CFR 170.17](https://www.ecfr.gov/current/title-32/section-170.17): using cloud and other external providers in a Level 2 certification assessment
- [CMMC Program final rule, 89 FR 83092](https://www.govinfo.gov/content/pkg/FR-2024-10-15/html/2024-22905.htm): DoD's answers on MSPs, remote access and voluntary assessments
- [DoD CMMC FAQs, July 2026](https://dowcio.war.gov/Portals/0/Documents/CMMC/FAQsv6.pdf): MSPs, cloud providers, encrypted CUI and virtual desktops

**Not sure how your MSP fits into your scope? [Book a free 20-minute consultation](https://cal.com/initcyber/cmmc-consultation).**
