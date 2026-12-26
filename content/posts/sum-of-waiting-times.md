---
title: "When do exponential waiting times add up to infinity?"
date: 2025-04-15
url: /self-study/markov-chains/exercise_2_3_3/
description: "An application of the strong law of large numbers, and a counterexample with unbounded rates."
---

*Notes on J. R. Norris, Markov Chains, Exercise 2.3.3.*

Let $S_1,S_2,\ldots$ be independent exponential random variables with rates $\lambda_1,\lambda_2,\ldots>0$. If the rates are bounded above, can infinitely many events occur in finite time?

## Start with unit rates

When $\lambda_i=1$ for every $i$, the waiting times are independent and identically distributed with mean one. By the strong law of large numbers,

$$
\frac{1}{n}\sum_{i=1}^n S_i \longrightarrow 1
\quad\text{almost surely}.
$$

The partial sum therefore grows asymptotically like $n$ and diverges almost surely.

## Rescale the waiting times

For a general rate, define $X_i=\lambda_i S_i$. For $s\geq 0$,

$$
\Pr(X_i>s)=\Pr(S_i>s/\lambda_i)=e^{-s}.
$$

The $X_i$ are again independent exponentials with rate one. If $M=\sup_i\lambda_i<\infty$, then

$$
\sum_{i=1}^n S_i
=\sum_{i=1}^n \frac{X_i}{\lambda_i}
\geq \frac{1}{M}\sum_{i=1}^n X_i.
$$

By the unit-rate case, the lower bound tends to infinity almost surely. Infinitely many events therefore take infinite time.

## Is a uniform upper bound necessary?

No. Take $\lambda_{2k}=k$ and $\lambda_{2k-1}=1$ for $k\geq 1$. The rates are unbounded, yet the odd terms alone have a divergent sum almost surely. All the even terms are nonnegative, so the full series diverges as well.
