---
title: "Hypothesis Testing the Circuit Hypothesis in LLMs"
year: 2024
weight: 6
topics: ["Language models"]
venue: "NeurIPS 2024"
authors: "C. Shi⁎, **N. Beltran-Velez**⁎, A. Nazaret⁎, C. Zheng⁎, et al."
fullauthors: "Claudia Shi⁎, **Nicolas Beltran-Velez**⁎, Achille Nazaret⁎, Carolina Zheng⁎, Adrià Garriga-Alonso, Andrew Jesson, Maggie Makar, David M. Blei"
figure: circuits
paper: https://proceedings.neurips.cc/paper_files/paper/2024/hash/abccb8a90b30d45b948360ba41f5a20f-Abstract.html
code: https://github.com/blei-lab/circuitry
selected: false
description: How much of a language model’s behavior can a small subnetwork explain?
---

## How much of a language model’s behavior can a small subnetwork explain?

Researchers often identify a set of attention heads and other components that appear to implement a particular behavior. How can we test that claim?

We develop statistical tests for three questions. Does the circuit reproduce the behavior of the full model? How concentrated is the behavior in that circuit? Could we remove parts of the circuit and still get the same result? We apply the tests to six circuits from the literature.
