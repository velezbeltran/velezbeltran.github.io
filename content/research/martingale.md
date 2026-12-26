---
title: "Can Generative AI Solve Your In-Context Learning Problem? A Martingale Perspective"
year: 2025
weight: 7
venue: "ICLR 2025"
topics: ["Language models"]
authors: "A. Jesson, **N. Beltran-Velez**, D. Blei"
fullauthors: "Andrew Jesson, **Nicolas Beltran-Velez**, David Blei"
figure: martingale
paper: https://proceedings.iclr.cc/paper_files/paper/2025/hash/d90268f01ef06a55630b0588227adf4f-Abstract-Conference.html
selected: false
description: "How can we check whether a model is suited to a particular prediction task?"
---

## How can we check whether a model is suited to a particular prediction task?

Suppose we can ask a model for predictions given examples, but cannot inspect its internal assumptions. Can we still check whether those assumptions are compatible with the task?

We establish conditions under which sequentially sampling predictions gives us the draws we need for a Bayesian model check. This leads to a generative predictive $p$-value that can be computed from the model’s queries and responses.
