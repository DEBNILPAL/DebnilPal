---
title: "Embeddings & Vector Search"
slug: "embeddings-and-vector-search"
summary: "How computers turn words, images, and code into numbers so they can search by meaning."
topic: "AI / ML"
difficulty: "Beginner"
tags: ["rag", "embeddings", "search"]
publishDate: 2026-12-27
readingTime: "3 min read"
isFeatured: true
isDraft: false
---

## What Is An Embedding?

An embedding is just a list of numbers that represents meaning. Think of it like GPS coordinates for ideas.

Words with similar meaning land close together. Words with different meaning land far apart.

## Why Keyword Search Misses Things

Keyword search checks exact spelling. Search `"car repair"` and it misses a doc that says `"fix an automobile"`.

Vector search compares the distance between coordinates instead. It knows both phrases mean almost the same thing.

## Common Distance Checks

- **Cosine Similarity:** Measures the angle between two vectors. Great for text.
- **Dot Product:** Fast when vectors are already normalized.
- **Euclidean (L2) Distance:** Straight-line gap between two points.

Pair this concept with my [RAG (2020) paper guide](/papers/rag-knowledge-intensive-nlp) to see how embeddings power modern AI assistants.
