---
title: "FeaTok: Feature-Loss Tokenization for Image Generation"
year: 2026
weight: 3
venue: "arXiv 2026"
topics: ["Generative models"]
authors: "Z. Xiaofeng, S. Lavoie, **N. Beltran-Velez**, J. Yuan, et al."
fullauthors: "Zhang Xiaofeng, Samuel Lavoie, **Nicolas Beltran-Velez**, Jianhao Yuan, Felix Friedrich, Jakob Verbeek, Aaron Courville, Michal Drozdzal, Adriana Romero-Soriano"
figure: featok
paper: https://arxiv.org/abs/2610.22060
selected: false
description: "What makes a good visual vocabulary for an image generator?"
---

## What makes a good visual vocabulary for an image generator?

An image tokenizer compresses pictures into sequences of discrete symbols. A tokenizer that preserves fine pixel details may produce sequences that are hard for a generator to learn.

FeaTok trains the tokenizer to reconstruct features from a pretrained vision model. We compare several feature spaces and study how the choice of training target affects the quality of the generated images.
