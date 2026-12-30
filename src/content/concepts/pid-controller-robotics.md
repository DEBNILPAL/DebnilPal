---
title: "PID Controllers In Robotics"
slug: "pid-controller-robotics"
summary: "The three simple terms that keep drones level, rovers smooth, and motors accurate."
topic: "Robotics"
difficulty: "Beginner"
tags: ["robotics", "arduino", "control"]
publishDate: 2026-12-25
readingTime: "4 min read"
isFeatured: true
isDraft: false
---

## The Goal

Say you want a motor to spin at 100 RPM. Wind or friction slows it down to 85 RPM. The **error** is `100 - 85 = 15`.

A PID controller turns that error into a smooth power adjustment.

## Three Simple Jobs

- **P (Proportional):** Push harder when you are far from the target. Think of pressing the gas pedal more on a big hill.
- **I (Integral):** Fixes tiny leftover drift that builds up over time.
- **D (Derivative):** Acts like a gentle brake when you approach the target fast, so you stop wobbling.

## Quick Tuning Order

1. Set `I` and `D` to zero. Raise `P` until the robot reacts nicely.
2. Add a small `D` to calm down shaking and overshoot.
3. Add a tiny `I` only if it stops slightly short of the target.
