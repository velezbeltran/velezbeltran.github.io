---
title: "Treeffuser: Probabilistic Predictions via Conditional Diffusions with Gradient-Boosted Trees"
year: 2024
weight: 3
topics: ["Generative models"]
venue: "NeurIPS 2024"
authors: "**N. Beltran-Velez**⁎, A. Grande⁎, A. Nazaret⁎, A. Kucukelbir, D. Blei"
fullauthors: "**Nicolas Beltran-Velez**⁎, Alessandro Antonio Grande⁎, Achille Nazaret⁎, Alp Kucukelbir, David Blei"
figure: treeffuser
paper: https://proceedings.neurips.cc/paper_files/paper/2024/hash/d64a008c2fa8392afaa7d7036a017042-Abstract-Conference.html
code: https://github.com/blei-lab/treeffuser
selected: true
description: How can we predict a full distribution from tabular data?
---

## How can we predict a full distribution from tabular data?

A point prediction can hide several plausible outcomes. For example, two customers with the same expected spending might have very different chances of making a large purchase.

Treeffuser models the conditional distribution of an outcome given a row of features. We use gradient-boosted trees to learn how to remove noise at different stages of a diffusion process. Starting from random noise, we can then draw samples from the predictive distribution for a new row.
