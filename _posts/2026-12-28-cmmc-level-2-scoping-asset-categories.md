---
title: "CMMC Level 2 Scoping: The Asset Categories Explained"
description: "CMMC Level 2 sorts your assets into five categories. See what each one means, how it is assessed, and which labels contractors get wrong."
date: 2026-12-28
image: "/images/posts/12-28-2026/cmmc-level-2-scoping-asset-categories.jpg"
categories: ["Assessment Prep"]
excerpt: "CMMC Level 2 sorts everything in your environment into five asset categories. Four are in scope and one is not. The category decides how closely each asset is assessed."
---

CMMC Level 2 sorts your assets into five categories: CUI Assets, Security Protection Assets, Contractor Risk Managed Assets, Specialized Assets and Out-of-Scope Assets. The first four are in your assessment scope. The category decides how closely each asset is assessed, so a wrong label can cause problems during the assessment.

## What are the CMMC Level 2 asset categories?

This table summarizes Table 3 in [32 CFR 170.19](https://www.ecfr.gov/current/title-32/section-170.19).

| Category | What it is | How it is assessed |
|---|---|---|
| CUI Assets | Process, store or transmit Controlled Unclassified Information (CUI) | Against all Level 2 requirements |
| Security Protection Assets | Provide security functions for your assessment scope | Against the Level 2 requirements relevant to what they do |
| Contractor Risk Managed Assets | Can handle CUI, but are not intended to because of your policies, procedures and practices | Review of your System Security Plan (SSP), with a limited check if something raises questions |
| Specialized Assets | Can handle CUI but cannot be fully secured | Review of your SSP only |
| Out-of-Scope Assets | Cannot handle CUI, or are physically or logically separated from CUI Assets, and do not protect CUI Assets | Not assessed, but you must be ready to justify the label |

Every in-scope asset goes in your asset inventory and on your network diagram. Your SSP has to explain how you treat it, but DoD's [Level 2 Scoping Guide](https://dodcio.defense.gov/Portals/0/Documents/CMMC/ScopingGuideL2v2.pdf) says you do not have to list every asset there.

You decide which category each asset belongs in. If you are having a certification assessment, DoD expects you to go over the categories with your C3PAO during the first scoping discussion, to avoid disagreements later.

## What counts as a CUI Asset?

Anything that processes, stores or transmits CUI. The rule defines those words broadly. Opening, editing or printing CUI counts. So does keeping it on paper.

If you are not sure where your CUI is, stop here and [find it first](/2026/04/06/how-to-actually-find-your-cui/). Every other category depends on that answer.

## Which Security Protection Assets do people miss?

The ones with no CUI on them. The firewall, log monitoring, the identity system and your managed service provider's tools often get left out for that reason.

The test is not whether the asset holds CUI. It is whether the asset provides security for your assessment scope. If you use an outside IT provider, read [Is My MSP in Scope for CMMC?](/2026/12/26/is-my-msp-in-scope-for-cmmc/) next.

## When is Contractor Risk Managed the right label?

Use it when an asset could handle CUI, but your policies, procedures and practices keep CUI off it. The asset does not have to be separated from your CUI Assets.

The label is only for assets you own. Your MSP's equipment follows the external service provider rules instead.

The most common scoping mistake is using this label as a catch-all for anything the contractor doesn't want assessed. If CUI is really on the asset, it is a CUI Asset.

**It is not a free pass.** If your SSP documents the asset well enough, the review normally ends there. If your documentation or other findings raise questions, the assessor can run a limited check to look for deficiencies. DoD also said in the [final CMMC rule](https://www.govinfo.gov/content/pkg/FR-2024-10-15/html/2024-22905.htm) that all the security requirements must still be met for these assets. A limited check can lead to a requirement being scored NOT MET.

Two things make me question the label:

- The SSP names the category but not the reason.
- The user handles CUI every day, and only a policy stops it from landing on that machine.

To accept it, I want to see:

1. The asset covered in the inventory, the SSP and the network diagram
2. Why it could touch CUI
3. What keeps CUI off it
4. How the security requirements are met for it. DoD expects the SSP to describe this, not just name the category
5. Proof that the practice is followed

## What are Specialized Assets?

The rule names six types: Internet of Things devices, Industrial Internet of Things devices, operational technology, government furnished equipment, restricted information systems and test equipment.

This is not a label for anything that is hard to secure. DoD says the category does not let you broadly classify assets this way. One asset that misses one requirement is a temporary deficiency, not a Specialized Asset.

In small shops, I mostly see CNC and other shop floor machines, test and inspection equipment, and government furnished equipment.

**They still need paperwork.** At Level 2, the assessor reviews how your SSP covers them but does not assess them against the other requirements. That makes the SSP the whole case. Good documentation says:

- What the asset is and where it is
- Whether it handles CUI
- Why it cannot be fully secured
- What you do about the risk, such as isolating it, limiting access or controlling removable media

## How do I prove an asset is out of scope?

Show that it cannot process, store or transmit CUI, or that it is physically or logically separated from the assets that do. Either way, it must not provide security for your CUI Assets. An asset that fits any in-scope category cannot be called out of scope.

The Scoping Guide says out-of-scope assets have no documentation requirements, but you still have to be ready to justify the label. It describes two kinds of separation:

- **Physical:** the assets have no connection, wired or wireless. Data can only be moved by hand.
- **Logical:** the assets are connected, but software or network controls prevent data from moving between them.

Here is what I accept and what I don't:

| Holds up | Does not hold up |
|---|---|
| A separate network | "We don't put CUI there" |
| Firewall and VLAN rules that block the traffic, shown in the configuration | A VLAN with open routing between segments |
| | Encryption alone |

**Encryption is not separation.** [DoD's CMMC FAQ](https://dowcio.war.gov/Portals/0/Documents/CMMC/FAQsv6.pdf) says encryption protects confidentiality but does not enforce a boundary the way firewalls or VLANs do.

Virtual desktops have their own rule. A device that connects to one is out of scope only if it is configured so that no CUI is processed, stored or transmitted on it beyond keyboard, video and mouse traffic.

## In what order should I sort my assets?

Start with the contract and follow the CUI. Then work in this order:

1. **CUI Assets**
2. **Security Protection Assets:** whatever protects the CUI Assets
3. **Specialized Assets**
4. **Contractor Risk Managed Assets**
5. **Out-of-Scope Assets:** last, because this label has to be justified

## What is usually missing?

Before you call the inventory and network diagram finished, check for:

- Cloud services
- MSP tools
- Printers and scanners
- Backups
- Mobile devices
- Connections to outside providers, shown on the diagram

If you can't place an asset with confidence, a [gap analysis](/cmmc-gap-analysis/) can settle the question before an assessment does.

## Official Sources

- [32 CFR 170.19](https://www.ecfr.gov/current/title-32/section-170.19): CMMC scoping, including Table 3 on the Level 2 asset categories
- [CMMC Scoping Guide, Level 2, Version 2.13](https://dodcio.defense.gov/Portals/0/Documents/CMMC/ScopingGuideL2v2.pdf): documentation and separation
- [32 CFR 170.4](https://www.ecfr.gov/current/title-32/section-170.4): definitions of the asset categories and of "process, store, or transmit"
- [CMMC Program final rule, 89 FR 83092](https://www.govinfo.gov/content/pkg/FR-2024-10-15/html/2024-22905.htm): DoD's answers on asset categories and Contractor Risk Managed Assets
- [DoD CMMC FAQs, July 2026](https://dowcio.war.gov/Portals/0/Documents/CMMC/FAQsv6.pdf): encryption and separation

**Not sure which category an asset belongs in? [Book a free 20-minute consultation](https://cal.com/initcyber/cmmc-consultation).**
