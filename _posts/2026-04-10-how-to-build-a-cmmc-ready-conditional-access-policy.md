---
title: "How to Build a CMMC-Ready Conditional Access Policy"
description: "Build a CMMC-ready Conditional Access configuration in GCC High: require MFA for every user, block legacy authentication, and allow only compliant devices."
date: 2026-04-10
last_modified_at: 2026-12-26
image: "images/posts/04-10-2026/how-to-build-a-cmmc-ready-conditional-access-policy.png"
categories: ["Technical Implementation"]
excerpt: "Conditional Access is where most DIY GCC High deployments fall apart. Contractors stand up the tenant, turn on MFA for a few admin accounts, and call it done. Then an assessor walks in and starts..."
---

Conditional Access is where most DIY GCC High deployments fall apart. Contractors stand up the tenant, turn on MFA for a few admin accounts, and call it done. Then an assessor walks in and starts asking about legacy authentication, device compliance, and sign-in risk policies, and the answers aren’t there.

Here’s what a CMMC-ready Conditional Access configuration actually looks like.

**Understand What You’re Building**

Conditional Access is Microsoft Entra ID’s policy engine. It evaluates signals at login time and then decides whether to allow access, block access, or require additional verification. The signals it can evaluate include user identity, group membership, device compliance state, location, application being accessed, and sign-in risk level.

For CMMC Level 2, your CA policies need to address three things: enforcing MFA universally, blocking legacy authentication, and restricting access to compliant managed devices. Everything else builds on top of that foundation.

**Policy 1: Require MFA for All Users**

This is the baseline. Every user in your GCC High enclave, not just admins, authenticates with MFA on every login. The only exclusions are documented break-glass accounts, covered in Policy 4. No exceptions for convenience, and none for executives who find it annoying.

Scope this policy to all users except documented break-glass accounts, and to all cloud applications. Use phishing-resistant MFA methods where possible. CMMC does not name a specific product or method. We recommend Microsoft Authenticator with number matching as a minimum, and FIDO2 security keys for high-privilege accounts.

This covers the cloud sign-in part of IA.L2-3.5.3, not all of it. The requirement also calls for MFA on local access to privileged accounts, such as an administrator signing in directly at a server or workstation. Conditional Access does not cover that sign-in, so you need a separate control for it.

**Policy 2: Block Legacy Authentication**

Legacy authentication protocols like SMTP AUTH, IMAP, POP3, and older Office clients don’t support modern MFA. If legacy authentication is enabled in your tenant, an attacker with a valid password can bypass your MFA policies entirely.

Create a CA policy that blocks all legacy authentication for all users except documented break-glass accounts. Yes, this will break things. Old email clients, shared mailbox configurations, and certain line-of-business applications often rely on legacy auth. Find those dependencies before you turn the policy on, and fix them. Running legacy auth in a CMMC environment is not an option.

**Policy 3: Require Compliant Devices**

Access to your CUI environment should only be possible from devices that are enrolled in Intune and meet your compliance policy requirements. That means endpoints you manage, that have your security baseline applied, and that you can verify are in a known-good state at login time.

Create a CA policy requiring a compliant device for access to all cloud applications. This works in conjunction with your Intune compliance policies, which should enforce things like disk encryption, OS patch level, antivirus status, and screen lock requirements.

This satisfies several requirements across the CM and SC domains and gives you a strong foundation for your endpoint evidence package.

**Policy 4: Admin-Specific Controls**

Your privileged accounts need their own CA policies with tighter controls. Consider requiring phishing-resistant MFA specifically for admin roles, restricting admin access to specific trusted locations or compliant privileged access workstations, and enforcing sign-in frequency limits so admin sessions don’t persist indefinitely.

Break-glass accounts need to be excluded from CA policies that block or restrict sign-in, so you can recover access if something goes wrong. That does not mean leaving them without MFA. Microsoft [recommends passkeys (FIDO2)](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) for these accounts, or certificates if you already have a PKI, and says both meet its mandatory MFA requirement. Store the credentials securely, document the accounts, and set an alert for every use.

**Test Before You Enforce**

Conditional Access has a report-only mode that lets you see what a policy would have done without actually enforcing it. Use it. Run your policies in report-only for at least a week before switching to enforcement. Look at the sign-in logs, identify what would have been blocked, and resolve those issues before users start getting locked out.

The goal is enforcement mode. Report-only is a testing tool, not a compliance posture.

**What Assessors Want to See**

When a C3PAO assessor looks at your Conditional Access configuration, they want to see policies that are actually enforced, not just created. They’ll look at your sign-in logs to verify MFA is happening consistently. They’ll check whether legacy authentication is actually blocked or just theoretically blocked. They’ll ask how you know your device compliance policies are working.

Have your policy documentation ready, know what each policy does and why, and be able to walk an assessor through your sign-in logs without hesitation.

If you want a second set of eyes on your CA configuration before an assessment, reach out at [info@initcyber.com](mailto:info@initcyber.com).

**Official Sources**

- [NIST SP 800-171 Rev. 2](https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final): the text of requirement 3.5.3 on multi-factor authentication
- [Block legacy authentication with Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication): Microsoft's setup steps
- [Manage emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access): Microsoft's guidance on break-glass accounts
