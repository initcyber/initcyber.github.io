---
title: "What GCC High Doesn’t Cover"
description: "GCC High is a platform, not a compliance program. See which CMMC Level 2 requirements it can't meet, from written policies to training and physical security."
date: 2026-04-08
last_modified_at: 2026-12-26
image: "images/posts/04-08-2026/what-gcc-high-doesnt-cover.png"
categories: ["Technical Implementation"]
excerpt: "There’s a version of this conversation that happens constantly in the DIB. A contractor buys GCC High, gets their tenant stood up, turns on some security features, and concludes they’re CMMC..."
---

There’s a version of this conversation that happens constantly in the DIB. A contractor buys GCC High, gets their tenant stood up, turns on some security features, and concludes they’re CMMC compliant. They are not.

GCC High is a platform. It gives you the technical environment to implement CMMC Level 2 controls. It does not implement them for you, and there are entire categories of requirements it cannot satisfy regardless of how you configure it.

Here’s what falls outside the platform entirely.

**Written Policies**

CMMC Level 2 requires documented policies covering access control, incident response, configuration management, media protection, personnel security, physical protection, risk assessment, security assessment, system and communications protection, and system and information integrity. That’s not an exhaustive list.

These policies have to exist in writing, be formally approved, and be communicated to your workforce. Microsoft can’t write them for you. GCC High can’t generate them. An assessor will ask for them, and “we follow Microsoft’s defaults” is not an acceptable answer.

**A Working Incident Response Plan**

You need an incident response plan that your team can actually execute, not a template downloaded from the internet with your logo on it. It needs to define roles, contact procedures, escalation paths, and how you preserve evidence. You also need to be able to demonstrate that people know it exists and what their role is if something goes wrong.

**Security Awareness Training**

AT.L2-3.2.1 and AT.L2-3.2.2 require that all personnel receive security awareness training and that individuals with significant security responsibilities receive role-based training. GCC High has nothing to do with this. You need a training program, records of completion, and evidence that the content is relevant to the threats your organization actually faces.

**Physical Security Controls**

If your people work in an office, you have physical security requirements. PE.L2-3.10.1 through 3.10.6 cover things like physical access controls, visitor management, monitoring physical access, and protecting CUI from unauthorized physical access.

GCC High is a cloud platform. It has no opinion on whether someone can walk into your server room or sit down at an unlocked workstation.

Windows 365 can shrink this work, but it doesn’t remove it. You can inherit Microsoft’s physical protections for its data centers. You are still responsible for your own offices, for home offices and other alternate work sites (PE.L2-3.10.6), and for any CUI on paper or on local devices. A laptop that connects to a virtual desktop is out of scope [only if it is configured](https://www.ecfr.gov/current/title-32/section-170.19) so that no CUI is processed, stored, or transmitted on it beyond the keyboard, video, and mouse traffic.

**Risk Assessments**

You need a documented risk assessment process and evidence that you’ve actually run it. That means identifying threats, evaluating likelihood and impact, and making documented decisions about how you’re going to address identified risks. This is a management process, not a technical configuration.

**Change Control for New Software and Services**

Before you add software or a service, you have to analyze the security impact (CM.L2-3.4.4), then review, approve, and log the change (CM.L2-3.4.3). GCC High won’t do that for you. And if a cloud provider will handle CUI, [DFARS 252.204-7012](https://www.acquisition.gov/dfars/252.204-7012-safeguarding-covered-defense-information-and-cyber-incident-reporting.) requires it to meet security requirements equivalent to the FedRAMP Moderate baseline.

**The Honest Version of This**

GCC High, properly configured, can satisfy a significant portion of your technical Level 2 controls. Done right, it handles a lot of the heavy lifting across AC, IA, SC, and SI domains. But it covers only part of what an assessor will evaluate, and only if the configuration work was done ***correctly***.

The rest is policy, process, training, and evidence. That work happens outside the platform and takes longer than most contractors expect.

If you’ve already got GCC High stood up and want to know what’s left to close before an assessment, that’s a conversation worth having before you’re on the clock. Reach out at [info@initcyber.com](mailto:info@initcyber.com) or book a call [Here](https://cal.com/initcyber/cmmc-consultation).

**Official Sources**

- [NIST SP 800-171 Rev. 2](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final): the text of every requirement cited here
- [32 CFR 170.19](https://www.ecfr.gov/current/title-32/section-170.19): what is in scope, including cloud providers and virtual desktops
