---
title: "The Reward Was in Your Data All Along: Correcting Flow Matching with Discriminator-Guided RL"
year: 2026
weight: 1
venue: "NeurIPS 2026"
topics: ["Generative models", "Reinforcement learning"]
authors: "**N. Beltran-Velez**, F. Friedrich, Z. Xiaofeng, R. Askari-Hemmat, et al."
fullauthors: "**Nicolas Beltran-Velez**, Felix Friedrich, Zhang Xiaofeng, Reyhane Askari-Hemmat, Xiaochuang Han, Adriana Romero-Soriano, Michal Drozdzal"
figure: reward
paper: https://arxiv.org/abs/2606.19162
selected: true
description: "Can the training data itself tell an image generator what to improve?"
---

## Can the training data itself tell an image generator what to improve?

Even after training on real images, a generator can produce distorted shapes or unrealistic textures. Can we correct those mistakes without asking people to rank additional samples?

We train a discriminator to distinguish generated images from real ones in the feature space of a pretrained model. Its predictions provide a reward for reinforcement learning, letting us fine-tune a flow model using the same data that trained it.
