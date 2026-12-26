---
title: "Model Directions, Not Words: Mechanistic Topic Models Using Sparse Autoencoders"
date: 2026-08-01  # TACL lists the publication month only.
topics: ["Language models"]
venue: "TACL 2026"
authors: "C. Zheng⁎, **N. Beltran-Velez**⁎, S. Karlekar⁎, C. Shi, et al."
fullauthors: "Carolina Zheng⁎, **Nicolas Beltran-Velez**⁎, Sweta Karlekar⁎, Claudia Shi, Achille Nazaret, Asif Mallik, Amir Feder, David M. Blei"
figure: topics
paper: https://aclanthology.org/2026.tacl-1.99/
code: https://github.com/blei-lab/mechanistic-topic-models
description: Can features inside a language model reveal the themes of a document?
---

## Can features inside a language model reveal the themes of a document?

A topic model might group documents about elections because they share words like *vote* and *candidate*. A theme such as uncertainty can be harder to capture because writers express it in many different ways.

We build topics from features that a sparse autoencoder extracts from a language model. These features let us describe topics in terms of concepts and use the corresponding directions to steer what the model generates.
