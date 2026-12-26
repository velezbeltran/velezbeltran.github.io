---
title: "Which exponential clock rings first?"
date: 2025-04-14
url: /self-study/markov-chains/exercise_2_3_1/
aliases: [/self-study/markov-chains/chapter2/]
description: "Two independent clocks race. Does knowing when the first one rings tell us which one won?"
---

*Notes on J. R. Norris, Markov Chains, Exercise 2.3.1.*

Imagine starting two clocks at the same instant. Their waiting times are independent, with $S\sim\mathrm{Exp}(\alpha)$ and $T\sim\mathrm{Exp}(\beta)$ for rates $\alpha,\beta>0$. Write $Y=\min\{S,T\}$ for the first ring.

Try doubling both rates. The first ring comes sooner on average, but the probability that $S$ wins stays the same.

{{< demo "clocks" >}}

## When does the first clock ring?

For $y\geq 0$, the only way to wait longer than $y$ is for both clocks to wait longer. By independence,

$$
\begin{aligned}
\Pr(Y>y)&=\Pr(S>y)\Pr(T>y)\\
&=e^{-\alpha y}e^{-\beta y}\\
&=e^{-(\alpha+\beta)y}.
\end{aligned}
$$

Thus $Y\sim\mathrm{Exp}(\alpha+\beta)$.

## Which clock wins?

Condition on the value of $S$. If it rings at time $s$, the probability that $T$ has yet to ring is $e^{-\beta s}$. Integrating over $s$ gives

$$
\begin{aligned}
\Pr(S\le T)&=\int_0^\infty e^{-\beta s}\alpha e^{-\alpha s}\,ds\\
&=\frac{\alpha}{\alpha+\beta}.
\end{aligned}
$$

## Are the winner and the waiting time independent?

To require that neither clock ring before time $t\geq 0$, just change the lower limit of the integral.

$$
\begin{aligned}
\Pr(S\le T,Y\ge t)
&=\int_t^\infty \alpha e^{-(\alpha+\beta)s}\,ds\\
&=\frac{\alpha}{\alpha+\beta}e^{-(\alpha+\beta)t}\\
&=\Pr(S\le T)\Pr(Y\ge t).
\end{aligned}
$$

Since this holds for every $t\geq 0$, the winner is independent of the first ring time. Intuitively, if both clocks are still running at time $t$, memorylessness means the race starts afresh.
