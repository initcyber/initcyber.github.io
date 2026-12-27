---
title: "CUI Identification: How to Find It, Label It, and Document It"
description: "Learn what counts as CUI, where it hides in a small defense contractor's systems, and how to label and document it before you set your SSP boundary."
date: 2026-04-22
last_modified_at: 2026-12-26
image: "images/posts/04-22-2026/cui-identification-find-label-document.png"
categories: ["Technical Implementation"]
excerpt: "You cannot protect what you have not identified. CUI identification is the foundational step before any other CMMC work makes sense. If you do not know where your CUI is, your SSP boundary is a..."
---

*You cannot protect what you have not identified. CUI identification is the foundational step before any other CMMC work makes sense. If you do not know where your CUI is, your SSP boundary is a guess and your [gap assessment](/cmmc-gap-analysis/) is measuring the wrong thing.*

## What Counts as CUI

Controlled Unclassified Information (CUI) is information the government creates or possesses, or that someone creates or possesses for the government, that a law, regulation, or government-wide policy requires or permits to be protected. It is not classified. If no law, regulation, or policy calls for the protection, it is not CUI, however sensitive it feels.

The [NARA CUI Registry](https://www.archives.gov/cui/registry/category-list) lists every category. These are the ones a defense contractor should know first:

- **[Controlled Technical Information (CTI)](https://www.archives.gov/cui/registry/category-detail/controlled-technical-info.html):** technical information with military or space application, such as engineering drawings, specifications, process sheets, and technical reports
- **[Export Controlled](https://www.archives.gov/cui/registry/category-detail/export-control.html):** information whose export is restricted
- **Privacy:** personnel records, health information, and similar data
- **Procurement and Acquisition:** source selection information, for example

The government agency that designates the information decides that it is CUI and applies the marking. Your contracting officer or prime should be able to tell you which categories apply to your contract. If they cannot, look at the contract itself for DFARS 252.204-7012 and any Contract Data Requirements Lists (CDRLs) attached to it.

## Where to Look for CUI in a Small Defense Contractor

Start with email. Controlled drawings, specifications, and contract performance data often arrive as attachments from a prime. Then check file shares, engineering workstations, laptops used for remote access, and any cloud storage set up for convenience.

Map every place CUI enters, is stored, is processed, and leaves. That is your CUI data flow, and it defines your assessment boundary.

A missing marking does not get you off the hook. Under [32 CFR 2002.20](https://www.ecfr.gov/current/title-32/section-2002.20), information that qualifies as CUI must be handled as CUI even if nobody marked it. If something looks like CUI and has no marking, protect it and ask the sender.

## How to Mark CUI

A DoD document that contains CUI needs two things: a banner on every page and a designation indicator block on the first page. The DoD rules come from [DoDI 5200.48](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF), which applies the government-wide rule, 32 CFR Part 2002, to DoD.

### The Banner

Put **CUI** in bold capital letters, centered, at the top and bottom of every page.

Other agencies may use "CONTROLLED" or add a category, such as "CUI//SP-CTI". DoD uses "CUI" alone and puts the category in the designation indicator block. If you receive a document marked "CONTROLLED", treat it as CUI.

### The CUI Designation Indicator Block

The block tells the reader who controls the information, what kind of CUI it is, and who may receive it. It goes on the first page only, in the lower right corner or the footer:

```
Controlled by: [Name of DoD component]
Controlled by: [Name of office]
CUI Category: [Category from the CUI Registry]
Limited Dissemination Control or Distribution Statement: [Control]
POC: [Phone number or email address]
```

You can leave out the first line if the document is on letterhead that names the component.

Here is a made-up example for a controlled drawing:

```
Controlled by: Example DoD Component
Controlled by: Example Program Office
CUI Category: CTI
Distribution Statement: D
POC: 555-555-0100
```

The "Controlled by" lines name the government organization that designated the information, not your company. Copy them from the source document or the contract. If you cannot find them, ask your contracting officer or prime.

Do not add a limited dissemination control, such as NOFORN or FEDCON, on your own. [The Registry](https://www.archives.gov/cui/registry/limited-dissemination) says only the designating agency can apply one or approve its use. CTI carries one of the distribution statements B through F instead.

### Portion Marking

Marking each paragraph is optional in a fully unclassified document. If you mark one portion, mark them all, including titles, bullets, and figures. Use (CUI) for portions that contain CUI and (U) for portions that do not:

```
                         CUI

Subject: (U) Bracket Production Status

(U) The team met on Tuesday to review the schedule.

(CUI) [Paragraph with the controlled dimensions]

                         CUI
```

Do not put a portion mark on the designation indicator block.

### Marking Examples by Type

| Item | How to mark it |
| --- | --- |
| Document or drawing | Banner at the top and bottom of every page, block on the first page |
| Email | Encrypt it. Banner at the top and bottom of the message, block after your signature |
| Email attachment | Mark the file itself. The file name can also show that it contains CUI |
| Slides | Banner on every slide, block on the first slide |
| Spreadsheet | Banner in the header and footer, block where readers will see it |
| USB stick or hard drive | At least "CUI" on the label |
| Package | Mark the contents. Put nothing on the outside that shows CUI is inside |

### Old Markings

"For Official Use Only" (FOUO) and other legacy markings no longer show that information is protected, and an old marking does not make something CUI by itself. Check it against the Registry or ask whoever sent it.

### Labels in Microsoft 365

[Sensitivity labels in Microsoft Purview](https://learn.microsoft.com/en-us/purview/sensitivity-labels) can add headers and footers to documents and email for you. A label does not fill in the designation indicator block correctly by itself, so give your staff a template for that.

## CUI Identification and Marking Checklist

- Read each contract for DFARS 252.204-7012, CDRLs, and any instructions on CUI
- Ask the contracting officer or prime, in writing, which CUI categories apply
- Look up each category in the NARA CUI Registry
- Search email, file shares, workstations, laptops, and cloud storage for CUI, marked or not
- Put "CUI" at the top and bottom of every page of each CUI document
- Put the designation indicator block on the first page
- If you mark portions, mark all of them
- Encrypt and mark email that carries CUI
- Label USB sticks, hard drives, and other media
- Keep CUI markings off the outside of packages
- Ask the sender to correct missing or wrong markings, and protect the information in the meantime
- Update your data flow diagram and SSP when any of this changes

## Documenting Your CUI Boundary for CMMC

Your SSP must describe the boundary of your system that processes, stores, or transmits CUI. The documentation needs to include: a narrative description of what CUI you handle and why, a data flow diagram showing how it enters and moves through your environment, a list of all assets that touch CUI, and the users who have access.

This documentation is not one-time work. Every time your environment changes – a new cloud service, a new employee with access, a new contract with different CUI categories – the boundary documentation needs to be updated.

## Official Sources

- [NARA CUI Registry](https://www.archives.gov/cui): categories, markings, and limited dissemination controls
- [DoDI 5200.48, Controlled Unclassified Information](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF): the DoD rules for marking and handling CUI
- [32 CFR 2002.20](https://www.ecfr.gov/current/title-32/section-2002.20): the government-wide marking rule

*Init Cyber’s CUI Scoping Workshop produces a complete data flow diagram, asset inventory, and boundary narrative ready for SSP insertion. Fixed-fee or hourly.*
