---
title: "Quantization (FP16, INT8, INT4)"
slug: "quantization-int8-int4"
summary: "Shrink huge AI models to run on laptops and edge devices with minimal quality drop."
topic: "Deep Learning"
difficulty: "Intermediate"
tags: ["optimization", "edge-ai", "llm"]
publishDate: 2026-12-26
readingTime: "4 min read"
isFeatured: false
isDraft: false
---

## Think Of Rounding Numbers

Normally, neural nets store weights as very detailed decimals (`FP32` or `FP16`). That eats huge amounts of memory.

Quantization rounds those weights down into smaller integer buckets like `INT8` (256 levels) or `INT4` (16 levels).

## Why It Helps So Much

- **FP32:** 4 bytes per number.
- **FP16:** 2 bytes per number (half the memory).
- **INT8:** 1 byte per number (4× smaller).
- **INT4:** 0.5 bytes per number (8× smaller).

A giant model that needed an expensive server GPU can suddenly fit right on your laptop or Raspberry Pi.

## What To Watch Out For

Always test your quantized model on a real eval set. Tiny math rounding can occasionally hurt subtle coding or reasoning answers.
