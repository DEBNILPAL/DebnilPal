---
title: "FlashAttention & GPU Memory"
slug: "flash-attention"
summary: "Why moving data inside a GPU is slower than doing math—and how tiling makes attention fast."
topic: "AI / ML"
difficulty: "Intermediate"
tags: ["gpu", "transformers", "performance"]
publishDate: 2026-12-28
readingTime: "4 min read"
isFeatured: true
isDraft: false
---

## The Simple Idea

GPUs do math very fast. Moving numbers between memory chips is the slow part.

Your GPU has two main memories:

- **HBM (slow, big):** Holds your model weights and long context.
- **SRAM (tiny, super fast):** Sits right next to the math cores.

## Why Normal Attention Wastes Time

Normal attention builds one giant table of size `N × N`. If your prompt doubles in length, that table gets **4× bigger**. The GPU keeps walking back and forth to slow HBM just to read and write it.

## What FlashAttention Changes

FlashAttention cuts your data into small tiles. Each tile fits right inside fast SRAM. It finishes the softmax math using a running max and running sum. Then it writes only the final answer back out.

- Same exact math. Zero accuracy lost.
- Way less VRAM used.
- Much faster long-context training and chat.

Want the full walkthrough? Open my interactive [FlashAttention (2022) paper guide](/papers/flash-attention-dao-2022).
