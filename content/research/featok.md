---
title: "FeaTok: Feature-Loss Tokenization for Image Generation"
date: 2027-04-26
publishDate: 2026-10-15
lastmod: 2026-12-26
venue: "ICLR 2027"
topics: ["Generative models"]
authors: "Z. Xiaofeng, S. Lavoie, **N. Beltran-Velez**, J. Yuan, et al."
fullauthors: "Zhang Xiaofeng, Samuel Lavoie, **Nicolas Beltran-Velez**, Jianhao Yuan, Felix Friedrich, Jakob Verbeek, Aaron Courville, Michal Drozdzal, Adriana Romero-Soriano"
figure: featok
paper: https://arxiv.org/abs/2610.22060
xpost: https://x.com/shumpeiMaxwell/status/2111253371474866657
---

An image tokenizer compresses pictures into sequences of discrete symbols. A tokenizer that preserves fine pixel details may produce sequences that are hard for a generator to learn.

FeaTok trains the tokenizer to reconstruct features from a pretrained vision model. We compare several feature spaces and study how the choice of training target affects the quality of the generated images.
