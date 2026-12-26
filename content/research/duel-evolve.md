---
title: "Duel-Evolve: Reward-Free Test-Time Scaling via LLM Self-Preferences"
year: 2026
weight: 5
venue: "ICLR 2026 · RSI Workshop"
topics: ["Language models", "Reinforcement learning"]
authors: "S. Karlekar⁎, C. Zheng⁎, M. Saebo⁎, **N. Beltran-Velez**, et al."
fullauthors: "Sweta Karlekar⁎, Carolina Zheng⁎, Magnus Saebo⁎, **Nicolas Beltran-Velez**, Shuyang Yu, John Bowlan, Michal Kucer, David Blei"
figure: duel-evolve
paper: https://arxiv.org/abs/2602.21585
selected: false
description: "Can a language model improve its answers by comparing pairs of candidates?"
---

## Can a language model improve its answers by comparing pairs of candidates?

It can be easier to choose the better of two answers than to give each one a meaningful numerical score. Duel-Evolve uses this distinction to guide search at test time.

The same language model proposes candidates and compares them in pairs. Its preferences guide which candidates survive and how they evolve over successive rounds.
