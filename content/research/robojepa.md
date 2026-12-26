---
title: "RoboJEPA: Scaling Robotic Latent World Models"
year: 2026
weight: 2
venue: "arXiv 2026"
topics: ["World models"]
authors: "A. Zholus, **N. Beltran-Velez**, J. Yuan, S. Chandar, et al."
fullauthors: "Artem Zholus, **Nicolas Beltran-Velez**, Jianhao Yuan, Sarath Chandar, Tushar Nagarajan, Daniel Severo, Koustuv Sinha, Michal Drozdzal, Adriana Romero Soriano, Jeannette Bohg, Nicolas Ballas, Mahmoud Assran"
figure: robojepa
paper: https://arxiv.org/abs/2610.10515
code: https://github.com/facebookresearch/robo_jepa
selected: true
description: "Can we predict how well a robot will plan before testing it on hardware?"
---

## Can we predict how well a robot will plan before testing it on hardware?

A robot can evaluate candidate actions by imagining what would happen next. RoboJEPA predicts the outcome of an action sequence in a learned representation of the scene.

We trained models on data from 12 types of robots and measured how prediction errors change with training compute. The error accumulated over an imagined trajectory tracks how well the robot plans toward a goal image.
