---
title: "Estimating the Hallucination Rate of Generative AI"
year: 2024
weight: 5
topics: ["Language models"]
venue: "NeurIPS 2024"
authors: "A. Jesson⁎, **N. Beltran-Velez**⁎, Q. Chu, S. Karlekar, et al."
fullauthors: "Andrew Jesson⁎, **Nicolas Beltran-Velez**⁎, Quentin Chu, Sweta Karlekar, Jannik Kossen, Yarin Gal, John P. Cunningham, David Blei"
figure: hallucinations
paper: https://proceedings.neurips.cc/paper_files/paper/2024/hash/3791f5fc0e8e43730466afd2bcdb7493-Abstract-Conference.html
code: https://github.com/blei-lab/phr
selected: false
description: How likely is a generative model to hallucinate on a particular prompt?
---

## How likely is a generative model to hallucinate on a particular prompt?

In an in-context learning task, a model sees a collection of examples and a new question. We study how often it generates a response that is unlikely under the mechanism that produced the examples.

Our estimator uses questions and responses sampled from the model, together with response log probabilities. We evaluate it on synthetic regression and natural language tasks.
