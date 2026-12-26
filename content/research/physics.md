---
title: "Inference-time Physics Alignment of Video Generative Models with Latent World Models"
year: 2026
weight: 4
venue: "CVPR 2026 · Highlight"
topics: ["World models", "Generative models"]
authors: "J. Yuan, X. Zhang⁎, F. Friedrich⁎, **N. Beltran-Velez**⁎, et al."
fullauthors: "Jianhao Yuan, Xiaofeng Zhang⁎, Felix Friedrich⁎, **Nicolas Beltran-Velez**⁎, Melissa Hall, Reyhane Askari-Hemmat, Xiaochuang Han, Nicolas Ballas, Michal Drozdzal, Adriana Romero-Soriano"
figure: physics
paper: https://arxiv.org/abs/2601.10553
code: https://github.com/facebookresearch/WMReward
selected: false
description: "Can a world model help a video generator obey the laws of physics?"
---

## Can a world model help a video generator obey the laws of physics?

A generated video can look convincing frame by frame while showing a ball moving along an impossible trajectory. We investigate how much of that error comes from the way the video is sampled.

WMReward uses a latent world model to score possible continuations. During generation, those scores guide the search across denoising trajectories toward more plausible motion.
