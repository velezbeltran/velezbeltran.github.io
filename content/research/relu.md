---
title: "ReLU to the Rescue: Improve Your On-Policy Actor-Critic with Positive Advantages"
year: 2023
weight: 9
venue: "arXiv 2023"
topics: ["Reinforcement learning"]
authors: "A. Jesson, C. Lu, G. Gupta, **N. Beltran-Velez**, et al."
fullauthors: "Andrew Jesson, Chris Lu, Gunshi Gupta, **Nicolas Beltran-Velez**, Angelos Filos, Jakob Nicolaus Foerster, Yarin Gal"
figure: relu
paper: https://arxiv.org/abs/2306.01460
code: https://github.com/anndvision/vsop
selected: false
description: "What happens if an agent learns only from positive advantages?"
---

## What happens if an agent learns only from positive advantages?

In an actor-critic algorithm, the advantage estimates how much better an action was than the policy’s expected performance in that state. Applying a ReLU sets negative estimates to zero.

We study this update alongside spectral normalization and dropout. Dropout lets the agent sample different policies and use its uncertainty to guide exploration. We evaluate the combination on continuous control and generalization tasks.
