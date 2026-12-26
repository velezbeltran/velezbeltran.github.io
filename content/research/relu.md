---
title: "ReLU to the Rescue: Improve Your On-Policy Actor-Critic with Positive Advantages"
date: 2024-07-21
venue: "ICML 2024"
topics: ["Reinforcement learning"]
authors: "A. Jesson, C. Lu, G. Gupta, **N. Beltran-Velez**, et al."
fullauthors: "Andrew Jesson, Chris Lu, Gunshi Gupta, **Nicolas Beltran-Velez**, Angelos Filos, Jakob Nicolaus Foerster, Yarin Gal"
figure: relu
paper: https://proceedings.mlr.press/v235/jesson24a.html
xpost: https://x.com/anndvision/status/1665648549483143169
code: https://github.com/anndvision/vsop
---

In an actor-critic algorithm, the advantage estimates how much better an action was than the policy’s expected performance in that state. Applying a ReLU sets negative estimates to zero.

We study this update alongside spectral normalization and dropout. Dropout lets the agent sample different policies and use its uncertainty to guide exploration. We evaluate the combination on continuous control and generalization tasks.
