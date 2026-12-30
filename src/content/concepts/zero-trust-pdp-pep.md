---
title: "Zero Trust: PDP vs PEP"
slug: "zero-trust-pdp-pep"
summary: "Never trust implicitly. Check identity, device health, and permissions on every single request."
topic: "Cybersecurity"
difficulty: "Beginner"
tags: ["security", "zero-trust", "networking"]
publishDate: 2026-12-24
readingTime: "3 min read"
isFeatured: false
isDraft: false
---

## Why The Old Castle Model Broke

Old offices trusted everyone inside the Wi-Fi wall. Once one laptop got hacked, the attacker walked everywhere freely.

Cloud apps and remote work erased that wall.

## Brain And Guard

Zero Trust splits access control into two clear roles:

- **PDP (Policy Decision Point):** The brain. It checks who you are, which device you use, and what rule applies. It answers *Allow* or *Deny*.
- **PEP (Policy Enforcement Point):** The guard at the door. It sits right in front of the API or database and obeys the PDP immediately.

Read the full breakdown in my [Zero Trust NIST SP 800-207 paper guide](/papers/zero-trust-architecture-nist).
