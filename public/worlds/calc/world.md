=== The Exam/How the Exam Works
Checked against the College Board's pages for the **May 2027** exams (Monday, May 10). AB and BC are on the same day with the *same* times and numbers of questions. They changed this year, so older books are out of date.

| Part | Questions | Time | Calculator | Worth |
|---|---|---|---|---|
| Multiple choice A | 29 | 62 min | No | together |
| Multiple choice $B$ | 13 | 38 min | **Yes** | **50%** |
| Free response A | 2 | 30 min | **Yes** | together |
| Free response $B$ | 4 | 60 min | No | **50%** |

It's a *hybrid* exam: you answer multiple choice and read the questions in the Bluebook app, and **handwrite** the free response in a booklet.

## The free-response questions you can expect

| Usually about | Practice in |
|---|---|
| A rate in and out, in context | Unit 6 |
| Area and volume | Unit 6 |
| A table: estimate a derivative, a Riemann sum, IVT or MVT | Units 1, 2, 4, 5 |
| A graph of $f$, with $g = \int f$ | Units 4 and 5 |
| A particle moving | Units 4 and 5 |
| Differential equation, or implicit differentiation | Units 3 and 7 |
| **BC:** a particle in the plane, or a polar curve | Unit 9 |
| **BC:** a series, very often the last question | Unit 8 |

Each is worth 9 points, and you earn them **one at a time**. A blank earns nothing, while a correct setup alone may earn 2 or 3.

## Four things the calculator may do without explanation

Graph, solve an equation, find a derivative at a point, evaluate a definite integral. Anything else needs work shown.

## Before the exam

- [ ] Calculator in **radians**
- [ ] Fresh batteries or a full charge, and a spare if you can
- [ ] Bluebook installed and tried at least once
- [ ] Rules in Unit 2 written from memory without a miss
=== The Exam/How to Answer the Free Response
Each question is worth **9 points**, handed out one at a time by people reading your booklet. They *want* to give them to you. Your job is to make each point easy to see.

## Five habits for every question

1. **Write the setup before the answer.** $\int_0^4 E(t)\,dt$ earns a point even if you press the wrong button afterward.
2. **Say what you used.** $E(2) = 10 > L(2) = 4$, not just "yes".
3. **Finish with a sentence** when the question is about something real: number, unit, time.
4. **Three decimals**, or leave it exact. Never round in the middle.
5. **Move on after 15 minutes.** The easy points are in part (a) of the *next* question.

## One question, scored

> Water enters a tank at $E(t) = 6 + 2t$ gallons per hour and leaves at $L(t) = t^2$, for $0 \le t \le 4$. At $t = 0$ there are 10 gallons.
> (a) How much water enters from $t = 0$ to $t = 4$? (b) Is the amount rising or falling at $t = 2$? Give a reason. (c) When is the amount greatest? Justify.

> [!question] Try it first
> Give yourself 12 minutes. Then score yourself, strictly.

> [!answer]- The answer, with its points
> **(a)** $\int_0^4 (6 + 2t)\,dt$ **[1]** $= 40$ gallons **[1]**
> **(b)** $E(2) = 10$ and $L(2) = 4$ **[1]**. Since $E(2) > L(2)$, the amount is **rising** **[1]**
> **(c)** $E(t) = L(t)$ **[1]** at $t = 1 + \sqrt{7} = 3.646$ **[1]**. The amount is $A(t) = 10 + \int_0^t (E - L)\,dx$ **[1]**. Check the ends too: $A(0) = 10$, $A(3.646) = 29.014$, $A(4) = 28.667$ **[1]**. Greatest at **$t = 3.646$ hours** **[1]**

> [!mistake] The same question, 3 points out of 9
> "(a) 40 (b) Rising, because water is coming in. (c) $t = 3.646$ because the derivative changes sign."

> [!answer]- Where did the points go?
> (a) No integral shown, no unit. (b) Water is *also* going out. Compare the two. (c) A sign change shows a *relative* maximum. For the greatest of all, you must **check the endpoints**.

## Sentences that earn the "reason" point

| They ask | Write |
|---|---|
| Why is $f$ increasing? | "because $f'(x) > 0$ on (2, 5)" |
| Why a relative max? | "because $f'$ changes from positive to negative at $x = 3$" |
| Why an absolute max? | a table with both ends and every critical point |
| Why must such a $c$ exist? | "$f$ is continuous on [1, 4], and 5 is between $f(1)$ and $f(4)$, so by the IVT..." |
| Why is the estimate too big? | "because $f'' < 0$, the curve lies below its tangent" |
| Is it speeding up? | "yes, $v(2)$ and $a(2)$ are both negative" |

> [!why] Why is "it" worth nothing?
> "It's increasing because it's positive" could be about $f$, $f'$ or $f''$. The grader isn't allowed to guess in your favor. **Name the function every time.**

## Multiple choice

- About two minutes each. No penalty for guessing, so leave nothing blank.
- Look at the four answers *first*. If they differ by a sign or a factor of 2, that's where the trap is.
- Stuck? Put in an easy number, or draw a quick graph.
=== The Exam/What Loses Points
From the College Board's own report on the 2025 exam, by the person in charge of grading.

## Not answering the question asked

- "Average **value**" isn't "average rate of change"
- "Find the coordinate" and "is it a max?" both need a clear final sentence
- They gave the function's *derivative*; you used it as the function

## Weak reasons

| Loses | Earns |
|---|---|
| "It's increasing" | "**$f' > 0$** on $(2,\, 5)$, so $f$ is increasing" |
| "A max because $A'$ changes sign" (for an *absolute* max) | A table with both ends and every critical point |
| "By the IVT, yes" | "$R$ is continuous, and $150 < 155 < 162$, so by the IVT..." |
| "Speeding up because a $> 0$" | "Speeding up because $v(2) > 0$ **and** $a(2) > 0$" |

## Notation

- Missing **$dx$**, or missing limits
- Renaming a function without saying so. If they call it $x_{\text{H}}(t)$, so should you.
- Dropping parentheses: $2t - 4 \cdot e^{\dots}$ isn't $(2t - 4) \cdot e^{\dots}$
- "$=$" between things that aren't equal. Use $\approx$ for estimates.
- Fewer than three correct decimals

## Time

- **Don't simplify.** $2(3) + 4(5)$ is a full-credit answer. Every year people do the calculus right, then lose the point to arithmetic.
- Part (c) usually doesn't need (b)'s answer. If you're stuck, go on. If it does, make up a sensible answer to (b) and use it.
- Cross out neatly, don't erase. Crossed-out work isn't graded, so don't cross it out unless you've replaced it.
=== The Exam/Formulas on One Page
> [!mistake] There's no formula sheet in AP Calculus
> Unlike physics or chemistry, the exam gives you **nothing**. Everything on this page has to be in your head. Start in January, five a day.

Cover the right side and say it aloud. These also work as flashcards.

- **Definition of the derivative:** $\lim_{h\to0} \frac{f(x + h) - f(x)}{h}$
- **Product rule:** $f'g$ + fg′
- **Quotient rule:** ($f'g$ − fg′)/$g^{2}$
- **Chain rule:** $f'(g(x)) \cdot g'(x)$
- **Derivative of an inverse at $b$:** $\frac{1}{f'}(f^{-1}(b))$
- **Tangent line at a:** $y - f(a) = f'(a)(x - a)$
- **Mean Value Theorem:** $f'(c) = \frac{f(b) - f(a)}{b - a}$, if continuous and differentiable
- **Intermediate Value Theorem:** a continuous $f$ hits every value between $f(a)$ and $f(b)$
- **Average value:** $\frac{1}{b - a} \int_{a}^{b} f\,dx$
- **Net change:** $f(b) = f(a) + \int_{a}^{b} f'\,dx$
- **Derivative of an integral from a to $g(x)$:** $f(g(x)) \cdot g'(x)$
- **Displacement:** $\int v\,dt$
- **Total distance:** $\int|v|\,dt$
- **Disk:** $\pi\int R^{2}\,dx$
- **Washer:** $\pi\int(R^{2} - r^{2})\,dx$
- **Solution of $\frac{dy}{dt} =$ ky:** $y = y_{0}e^{kt}$
- **Speeding up:** $v$ and a have the same sign
- **Tangent line estimate when concave up:** too small
- **Trapezoid sum when concave up:** too big

## More for BC

- **By parts:** $\int u\,dv = uv - \int v\,du$
- **Arc length:** $\int_{a}^{b} \sqrt{1 + [f'(x)]^{2}}\,dx$
- **Euler's method:** new $y =$ old $y$ + slope$\cdot\Delta x$
- **Logistic, $\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)$:** heads for $L$, and grows fastest at $P = \frac{L}{2}$
- **Parametric slope:** $\frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}$
- **Parametric second derivative:** [$\frac{d}{dt}$ of $\frac{dy}{dx}$]/$\left(\frac{dx}{dt}\right)$
- **Speed in a plane:** $\sqrt{(x')^{2} + (y')^{2}}$
- **Polar area:** $\frac{1}{2} \int_{\alpha}^{\beta} r^{2}\,d\theta$
- **Geometric series:** $\frac{a}{1 - r}$, when $|r| < 1$
- **$p$-series converges when:** $p > 1$
- **Ratio test converges when:** the limit is less than 1
- **Alternating series error:** at most the first term left out
- **Taylor coefficient of $(x - a)^{n}$:** $\frac{f^{(n)}(a)}{n!}$
- **Lagrange error bound:** $M \cdot\frac{|x - a|^{n+1}}{(n + 1)!}$
- **Maclaurin series for the exponential:** $e^{x} = 1 + x + \frac{x^{2}}{2!} + \frac{x^{3}}{3!} + \dots$
- **Maclaurin series for sine:** $\sin x = x - \frac{x^{3}}{3!} + \frac{x^{5}}{5!} - \dots$
- **Maclaurin series for cosine:** $\cos x = 1 - \frac{x^{2}}{2!} + \frac{x^{4}}{4!} - \dots$

## Trig values to know without thinking

| | 0 | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\sin$ | 0 | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | 1 |
| $\cos$ | 1 | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | 0 |
| $\tan$ | 0 | $\frac{\sqrt{3}}{3}$ | 1 | $\sqrt{3}$ | none |

$\sin^{2} x + \cos^{2} x = 1$. $\sin2x = 2 \sin x \cos x$. $\cos2x = 1 - 2 \sin^{2} x$.
=== The Exam/Six-Week Plan
| Week | Topics | Do |
|---|---|---|
| 1 | Units 1 to 3 | All three quizzes. 20 derivatives a day until they're automatic. |
| 2 | Unit 4 | One related rates and one optimization a day |
| 3 | Unit 5 | Ten integrals a day. Two "graph of $f$" free-response questions. |
| 4 | Units 6 and 7 | One differential equation, one volume a day |
| 5 | **BC:** Units 8 and 9. **AB:** your weakest unit. | BC: name the test for ten series a day |
| 6 | Mixed | One full practice exam, timed, **graded with the real rubric**. Fix only what you missed. |

**The best practice there is:** real past free-response questions, free from the [College Board](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions), with scoring guides ([BC ones](https://apcentral.collegeboard.org/courses/ap-calculus-bc/exam) too). Grade yourself strictly. You'll learn exactly what earns a point.
=== The Exam/Mixed Practice Test (AB)
Twelve questions, 25 minutes, no calculator. Open each **Check** when you've done them all.

1. $\lim_{x\to0} \frac{\tan3x}{2x} =$
   a) $\frac{2}{3}$
   b) 0
   c) does not exist
   d) $\frac{3}{2}$

> [!answer]- Check
> **d) $\frac{3}{2}$.** $\tan3x$ behaves like $3x$ near 0, so $\frac{3x}{2x}$.

2. If $f(x) = x^{2} \cdot e^{2x}$, then $f'(1) =$
   a) $3e^{2}$
   b) $2e^{2}$
   c) $4e^{2}$
   d) $e^{2}$

> [!answer]- Check
> **c) $4e^{2}$.** $f' = 2x \cdot e^{2x} + 2x^{2} \cdot e^{2x} = 2e^{2} + 2e^{2}$.

3. The function $f$ is continuous on [1, 6] with $f(1) = 4$ and $f(6) = -2$. Which *must* be true?
   a) $f'(c) = -\frac{6}{5}$ for some $c$
   b) $f$ is decreasing
   c) $f$ has a maximum at $x = 1$
   d) $f(c) = 0$ for some $c$

> [!answer]- Check
> **d) $f(c) = 0$ for some $c$.** IVT: 0 is between 4 and $-2$. (a) needs *differentiable*, which wasn't given.

4. If $x^{2}y + y^{3} = 10$, then $\frac{dy}{dx}$ at $(3,\, 1) =$
   a) $-2$
   b) $-\frac{1}{2}$
   c) $-\frac{2}{3}$
   d) $\frac{1}{2}$

> [!answer]- Check
> **b) $-\frac{1}{2}$.** $2xy + x^{2}y' + 3y^{2}y' = 0 \to6 + 9y' + 3y' = 0 \to-\frac{1}{2}$.

5. A function has $f'(x) = (x + 2)(x - 3)^{2}$. Where does $f$ have a relative minimum?
   a) $x = -2$ only
   b) nowhere
   c) $x = 3$ only
   d) $x = -2$ and $x = 3$

> [!answer]- Check
> **a) $x = -2$ only.** $f'$ changes from − to + at $-2$. At 3 the square keeps the sign the same.

6. $\int_{0}^{\pi/2} \cos x \cdot e^{\sin x}\,dx =$
   a) $e - 1$
   b) 1
   c) e
   d) $1 - e$

> [!answer]- Check
> **a) $e - 1$.** $u = \sin x$, from 0 to 1: $e - 1$.

7. If $g(x) = \int_{2}^{x^{2}} \sqrt{1 + t^{3}}\,dt$, then $g'(1) =$
   a) $2\sqrt{2}$
   b) $\sqrt{2}$
   c) 3
   d) 0

> [!answer]- Check
> **a) $2\sqrt{2}$.** $\sqrt{1 + (x^{2})^{3}} \cdot2x$ at $1 = \sqrt{2} \cdot2$.

8. A particle has $v(t) = t^{2} - 4t + 3$. On which interval is it slowing down?
   a) $(0,\, 2)$
   b) $(0,\, 1)$
   c) $(1,\, 2)$
   d) $(3,\, 5)$

> [!answer]- Check
> **b) $(0,\, 1)$.** $v > 0$ and $a = 2t - 4 < 0$ on $(0,\, 1)$: opposite signs. On $(1,\, 2)$ both are negative, so it speeds up.

9. The table shows $f$, which is increasing and concave up. Which estimate of $\int f$ is certainly too *small*?
   a) right Riemann sum
   b) trapezoidal sum
   c) left Riemann sum
   d) none of them

> [!answer]- Check
> **c) left Riemann sum.** Increasing: left is too low, right too high. Concave up: trapezoids too high.

10. The solution of $\frac{dy}{dx} = 2xy$ with $y(0) = 5$ is
    a) $y = e^{x^{2}} + 4$
    b) $y = 5e^{2x}$
    c) $y = 5e^{x^{2}}$
    d) $y = x^{2} + 5$

> [!answer]- Check
> **c) $y = 5e^{x^{2}}$.** $\ln|y| = x^{2} + C$, and $C = \ln5$.

11. The region between $y = x^{2}$ and $y = 4$ is the base of a solid with square cross-sections perpendicular to the **$y$-axis**. Its volume is
    a) $\pi\int_{0}^{4} y\,dy$
    b) $\int_{0}^{4} 4y\,dy$
    c) $\int_{0}^{4} y\,dy$
    d) $\int_{-2}^{2} (4 - x^{2})^{2}\,dx$

> [!answer]- Check
> **b) $\int_{0}^{4} 4y\,dy$.** At height $y$ the width is $2\sqrt{y}$, so the square's area is $4y$.

12. $f(3) = 2$, $f'(3) = 5$, and $f'' < 0$ everywhere. The tangent line estimate of $f(3.1)$ is
    a) 7.5, too small
    b) 2.5, too small
    c) 2.05, too big
    d) 2.5, too big

> [!answer]- Check
> **d) 2.5, too big.** $2 + 5(0.1) = 2.5$. Concave down means the tangent's above the curve.

**Score:** 10 or more, you're ready for free response. 7 to 9, review what you missed. Under 7, go back to that unit's first book.
=== The Exam/Mixed Practice Test (BC)
Ten questions on the BC-only topics, 20 minutes, no calculator. Do each on paper, then open it.

> [!question] 1.
> $\int x \cdot e^{3x}\,dx$

> [!answer]- Check
> By parts: **$\frac{1}{3}x \cdot e^{3x} - \frac{1}{9}e^{3x} + C$** (Unit 5, Notes 6)

> [!question] 2.
> $\int_{2}^{\infty} \frac{1}{x^{2}}\,dx$

> [!answer]- Check
> $\lim_{b\to\infty} \left(-\frac{1}{b} + \frac{1}{2}\right) =$ **$\frac{1}{2}$** (Unit 5, Notes 7)

> [!question] 3.
> $\frac{dP}{dt} = 0.4P\left(1 - \frac{P}{250}\right)$. At which $P$ is the population growing fastest, and how fast is that?

> [!answer]- Check
> **$P = 125$**, and $0.4(125)\left(\frac{1}{2}\right) =$ **$25$** (Unit 7, Notes 3)

> [!question] 4.
> $\frac{dy}{dx} = y - x$, $y(0) = 2$. Estimate $y(1)$ with two equal Euler steps.

> [!answer]- Check
> Slope 2: $y(0.5) \approx3$. Slope 2.5: $y(1) \approx$ **$4.25$** (Unit 7, Notes 1)

> [!question] 5.
> $x = 3t^{2}$, $y = t^{3} + 1$. Find $\frac{d^{2}y}{dx^{2}}$ at $t = 2$.

> [!answer]- Check
> $\frac{dy}{dx} = \frac{3t^{2}}{6t} = \frac{t}{2}$. Then $\frac{\dfrac{1}{2}}{6t} = \frac{1}{12t}$, so **$\frac{1}{24}$** (Unit 9, Notes 1)

> [!question] 6.
> Which converge? (a) $\sum\frac{1}{n^{1/3}}$
> (b) $\sum\frac{(-1)^{n}}{n^{1/3}}$
> (c) $\sum\frac{3^{n}}{n!}$
> (d) $\sum\frac{n + 1}{n}$

> [!answer]- Check
> **(b) and (c).** (a) is a $p$-series with $p < 1$. (d) has terms going to 1. (Unit 8, Notes 2 to 4)

> [!question] 7.
> Find the interval of convergence of $\sum_{n=1}^{\infty} \frac{x^{n}}{n \cdot5^{n}}$.

> [!answer]- Check
> $|x| < 5$. At 5 it's harmonic, at $-5$ it alternates: **$-5 \le x < 5$** (Unit 8, Notes 4)

> [!question] 8.
> The third-degree Taylor polynomial of $f$ at 0 is $4 - x + 5x^{2} - 2x^{3}$. Find f ‴(0).

> [!answer]- Check
> $-2 \cdot3! =$ **$-12$** (Unit 8, Notes 5)

> [!question] 9.
> First three nonzero terms of the Maclaurin series for $x \cdot e^{-x}$

> [!answer]- Check
> **$x - x^{2} + \frac{x^{3}}{2}$** (Unit 8, Notes 6)

> [!question] 10.
> The area inside $r = 2 \cos\theta$

> [!answer]- Check
> A circle of radius 1: **$\pi$**. As an integral, $\frac{1}{2} \int_{-\pi/2}^{\pi/2} 4 \cos^{2} \theta\,d\theta$. (Unit 9, Notes 3)

**Score:** 9 or 10, you're ready for real free-response questions. 6 to 8, go back to the pages named beside what you missed. Under 6, spend this week on Units 8 and 9.
=== Unit 1 Limits and Continuity/Notes 1, Rates of Change and Limits
**How to use these notes.** Where there's a gap, fill it in on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours.

## Average rate of change

> [!question] Fill in the gaps
> The average rate of change of $f$ from a to $b$ is ______ . On a graph, it's the ______ of the line through two points.

> [!answer]- Check
> **$\frac{f(b) - f(a)}{b - a}$**; **slope** (that line is called a *secant*)

**Example 1 (worked).** $f(x) = x^{2} + 2x$. Average rate of change from 1 to 4:

$f(4) = 24$ and $f(1) = 3$, so $\frac{24 - 3}{4 - 1} =$ **$7$**

> [!why] Why isn't an average rate good enough?
> You drive 60 km in one hour. Your average was 60 km/h, but at some moments you stood at a light and at others you did 100. To know how fast you were going *at 2:15*, you'd have to look at a tiny piece of time around 2:15. The smaller the piece, the better the answer. But make it exactly zero, and you get $\frac{0}{0}$, which means nothing. That problem is the reason limits exist.

## What a limit is

A limit asks: **where is the graph heading?** Not where it *is*, but where it would have to be if it kept doing what it's doing. Put your finger over the point and look at both sides. If they both lead to the same height, that's the limit. What's under your finger doesn't matter: it could be a hole, or a dot somewhere else.

![[limit.svg|The dot at 4.4 changes nothing about the limit]]

> [!key] Limit
> $\lim_{x\to a} f(x) = L$ means $f(x)$ gets as close as you like to $L$ when $x$ is close enough to a.
> It says **nothing** about $f(a)$ itself.

> [!question] Fill in the gaps
> The limit exists only if the limit from the ______ and the limit from the ______ are ______ .
> In the picture, the limit at 2 is ______ , but $f(2)$ is ______ .

> [!answer]- Check
> **left**, **right**, **equal**; **$3$**; **$4.4$**

**Example 2.** Use this table to estimate $\lim_{x\to2} g(x)$.

| $x$ | 1.9 | 1.99 | 2 | 2.01 | 2.1 |
|---|---|---|---|---|---|
| $g(x)$ | 6.71 | 6.97 | 1 | 7.03 | 7.31 |

> [!question] Your turn
> What's the limit? What's $g(2)$?

> [!answer]- Check
> Both sides head for **$7$**. $g(2)$ is **$1$**, and that doesn't matter to the limit.

> [!question] Example 3
> $f(x) = x + 4$ for $x < 1$, and $x^{2} + 1$ for $x \ge1$. Find the limit from the left at 1, from the right, and the two-sided limit.

> [!answer]- Check
> Left: **$5$**. Right: **$2$**. They're different, so the two-sided limit **does not exist** (DNE).

## Three ways a limit fails

> [!question] Fill in the gaps
> 1. The two sides go to ______ numbers.
> 2. The function grows without ______ .
> 3. The function keeps ______ , like $\sin\left(\frac{1}{x}\right)$ near 0.

> [!answer]- Check
> **different**; **bound** (it runs off to $\infty$ or $-\infty$); **jumping up and down** (oscillating)

> [!mistake] What's wrong?
> "$f(3)$ isn't defined, so $\lim_{x\to3} f(x)$ doesn't exist."

> [!answer]- Check
> The limit doesn't look *at* 3, only *near* it. There can be a hole at 3 and still be a perfectly good limit.

## More practice

> [!question] 1.
> A ball's height is $h(t) = 20t - 5t^2$ m. Find its average velocity from $t = 1$ to $t = 1.1$, then guess the instantaneous velocity at 1.

> [!answer]- Check
> $h(1) = 15$ and $h(1.1) = 15.95$, so $\frac{0.95}{0.1} =$ **9.5 m/s**. Closer in, from 1 to 1.01, it's 9.95. The guess is **10 m/s**.

> [!question] 2.
> A table gives $f(1.9) = 4.8$, $f(1.99) = 4.98$, $f(2) = 7$, $f(2.01) = 5.02$ and $f(2.1) = 5.2$. $\lim_{x\to2} f(x)$ is probably
> a) there isn't one
> b) 5
> c) 6
> d) 7

> [!answer]- Check
> **b) 5.** Both sides close in on 5. The 7 is only what happens *at* 2, and a limit doesn't look there.

> [!question] 3.
> $f(x) = \frac{|x|}{x}$. Find the limit at 0 from each side. Is there a limit?

> [!answer]- Check
> From the right it's 1, and from the left −1. They don't agree, so there's **no limit**.
=== Unit 1 Limits and Continuity/Notes 2, Limits by Algebra
> [!question] Warm up
> When does $\lim_{x\to a} f(x)$ exist?

> [!answer]- Check
> When the left and right limits are the same finite number.

## Always plug in first

> [!question] Fill in the gaps
> You get a number: ______ .
> You get $\frac{0}{0}$: there's ______ .
> You get (not zero)/0: check each side, because it goes to ______ .

> [!answer]- Check
> **that's the answer**; **more work to do**; **$\infty$ or $-\infty$**

If it's $\frac{0}{0}$, you have four tools:

> [!why] Why does $\frac{0}{0}$ mean "keep working"?
> Say the answer is $\frac{0}{0} = c$. Then $0 = c \times0$, which is true for *every* $c$. So $\frac{0}{0}$ could be anything, and by itself it tells you nothing. It only says that top and bottom are both shrinking to 0. The real question is **which shrinks faster**, and by how much. Simplify, and you see it.

> [!key] When you get $\frac{0}{0}$
> 1. **Factor** and cancel
> 2. **Conjugate**, when there's a square root
> 3. **Common denominator**, when there are fractions inside a fraction
> 4. **Trig limits**, when there's a sine

**Example 1 (worked, factor).** $\lim_{x\to5} \frac{x^{2} - 25}{x - 5}$

> [!why] Why are you allowed to cancel?
> Cancelling $(x - 5)$ would be wrong *at* $x = 5$, since you'd be dividing by 0. But a limit never looks at $x = 5$, only at numbers near it. There, $x - 5$ isn't zero, so it's fine. The two functions agree everywhere except at the hole, and so they're heading for the same height.

$= \lim\frac{(x - 5)(x + 5)}{x - 5} = \lim(x + 5) =$ **$10$**

**Example 2 (worked, conjugate).** $\lim_{x\to0} \frac{\sqrt{x + 16} - 4}{x}$

- Multiply top and bottom by $\sqrt{x + 16} + 4$
- The top becomes $(x + 16) - 16 = x$, which cancels
- $\lim\frac{1}{\sqrt{x + 16} + 4} =$ **$\frac{1}{8}$**

> [!question] Example 3
> (a) $\lim_{x\to2} \frac{x^{2} + x - 6}{x - 2}$
> (b) $\lim_{x\to-1} \frac{x^{3} + 1}{x + 1}$
> (c) $\lim_{x\to7} \frac{\sqrt{x + 2} - 3}{x - 7}$
> (d) $\lim_{x\to3} \frac{\dfrac{1}{x} - \dfrac{1}{3}}{x - 3}$

> [!hint]- For (b) and (d)
> (b) $x^{3} + 1 = (x + 1)(x^{2} - x + 1)$.
> (d) $\frac{1}{x} - \frac{1}{3} = \frac{3 - x}{3x}$.

> [!answer]- Check
> (a) $\frac{(x + 3)(x - 2)}{x - 2} \to$ **$5$**
> (b) $x^{2} - x + 1 \to$ **$3$**
> (c) $\frac{x - 7}{(x - 7)\left(\sqrt{x + 2} + 3\right)} \to$ **$\frac{1}{6}$**
> (d) $\frac{3 - x}{3x(x - 3)} = -\frac{1}{3x} \to$ **$-\frac{1}{9}$**. Watch the minus: $3 - x$ is $-(x - 3)$.

## Trig limits

> [!why] Why is $\sin x$ almost $x$?
> On a circle of radius 1, $x$ is the length of a small *arc*, and $\sin x$ is the *straight* height beside it. For a tiny arc, the curve has no room to bend, so the two are nearly the same length. Their ratio heads for 1. (It only works in radians, because only then is the angle equal to the arc's length.)

> [!key] Learn these two
> $\lim_{x\to0} \frac{\sin x}{x} =$ **$1$**
> $\lim_{x\to0} \frac{1 - \cos x}{x} =$ **$0$**

The angle and the bottom have to **match**. Make them match, then fix what you changed.

**Example 4 (worked).** $\lim_{x\to0} \frac{\sin(7x)}{x} = \lim7 \cdot\left[\frac{\sin(7x)}{7x}\right] =$ **$7$**

> [!question] Example 5
> (a) $\lim_{x\to0} \frac{\sin(2x)}{5x}$
> (b) $\lim_{x\to0} \frac{\tan x}{x}$
> (c) $\lim_{x\to0} \frac{\sin(4x)}{\sin(6x)}$

> [!answer]- Check
> (a) **$\frac{2}{5}$**
> (b) $\left[\frac{\sin x}{x}\right] \cdot\left[\frac{1}{\cos x}\right] \to$ **$1$**
> (c) $\left[\frac{\sin4x}{4x}\right] \cdot\left[\frac{6x}{\sin6x}\right] \cdot\frac{4}{6} \to$ **$\frac{2}{3}$**

## Squeeze Theorem

> [!question] Fill in the gaps
> If $g(x) \le f(x) \le h(x)$ near a, and $g$ and $h$ have the ______ limit $L$, then the limit of $f$ is ______ .

> [!answer]- Check
> **same**; **$L$**

If two people always walk on your left and right, and they both arrive at the same door, then you arrive there too, however much you wobble between them. That's the whole theorem. It's useful for something that wiggles forever, such as $\sin\left(\frac{1}{x}\right)$, when it's trapped between two things that close in.

> [!question] Example 6
> Find $\lim_{x\to0} x^{2} \cdot\cos\left(\frac{1}{x}\right)$. Show the squeeze.

> [!answer]- Check
> Cosine is always between $-1$ and 1, so $-x^{2} \le x^{2}\cos\left(\frac{1}{x}\right) \le x^{2}$. Both ends go to 0, so the limit is **$0$**.

## More practice

> [!question] 1.
> Find $\lim_{x\to4} \frac{\sqrt{x} - 2}{x - 4}$.

> [!answer]- Check
> Multiply top and bottom by $\sqrt{x} + 2$: $\frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{\sqrt{x} + 2} \to$ **$\frac{1}{4}$**.
> Why it works: the hidden $(x - 4)$ on top comes out and cancels.

> [!question] 2.
> Find $\lim_{x\to0} \frac{\sin 4x}{\sin 6x}$.

> [!answer]- Check
> Divide top and bottom by $x$: $\frac{4 \cdot \frac{\sin4x}{4x}}{6 \cdot \frac{\sin6x}{6x}} \to \frac{4}{6} =$ **$\frac{2}{3}$**

> [!question] 3.
> $\lim_{x\to0} x^2\cos\frac{1}{x}$ is
> a) $\infty$
> b) $1$
> c) there isn't one
> d) $0$

> [!answer]- Check
> **d) $0$.** Cosine jumps about between −1 and 1, so the product stays between $-x^2$ and $x^2$. Both go to 0 and squeeze it.
=== Unit 1 Limits and Continuity/Notes 3, Continuity and the IVT
> [!question] Warm up
> $\lim_{x\to4} \frac{x^{2} - 16}{x - 4}$

> [!answer]- Check
> $x + 4 \to$ **$8$**

## Continuous at a point

> [!question] Fill in the gaps
> $f$ is continuous at a when: (1) ______ exists, (2) ______ exists, and (3) they're ______ .

> [!answer]- Check
> **$f(a)$**; **$\lim_{x\to a} f(x)$**; **equal**

Think of the three conditions as a checklist for a road with no gap. **Is there road here** (does $f(a)$ exist)? **Do both sides lead to the same height** (does the limit exist)? **And is the road at that height** (are they equal)? Each kind of break fails a different one.

![[discontinuities.svg|Know these three by sight]]

> [!question] Fill in the gaps
> A hole is called ______ , because you can fix it with one point. A jump and an asymptote can't be fixed.

> [!answer]- Check
> **removable**

**Example 1 (worked).** $f(x) = x^{2} + k$ for $x < 2$, and $3x + 1$ for $x \ge2$. Find $k$ so $f$ is continuous.

- From the left: $4 + k$. From the right, and $f(2)$ itself: 7.
- $4 + k = 7$, so **$k = 3$**

> [!question] Example 2
> $f(x) = \frac{x^{2} - 9}{x - 3}$ for $x \ne3$, and $f(3) = c$. Which $c$ makes $f$ continuous?

> [!answer]- Check
> The limit is $3 + 3 = 6$, so **$c = 6$**

> [!question] Example 3
> $f(x) = \frac{x - 2}{x^{2} - 4}$. Find and name each discontinuity.

> [!answer]- Check
> The bottom is $(x - 2)(x + 2)$. At **$x = 2$**, it cancels: a **removable** hole, at height $\frac{1}{4}$. At **$x = -2$**, nothing cancels: a **vertical asymptote**.

## Intermediate Value Theorem

You were 100 cm tall at age 4 and 170 cm at 16. At some moment, you were exactly 150 cm. You can't skip a height, because you grow **without jumps**. That's the Intermediate Value Theorem. It's also why "continuous" must be in your answer: something that can jump, like the money in your pocket, *can* skip values.

> [!key] IVT
> If $f$ is **continuous on [a, b]** and $N$ is **between $f(a)$ and $f(b)$**, then $f(c) = N$ for some $c$ in $(a,\, b)$.

**Example 4 (worked).** Show that $x^{3} + x = 5$ has a solution between 1 and 2.

1. Let $f(x) = x^{3} + x$. It's a polynomial, so it's **continuous** on [1, 2].
2. $f(1) = 2$ and $f(2) = 10$.
3. **$2 < 5 < 10$**, so by the **IVT** there's a $c$ in $(1,\, 2)$ with $f(c) = 5$.

Each of those three lines earns something. The word *continuous* is the one people forget.

> [!question] Example 5
> The temperature $T$ in an oven is a differentiable function of time, with $T(0) = 25$ and $T(6) = 180$. Must $T$ equal 100 at some time? Give a reason.

> [!answer]- Check
> **Yes.** $T$ is differentiable, so it's continuous on [0, 6]. $T(0) = 25 < 100 < 180 = T(6)$. By the IVT, $T(c) = 100$ for some $c$ in $(0,\, 6)$.

> [!mistake] What's wrong?
> "$f(1) = -2$ and $f(4) = 3$, so $f(c) = 0$ for some $c$."

> [!answer]- Check
> It never says $f$ is **continuous**. With a jump, $f$ could skip right over 0.

## More practice

> [!question] 1.
> For which $k$ is $f(x) = \begin{cases} x^2 + k & x < 3 \\ 5x - 1 & x \geq 3 \end{cases}$ continuous?

> [!answer]- Check
> The sides must meet at 3: $9 + k = 14$, so **$k = 5$**.

> [!question] 2.
> $f(x) = \frac{x^2 - 5x + 6}{x - 2}$ has a hole. Which value of $f(2)$ would fill it?
> a) $-1$
> b) $0$
> c) $1$
> d) $2$

> [!answer]- Check
> **a) $-1$.** It's $\frac{(x-2)(x-3)}{x-2} = x - 3$ everywhere else, which heads for −1.

> [!question] 3.
> Show that $x^3 + x = 5$ has a solution between 1 and 2.

> [!answer]- Check
> Let $f(x) = x^3 + x$. It's a polynomial, so it's **continuous on [1, 2]**. $f(1) = 2$ and $f(2) = 10$, and 5 is between them. By the **IVT** there's a $c$ in (1, 2) with $f(c) = 5$.
> Leave out "continuous" and you lose the point.
=== Unit 1 Limits and Continuity/Notes 4, Limits and Infinity
> [!question] Warm up
> Is $f(x) = \frac{|x|}{x}$ continuous at 0?

> [!answer]- Check
> No. The left limit is $-1$, the right limit is 1, and $f(0)$ doesn't exist.

## Vertical asymptotes

> [!why] Why does dividing by almost zero explode?
> $\frac{1}{0.1} = 10$, $\frac{1}{0.01} = 100$, $\frac{1}{0.001} = 1000$. "How many tiny pieces fit into 1?" The tinier the piece, the more fit. So if the bottom goes to 0 and the top doesn't, the fraction grows without end. Its **sign** depends on which side you come from.

> [!question] Fill in the gaps
> There's a vertical asymptote where the bottom is ______ and the top is ______ after you've cancelled.

> [!answer]- Check
> **zero**; **not zero**

**Example 1 (worked).** $\lim_{x\to3^{-}} \frac{x}{x - 3}$

Try 2.99: the top is about 3, and the bottom is a tiny *negative* number. So it's **$-\infty$**.

> [!question] Example 2
> (a) $\lim_{x\to3^{+}} \frac{x}{x - 3}$
> (b) $\lim_{x\to1} \frac{1}{(x - 1)^{2}}$
> (c) $\lim_{x\to0^{+}} \ln x$

> [!answer]- Check
> (a) **$\infty$**
> (b) **$\infty$**, since the square makes both sides positive
> (c) **$-\infty$**

## Limits at infinity

These are the **horizontal asymptotes**. Only the fastest-growing term on the top and bottom matters.

> [!question] Fill in the gaps
> Bottom grows faster: the limit is ______ .
> Same power: the limit is the ______ .
> Top grows faster: it goes to ______ .

> [!answer]- Check
> **$0$**; **ratio of the leading coefficients**; **$\infty$ or $-\infty$**

**Only the biggest term matters.** At $x = 1000$, $x^{3}$ is a billion, and $5x^{2}$ is only 5 million: half a percent of it. At a million, it's nothing at all. So far out, a polynomial is as good as its top term, and you can cross out the rest. Then compare: same power on top and bottom, and what's left is the ratio of their numbers. A bigger power below, and the fraction shrinks to 0.

> [!why] Why does $e^{x}$ beat every power?
> $x^{100}$ grows by *adding* to its base. $e^{x}$ grows by *multiplying*: each step makes it 2.7 times bigger, however big it is already. Go from $x = 1000$ to 1001, and $x^{100}$ grows by about 10%, but $e^{x}$ by 170%. Sooner or later multiplying always wins.

> [!key] Who wins, slowest to fastest
> $\ln x$; powers of $x$; exponentials like $e^{x}$

> [!question] Example 3
> As $x \to\infty$: (a) $\frac{4x^{2} - x}{3x^{2} + 5}$ (b) $\frac{7x + 1}{x^{2} - 2}$ (c) $\frac{x^{5}}{e^{x}}$ (d) $\frac{2 + 3e^{x}}{5 - e^{x}}$

> [!hint]- For (d)
> Divide the top and bottom by $e^{x}$.

> [!answer]- Check
> (a) **$\frac{4}{3}$**
> (b) **$0$**
> (c) **$0$**
> (d) **$-3$**

## The trap at $-\infty$

> [!why] Why does the sign flip on the left?
> $\sqrt{x^{2}}$ isn't $x$. It's **$|x|$**, because a root is never negative. For $x = -5$, $\sqrt{25} = 5 =$ **$-x$**. So on the far left you have to replace $\sqrt{x^{2}}$ by $-x$.

**Example 4 (worked).** $f(x) = \frac{3x}{\sqrt{x^{2} + 1}}$

- As $x \to\infty$, $\sqrt{x^{2}}$ is $x$, so the limit is **$3$**
- As $x \to-\infty$, $\sqrt{x^{2}}$ is $|x| =$ **$-x$**, so the limit is **$-3$**

One function, two horizontal asymptotes.

> [!question] Example 5
> (a) $\lim_{x\to-\infty} \frac{\sqrt{4x^{2} + 9}}{x - 1}$
> (b) $\lim_{x\to-\infty} \frac{2 + 3e^{x}}{5 - e^{x}}$

> [!answer]- Check
> (a) The top is about $2|x| = -2x$, so **$-2$**.
> (b) $e^{x} \to0$ on this side, so **$\frac{2}{5}$**. Compare it with Example 3(d): the same function, a different end.

## More practice

> [!question] 1.
> Find $\lim_{x\to\infty} \frac{3x^2 - x}{\sqrt{4x^4 + 1}}$.

> [!answer]- Check
> For big $x$ the root is about $2x^2$, so it's $\frac{3x^2}{2x^2} =$ **$\frac{3}{2}$**.

> [!question] 2.
> $\lim_{x\to-\infty} \frac{5x}{\sqrt{x^2 + 3}}$ is
> a) $0$
> b) $-5$
> c) $-\infty$
> d) $5$

> [!answer]- Check
> **b) $-5$.** $\sqrt{x^2} = |x|$, which is $-x$ when $x$ is negative. So $\frac{5x}{-x} = -5$.

> [!question] 3.
> Find the vertical asymptotes of $\frac{x + 1}{x^2 - 1}$.

> [!answer]- Check
> $\frac{x+1}{(x-1)(x+1)} = \frac{1}{x-1}$. Only **$x = 1$**. At $x = -1$ the factor cancels, so that's a hole.
=== Unit 1 Limits and Continuity/Practice
**No calculator.** Pencil first, then check.

> [!question] 1.
> $\lim_{x\to-3} \frac{x^{2} + 5x + 6}{x + 3}$

> [!answer]- Check
> $\frac{(x + 2)(x + 3)}{x + 3} \to$ **$-1$**

> [!question] 2.
> $\lim_{x\to9} \frac{x - 9}{\sqrt{x} - 3}$

> [!answer]- Check
> $x - 9 = \left(\sqrt{x} - 3\right)\left(\sqrt{x} + 3\right) \to$ **$6$**

> [!question] 3.
> $\lim_{x\to0} \frac{\sin(3x)}{4x}$

> [!answer]- Check
> **$\frac{3}{4}$**

> [!question] 4.
> $\lim_{x\to0} \frac{1 - \cos^{2} x}{x^{2}}$

> [!answer]- Check
> The top is $\sin^{2} x$, so $\left(\frac{\sin x}{x}\right)^{2} \to$ **$1$**

> [!question] 5.
> $\lim_{x\to\infty} \frac{6x^{3} - x}{2x^{3} + 9x^{2}}$

> [!answer]- Check
> **$3$**

> [!question] 6.
> $\lim_{x\to-\infty} \frac{2x}{\sqrt{9x^{2} + 4}}$

> [!answer]- Check
> $\frac{2x}{-3x} \to$ **$-\frac{2}{3}$**

> [!question] 7.
> $\lim_{x\to2^{-}} \frac{x + 1}{x - 2}$

> [!answer]- Check
> 3 over a tiny negative: **$-\infty$**

> [!question] 8.
> $\lim_{h\to0} \frac{(5 + h)^{2} - 25}{h}$

> [!answer]- Check
> $10 + h \to$ **$10$**. It's the derivative of $x^{2}$ at 5, which is Unit 2.

> [!question] 9. Two unknowns
> $f(x) = ax + 1$ for $x < 1$, equals 4 at $x = 1$, and $x^{2} + b$ for $x > 1$. Find $a$ and $b$ so $f$ is continuous.

> [!answer]- Check
> a $+1 = 4$, so **$a = 3$**. $1 + b = 4$, so **$b = 3$**.

> [!question] 10. True or false? Explain.
> If $f(2) = 6$, then $\lim_{x\to2} f(x) = 6$.

> [!answer]- Check
> **False.** The graph could be heading somewhere else, with a single dot at $(2,\, 6)$. It's only true if $f$ is continuous at 2.

> [!question] 11. True or false? Explain.
> A function can cross its horizontal asymptote.

> [!answer]- Check
> **True.** It only says what happens far out. $\frac{\sin x}{x}$ crosses $y = 0$ again and again.

> [!question] 12. From a table
> $f$ is continuous, with $f(0) = 4$, $f(2) = -1$, $f(5) = -3$ and $f(7) = 6$. What's the *smallest* number of zeros $f$ can have on [0, 7]?

> [!answer]- Check
> **2.** There's one between 0 and 2 and one between 5 and 7, by the IVT. Between 2 and 5 it might never reach 0.
=== Unit 1 Limits and Continuity/Quiz, 15 Points
**20 minutes. No calculator. Notes closed.** The solutions show where each point comes from. Only count what's on your paper.

> [!question] 1. (2 points each)
> (a) $\lim_{x\to4} \frac{x^{2} - 3x - 4}{x - 4}$
> (b) $\lim_{x\to0} \frac{\sqrt{x + 25} - 5}{x}$
> (c) $\lim_{x\to\infty} \frac{5 - 2x^{2}}{3x^{2} + x}$

> [!answer]- Solutions
> (a) 1 point for $(x - 4)(x + 1)$, 1 point for **$5$**
> (b) 1 point for the conjugate, 1 point for **$\frac{1}{10}$**
> (c) 1 point for comparing the $x^{2}$ terms, 1 point for **$-\frac{2}{3}$**

> [!question] 2. (4 points)
> $f(x) = \frac{x^{2} - 1}{x - 1}$ for $x \ne1$, and $f(1) = 5$.
> (a) Find $\lim_{x\to1} f(x)$. (b) Is $f$ continuous at 1? Use the definition. (c) What kind of discontinuity is it?

> [!answer]- Solutions
> (a) 1 point: **$2$**
> (b) 1 point for "no", 1 point for the reason: **the limit is 2, but $f(1) = 5$, and they aren't equal**
> (c) 1 point: **removable**

> [!question] 3. (3 points)
> $W$ is a continuous function with $W(1) = 12$ and $W(8) = 3$. Must there be a time $c$ in $(1,\, 8)$ with $W(c) = 7$? Give a reason.

> [!answer]- Solutions
> 1 point for saying $W$ is **continuous on [1, 8]**
> 1 point for **$3 < 7 < 12$**
> 1 point for **yes, by the IVT**

> [!question] 4. (2 points)
> Find every horizontal asymptote of $y = \frac{4x + 1}{\sqrt{x^{2} + 3}}$.

> [!answer]- Solutions
> 1 point for **$y = 4$**, 1 point for **$y = -4$**

**13 to 15:** on to Unit 2. **10 to 12:** redo what you missed tomorrow. **Under 10:** go back to the Examples and cover the answers.
=== Unit 1 Limits and Continuity/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\lim_{x\to3}\frac{x^2 - 9}{x - 3} =$
   a) does not exist
   b) $3$
   c) $6$
   d) $0$

> [!answer]- Check
> **c) $6$.** Cancel $(x - 3)$, and $x + 3$ is left.

2. $\lim_{x\to0}\frac{\sin5x}{2x} =$
   a) $\frac{2}{5}$
   b) $\frac{5}{2}$
   c) $1$
   d) $0$

> [!answer]- Check
> **b) $\frac{5}{2}$.** Near 0, $\sin5x$ behaves like $5x$.

3. $\lim_{x\to\infty}\frac{4x^2 - x}{7 - 2x^2} =$
   a) $2$
   b) $-2$
   c) $\infty$
   d) $\frac{4}{7}$

> [!answer]- Check
> **b) $-2$.** Same power, so compare the leading numbers, with their signs.

4. $\lim_{x\to2^-}\frac{1}{x - 2} =$
   a) $0$
   b) $-\infty$
   c) $\infty$
   d) $\frac{1}{2}$

> [!answer]- Check
> **b) $-\infty$.** Just below 2 the bottom is a tiny *negative* number.

5. $f(x) = \frac{x^2 - x - 6}{x - 3}$ for $x \ne 3$. Which value of $f(3)$ makes it continuous?
   a) $0$
   b) $3$
   c) $5$
   d) none

> [!answer]- Check
> **c) $5$.** It's $x + 2$ everywhere else.

6. $f$ is continuous on $[1, 4]$, $f(1) = -3$ and $f(4) = 5$. Which must be true?
   a) $f(c) = 0$ for some $c$ in $(1, 4)$
   b) $f$ is increasing
   c) $f(2.5) = 1$
   d) $f'(c) = 0$ for some $c$

> [!answer]- Check
> **a) $f(c) = 0$ for some $c$ in $(1, 4)$.** The IVT: 0 lies between $-3$ and 5.

7. $\lim_{h\to0}\frac{\sqrt{9 + h} - 3}{h} =$
   a) $\frac{1}{3}$
   b) $0$
   c) $\frac{1}{6}$
   d) does not exist

> [!answer]- Check
> **c) $\frac{1}{6}$.** Multiply by $\sqrt{9 + h} + 3$, or see the derivative of $\sqrt{x}$ at 9.

8. $f(x) = 2x + k$ for $x < 1$ and $x^2 + 4$ for $x \ge 1$. For $f$ to be continuous, $k =$
   a) $1$
   b) $3$
   c) $4$
   d) $5$

> [!answer]- Check
> **b) $3$.** $2 + k = 5$.

9. Which has a *removable* break at $x = 1$?
   a) $\frac{x^2 - 1}{x - 1}$
   b) $\frac{1}{x - 1}$
   c) $\frac{|x - 1|}{x - 1}$
   d) $\ln(x - 1)$

> [!answer]- Check
> **a) $\frac{x^2 - 1}{x - 1}$.** The limit exists there. It's just a hole.

10. $\lim_{x\to\infty}\frac{\sin x}{x} =$
   a) $0$
   b) $1$
   c) does not exist
   d) $\infty$

> [!answer]- Check
> **a) $0$.** It's squeezed between $-\frac{1}{x}$ and $\frac{1}{x}$. (The 1 is for $x \to 0$.)

## Free response, 9 points

Let $f(x) = \frac{x^2 - 4}{x^2 - x - 2}$. (a) Find all $x$ where $f$ isn't continuous. (b) For each, find the limit or explain why there isn't one. Name the kind of break. (c) Find the horizontal asymptote, with a limit. (d) Is there a number $c$ in $(0, 1)$ with $f(c) = 1.8$? Justify.

## Solution

> [!answer]- Free response, scored
> **(a)** Bottom: $(x - 2)(x + 1) = 0$, so **$x = 2$ and $x = -1$** **[1]**
> **(b)** At 2: $\frac{(x-2)(x+2)}{(x-2)(x+1)} = \frac{x+2}{x+1}$ **[1]** $\to \frac{4}{3}$ **[1]**, a **removable** break **[1]**. At $-1$: in the simplified $\frac{x+2}{x+1}$, the top goes to 1 and the bottom to 0, so the two sides run to $\pm\infty$: no limit, a **vertical asymptote** **[1]**
> **(c)** $\lim_{x\to\infty}f = 1$, so **$y = 1$** **[1]**
> **(d)** $f$ is continuous on $[0, 1]$ **[1]**, $f(0) = 2$ and $f(1) = \frac{3}{2}$ **[1]**. 1.8 lies between them, so **yes**, by the IVT **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 2 Derivatives/Notes 1, Derivatives and Differentiability
**How to use these notes.** Where there's a gap, fill it in on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours.

## Average rate, then instant rate

A ball has rolled **$t^{2}$** meters after $t$ seconds. Its *average* speed from $t = 3$ to a bit later:

| From 3 to | Work | Average speed |
|---|---|---|
| 4 | $\frac{16 - 9}{1}$ | 7 |
| 3.5 | $\frac{12.25 - 9}{0.5}$ | 6.5 |
| 3.1 | $\frac{9.61 - 9}{0.1}$ | 6.1 |
| 3.01 | $\frac{9.0601 - 9}{0.01}$ | 6.01 |

> [!question] Fill in the gaps
> The speeds are heading for ______ . Each one is 6 plus the ______ .

> [!answer]- Check
> **$6$**, and the **gap**. With a gap of $h$: $\frac{(3 + h)^{2} - 9}{h} = \frac{6h + h^{2}}{h} = 6 + h$. As $h$ shrinks to 0, that leaves 6.

![[tangent.svg|The red line through two points swings toward the green line, which touches at one]]

## The one idea of the derivative

Take two points on the curve and draw the line through them. Its slope is an average rate, which you can calculate. Now slide the second point toward the first. The line swings, and settles on one position: it touches the curve and has just its steepness there. The slope it settles on is the **derivative**.

Another way to see it: zoom in on a smooth curve. It gets straighter and straighter, until on your screen it's a line. The derivative is the slope of that line. That's why it only works where the curve *is* smooth. Zoom in on a corner, and it stays a corner forever.

> [!key] Definition of the derivative
> $f'(x) = \lim_{h\to0}$ of **$\frac{f(x + h) - f(x)}{h}$**
> It's the slope of the tangent line, and the instant rate of change. Learn this one by heart.

> [!question] Fill in the gaps
> The fraction is the slope of the ______ line. After the limit, it's the slope of the ______ line.
> Putting $h = 0$ straight in always gives ______ , so you must ______ first.

> [!answer]- Check
> **secant**, **tangent**, **$\frac{0}{0}$**, **simplify**.

## Using the definition

**Example 1 (worked).** $f(x) = x^{2} - 4x$. Find $f'(x)$ from the definition.

1. Write it: $\frac{(x + h)^{2} - 4(x + h) - (x^{2} - 4x)}{h}$
2. Multiply out: $\frac{x^{2} + 2xh + h^{2} - 4x - 4h - x^{2} + 4x}{h}$
3. Everything without an $h$ cancels: $\frac{2xh + h^{2} - 4h}{h}$
4. Divide by $h$: $2x + h - 4$
5. Let $h \to0$: **$f'(x) = 2x - 4$**

*Step 3 is your check. If a term with no $h$ is left over, there's a sign mistake in step 2.*

> [!question] Example 2
> $f(x) = 3x^{2} + x$. Use the definition.

> [!answer]- Check
> $\frac{3(x + h)^{2} + (x + h) - 3x^{2} - x}{h} = \frac{6xh + 3h^{2} + h}{h} = 6x + 3h + 1 \to$ **$6x + 1$**

> [!question] Example 3
> $f(x) = \frac{1}{x}$. Use the definition.

> [!hint]- Fractions inside a fraction
> Put $\frac{1}{x + h} - \frac{1}{x}$ over the common denominator $x(x + h)$ first.

> [!answer]- Check
> $\frac{1}{x + h} - \frac{1}{x} = \frac{x - (x + h)}{x(x + h)} = -\frac{h}{x(x + h)}$
> Divide by $h$: $-\frac{1}{x(x + h)} \to$ **$-\frac{1}{x^{2}}$**

> [!question] Example 4. Read the limit backwards
> $\lim_{h\to0} \frac{\sqrt{9 + h} - 3}{h}$ is some $f'(a)$. What are $f$ and a? Then find it.

> [!hint]- To find it
> Multiply top and bottom by $\sqrt{9 + h} + 3$.

> [!answer]- Check
> **$f(x) = \sqrt{x}$ and $a = 9$**, since $\sqrt{9} = 3$.
> $\frac{(9 + h) - 9}{h\left(\sqrt{9 + h} + 3\right)} = \frac{1}{\sqrt{9 + h} + 3} \to$ **$\frac{1}{6}$**

## Tangent lines

> [!question] Fill in the gaps
> A line needs a ______ and a ______ . For the tangent at $x = a$, those are ______ and ______ .

> [!answer]- Check
> **point**, **slope**, **$(a,\, f(a))$**, **$f'(a)$**. So: $y - f(a) = f'(a)(x - a)$

**Example 5 (worked).** Tangent to $f(x) = x^{2} - 4x$ at $x = 3$.

- Point: $f(3) = 9 - 12 = -3$
- Slope: $f'(3) = 2(3) - 4 = 2$
- Line: **$y + 3 = 2(x - 3)$**. *Stop there. On the exam you don't need to rearrange it.*

> [!question] Example 6
> Where on $f(x) = x^{2} - 4x$ is the tangent parallel to $y = 6x + 1$? Write that tangent line.

> [!answer]- Check
> Parallel means equal slopes: $2x - 4 = 6$, so $x = 5$. Point $(5,\, 5)$. Line: **$y - 5 = 6(x - 5)$**

## When there's no derivative

![[no-derivative.svg|Four ways to have no derivative at a point]]

> [!question] Fill in the gaps
> **Corner:** the slopes from the left and right are ______ .
> **Cusp:** the slopes go to ______ on one side and ______ on the other.
> **Vertical tangent:** both sides go to ______ .
> **Break:** the function isn't ______ there.

> [!answer]- Check
> **different numbers**; **$+\infty$** and **$-\infty$**; **the same infinity**; **continuous**

> [!why] Why can't there be a derivative at a jump?
> The slope is (change in height)/(tiny $h$). At a jump the change in height stays big while $h$ goes to 0. So the fraction explodes. To have a slope at all, the two points must first come *together*.

> [!key] Differentiable means continuous
> If $f'(a)$ exists, then $f$ is continuous at a.
> The other way round is **not** always true: a corner is continuous, with no derivative.

> [!question] Example 7
> What happens at $x = 0$? (a) $y = |x|$
> (b) $y = x^{2/3}$
> (c) $y = x^{1/3}$
> (d) $y = \frac{1}{x}$

> [!hint]- For (b) and (c)
> The slopes are $\frac{2}{3 \cdot x^{1/3}}$ and $\frac{1}{3 \cdot x^{2/3}}$. What *sign* is each, just left of 0?

> [!answer]- Check
> (a) **corner**, slopes $-1$ and 1. (b) **cusp**, $-\infty$ on the left and $+\infty$ on the right. (c) **vertical tangent**, $+\infty$ on both sides. (d) **break**.

**Example 8.** $f(x) = x^{2} + x$ for $x \le1$, and $ax + b$ for $x > 1$. Find $a$ and $b$ so $f$ is differentiable at 1.

> [!question] Fill in the gaps, then solve
> Two things must match at $x = 1$: the ______ and the ______ .

> [!answer]- Check
> **Heights** and **slopes**.
> Slopes: $2(1) + 1 = 3$, so **$a = 3$**. Heights: $2 = 3 + b$, so **$b = -1$**.

> [!mistake] What's missing?
> "The slopes match at $x = 1$, so $f$ is differentiable at $x = 1$."

> [!answer]- Check
> **Continuity.** Two pieces can be equally steep and still not meet. Check the heights first, and say so in your answer.

## More practice

> [!question] 1.
> Which limit is $f'(3)$ for $f(x) = x^4$?
> a) $\lim_{h\to0} \frac{h^4 - 81}{h}$
> b) $\lim_{h\to0} \frac{(3+h)^4}{h}$
> c) $\lim_{h\to3} \frac{(3+h)^4 - 81}{h}$
> d) $\lim_{h\to0} \frac{(3+h)^4 - 81}{h}$

> [!answer]- Check
> **d) $\lim_{h\to0} \frac{(3+h)^4 - 81}{h}$.** It's $\frac{f(3+h) - f(3)}{h}$ as $h \to 0$, and $f(3) = 81$. So without expanding, the answer's $4(27) = 108$.

> [!question] 2.
> Is $f(x) = |x - 2|$ differentiable at 2? Is it continuous there?

> [!answer]- Check
> Continuous: yes, both sides reach 0. **Not differentiable**: the slope is −1 on the left and 1 on the right, so there's a corner.

> [!question] 3.
> $f(2) = 5$ and $f(2.1) = 5.4$. Estimate $f'(2)$, and say what it means if $f$ is miles after $x$ hours.

> [!answer]- Check
> $\frac{0.4}{0.1} =$ **4 miles per hour**: about how fast it's going at hour 2.
=== Unit 2 Derivatives/Notes 2, Derivative Rules
> [!question] Warm up
> Write the definition of $f'(x)$ without looking.

> [!answer]- Check
> $\lim_{h\to0} \frac{f(x + h) - f(x)}{h}$

## The rules

From the definition, $x^{2}$ gives $2x$ and $x^{3}$ gives $3x^{2}$. The same steps work for any power.

> [!question] Fill in the gaps
> **Constant:** $(c)' =$ ______
> **Power:** $(x^{n})' =$ ______
> **Constant multiple:** $(c \cdot f)' =$ ______
> **Sum:** $(f + g)' =$ ______

> [!answer]- Check
> **$0$**; **$n \cdot x^{n-1}$**; **$c \cdot f'$**; **$f' + g'$**

**Why does the power come down?** $(x + h)^{4}$ is four brackets multiplied. To get exactly one $h$, take it from one of the **$4$** brackets and take $x$ from the other **$3$**. That gives $4x^{3}h$. Terms with more h's still have an $h$ after dividing, so they vanish.

## Where the power rule comes from

Take a square with side $x$. Its area is $x^{2}$. Make each side a tiny bit $h$ longer. You gain a strip along the top $(x \cdot h)$, another along the side $(x \cdot h)$ and a tiny corner $(h \cdot h)$. So the area grows by $2xh$, plus a corner too small to matter. For each unit of $h$, that's **$2x$**.

A cube gains three slabs, each $x^{2}$ in area: **$3x^{2}$**. The pattern goes on: $n$ strips of size $x^{n-1}$. So the rule isn't a trick with exponents. It counts the sides that are growing.

> [!why] Why is the derivative of a constant 0?
> A derivative is how fast something changes. A constant doesn't.

> [!key] Rewrite first
> The power rule only works on powers. Before anything else:
> $\sqrt{x} = x^{1/2}$
> ∛$x = x^{1/3}$
> $\frac{5}{x^{3}} = 5x^{-3}$
> split up $\frac{a + b}{x}$

## Finding derivatives

**Example 1 (worked).**

(a) $y = 5x^{4} - 3x^{2} + 8$
$y' =$ **$20x^{3} - 6x$**

(b) $y = \frac{2}{x^{3}} = 2x^{-3}$
$y' = -6x^{-4} =$ **$-\frac{6}{x^{4}}$**. *One less than $-3$ is $-4$.*

(c) $y = 6$∛$x = 6x^{1/3}$
$y' = 2x^{-2/3} =$ **$\frac{2}{x^{2/3}}$**

(d) $y = \frac{x^{3} - 4x}{x^{2}} = x - 4x^{-1}$
$y' = 1 + 4x^{-2} =$ **$1 + \frac{4}{x^{2}}$**

> [!question] Example 2
> (a) $y = \frac{x^{5}}{5} - 2x + \pi^{2}$
> (b) $y = 4\sqrt{x} - \frac{1}{2x}$
> (c) $y = (2x - 3)^{2}$
> (d) $y = x^{2} \cdot\sqrt{x}$

> [!hint]- Rewrite each one
> (a) $\pi^{2}$ is just a number.
> (b) $\frac{1}{2x}$ is $\frac{1}{2} \cdot x^{-1}$. (c) Multiply it out. (d) Add the powers.

> [!answer]- Check
> (a) **$x^{4} - 2$**
> (b) **$\frac{2}{\sqrt{x}} + \frac{1}{2x^{2}}$**
> (c) $4x^{2} - 12x + 9 \to$ **$8x - 12$**
> (d) $x^{5/2} \to$ **$\frac{5}{2} \cdot x^{3/2}$**

## Horizontal tangents

At the top of a hill, you're neither going up nor down. The tangent is flat, so its slope is 0. That's why *derivative $= 0$* is how you hunt for tops and bottoms.

> [!question] Example 3
> Find the *points* where $y = 2x^{3} - 3x^{2} - 12x + 5$ has a horizontal tangent.

> [!hint]- Horizontal means...
> slope 0. Solve $y' = 0$, then find each $y$ from the *original* equation.

> [!answer]- Check
> $y' = 6x^{2} - 6x - 12 = 6(x - 2)(x + 1) = 0$, so $x = 2$ and $x = -1$.
> Points: **$(2,\, -15)$ and $(-1,\, 12)$**

## Higher derivatives

The derivative of $f'$ is the **second derivative**, $f''$ or $\frac{d^{2}y}{dx^{2}}$.

> [!question] Example 4
> $y = x^{4} - 2x^{3} + 5x$. Find $y'$, $y''$ and y‴.

> [!answer]- Check
> $y' = 4x^{3} - 6x^{2} + 5 \cdot y'' = 12x^{2} - 12x \cdot y''' = 24x - 12$

## Motion on a line

> [!question] Fill in the gaps
> Velocity is the derivative of ______ . Acceleration is the derivative of ______ .
> Speed is the ______ of velocity.
> The object speeds up when velocity and acceleration have ______ signs.

> [!answer]- Check
> **position**; **velocity**; **absolute value**; **the same**

**Example 5.** $s(t) = t^{3} - 6t^{2} + 9t$, in meters, for $t \ge0$ seconds.

> [!question] Do each part
> (a) Find $v(t)$ and $a(t)$.
> (b) When is the object at rest?
> (c) Which way is it moving at $t = 2$? Give a reason.
> (d) At $t = 2.5$, is it speeding up or slowing down? Give a reason.

> [!answer]- Check
> (a) **$v = 3t^{2} - 12t + 9$** and **$a = 6t - 12$**
> (b) $3(t - 1)(t - 3) = 0 \to$ **$t = 1$ and $t = 3$ seconds**
> (c) **Left**, because $v(2) = -3$ is negative.
> (d) **Slowing down**, because $v(2.5) = -2.25$ and $a(2.5) = 3$ have *opposite signs*.

The reason is worth points of its own. "Slowing down" with no reason gets no credit.

## A table instead of a formula

$W(t)$ is the water in a leaking tank, in liters, after $t$ minutes.

| $t$ | 0 | 4 | 10 | 12 |
|---|---|---|---|---|
| $W$ | 80 | 68 | 41 | 35 |

> [!question] Example 6
> (a) Estimate $W'(7)$. Show the work, with units.
> (b) Say what it means in one sentence.

> [!answer]- Check
> (a) $\frac{41 - 68}{10 - 4} =$ **$-4.5$ liters per minute**
> (b) "**At $t = 7$ minutes**, the **amount of water** is **decreasing** at about **4.5 liters per minute**." Say when, what, which way, and how fast.

> [!mistake] What went wrong?
> "The derivative of $3^{x}$ is $x \cdot3^{x-1}$."

> [!answer]- Check
> The power rule needs the variable in the **base**, like $x^{3}$. Here it's in the **exponent**. That's a different rule, in Notes 4.

## More practice

> [!question] 1.
> Differentiate $y = \frac{4}{x^3} + 6\sqrt{x}$.

> [!answer]- Check
> Write powers first: $4x^{-3} + 6x^{1/2}$. Then $y' = -12x^{-4} + 3x^{-1/2} =$ **$-\frac{12}{x^4} + \frac{3}{\sqrt{x}}$**

> [!question] 2.
> Find the tangent line to $y = x^3 - 4x$ at $x = 2$.

> [!answer]- Check
> $y(2) = 0$, and $y' = 3x^2 - 4 = 8$. So **$y = 8(x - 2)$**.

> [!question] 3.
> Where does $y = x^3 - 3x^2 - 9x$ have a horizontal tangent?
> a) $x = 3$ only
> b) $x = -1$ and $x = 3$
> c) $x = 1$ and $x = -3$
> d) $x = 0$ only

> [!answer]- Check
> **b) $x = -1$ and $x = 3$.** $y' = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$, which is 0 at both.
=== Unit 2 Derivatives/Notes 3, Product and Quotient Rules
> [!question] Warm up
> Differentiate $7x^{4} - \frac{3}{x}$.

> [!answer]- Check
> $28x^{3} + \frac{3}{x^{2}}$

## The product rule

Can you just multiply the two derivatives? **Test it** on $x \cdot x^{2}$, which is $x^{3}$.

> [!question] Fill in the gaps
> The true derivative of $x^{3}$ is ______ . Multiplying the derivatives gives $1 \cdot2x =$ ______ . So the idea is ______ .

> [!answer]- Check
> **$3x^{2}$**, **$2x$**, **wrong**.

Here's what really happens. A rectangle has sides $f$ and $g$, and both grow a little:

You might guess that the derivative of a product is the product of the derivatives. Test it: $x \cdot x$ is $x^{2}$, whose derivative is $2x$. But $1 \cdot1 = 1$. So the guess is wrong. Look at the picture to see why. A rectangle with sides $f$ and $g$ grows in **two** places at once: a strip because $f$ got bigger (that strip is $g$ long), and a strip because $g$ did ($f$ long).

![[product-strips.svg|Two strips of new area, and a corner too small to matter]]

> [!key] Product rule
> $(f \cdot g)' =$ **$f' \cdot g + f \cdot g'$**
> One strip for each side that grows.

**Example 1 (worked).** $y = (2x^{3} - 1)(x^{2} + 4)$

- $f = 2x^{3} - 1$ and $f' = 6x^{2}$
- $g = x^{2} + 4$ and $g' = 2x$
- $y' =$ **$6x^{2}(x^{2} + 4) + (2x^{3} - 1)(2x)$**

> [!question] Example 2
> $y = \sqrt{x} \cdot(x^{2} - 6)$

> [!answer]- Check
> **$\frac{x^{2} - 6}{2\sqrt{x}} + \sqrt{x} \cdot(2x)$**. You can leave it like that.

## The quotient rule

If $q = \frac{f}{g}$, then $q \cdot g = f$. Use the product rule on that and solve for $q'$:

> [!why] Where does the minus sign come from?
> If the top grows, the fraction grows. If the **bottom** grows, the fraction gets *smaller*, since you're sharing among more. So the bottom's change counts against you. And the order matters: top's derivative first.

> [!key] Quotient rule
> $\left(\frac{f}{g}\right)$′ $=$ **$\frac{f' \cdot g - f \cdot g'}{g^{2}}$**
> The order matters, because of the minus.

**Example 3 (worked).** $y = \frac{3x - 1}{x^{2} + 2}$

- $f = 3x - 1$ and $f' = 3$
- $g = x^{2} + 2$ and $g' = 2x$
- $y' =$ [3**(**$x^{2} + 2$**)** − **(**$3x - 1$**)**$(2x)$] / $(x^{2} + 2)^{2}$
- Top: $3x^{2} + 6 - 6x^{2} + 2x$, so $y' =$ **$\frac{-3x^{2} + 2x + 6}{(x^{2} + 2)^{2}}$**

*Those brackets are where most points are lost. The minus has to reach both terms.*

> [!question] Example 4
> (a) $y = \frac{x}{x + 1}$
> (b) $y = \frac{x^{2}}{2x - 5}$

> [!answer]- Check
> (a) $\frac{(x + 1) - x}{(x + 1)^{2}} =$ **$\frac{1}{(x + 1)^{2}}$**
> (b) $\frac{2x(2x - 5) - x^{2} \cdot2}{(2x - 5)^{2}} =$ **$\frac{2x^{2} - 10x}{(2x - 5)^{2}}$**

> [!question] Example 5
> Find the tangent line to $y = \frac{x^{2} + 2}{x - 1}$ at $x = 2$.

> [!answer]- Check
> Point: $y = \frac{6}{1} = 6$.
> Slope: $\frac{2x(x - 1) - (x^{2} + 2)}{(x - 1)^{2}}$ at $x = 2$ is $\frac{4 - 6}{1} = -2$.
> Line: **$y - 6 = -2(x - 2)$**

## Do you even need a rule?

> [!question] Sort these: power rule, product rule or quotient rule?
> (a) $\frac{5}{x^{2}}$
> (b) $\frac{x^{2} + 1}{x}$
> (c) $\frac{x}{x^{2} + 1}$
> (d) $(x + 2)(x - 2)$
> (e) $x^{2} \cdot e^{x}$

> [!answer]- Check
> (a) **Power:** $5x^{-2}$. (b) **Power:** split into $x + x^{-1}$. (c) **Quotient.** You can't split a sum on the *bottom*. (d) **Power:** it's $x^{2} - 4$. (e) **Product.**

## From a table

No formulas this time. It's one of the most common AP questions.

| $x$ | $f$ | $f'$ | $g$ | $g'$ |
|---|---|---|---|---|
| 2 | 3 | $-2$ | 4 | 5 |

**Example 6, part (a) worked.** $h = f \cdot g$. Find $h'(2)$.

- Rule in letters: $h' = f'g$ + fg′
- Then numbers: $(-2)(4) + (3)(5) =$ **$7$**

> [!question] Parts (b), (c) and (d)
> (b) $k = \frac{f}{g}$. Find $k'(2)$.
> (c) $m = x^{2} \cdot f$. Find $m'(2)$.
> (d) $n = \frac{f}{x}$. Find $n'(2)$.

> [!hint]- For (c) and (d)
> $x^{2}$ and $x$ are functions too. At $x = 2$, $x^{2}$ is 4 and its derivative $2x$ is 4.

> [!answer]- Check
> (b) $\frac{(-2)(4) - (3)(5)}{4^{2}} =$ **$-\frac{23}{16}$**
> (c) $2x \cdot f + x^{2} \cdot f' = 4(3) + 4(-2) =$ **$4$**
> (d) $\frac{f' \cdot x - f \cdot1}{x^{2}} = \frac{-4 - 3}{4} =$ **$-\frac{7}{4}$**

## More practice

> [!question] 1.
> $f(1) = 2$, $f'(1) = 3$, $g(1) = 4$, $g'(1) = -1$. Find $(fg)'(1)$ and $\left(\frac{f}{g}\right)'(1)$.

> [!answer]- Check
> $(fg)' = 3(4) + 2(-1) =$ **10**.
> $\left(\frac{f}{g}\right)' = \frac{3(4) - 2(-1)}{4^2} = \frac{14}{16} =$ **$\frac{7}{8}$**

> [!question] 2.
> Differentiate $y = \frac{x}{x^2 + 1}$, and find where the slope is 0.

> [!answer]- Check
> $y' = \frac{(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}$. Zero at **$x = \pm1$**.

> [!question] 3.
> The derivative of $x^2e^x$ is
> a) $2x + e^x$
> b) $2xe^x$
> c) $xe^x(x + 2)$
> d) $x^2e^x$

> [!answer]- Check
> **c) $xe^x(x + 2)$.** $2xe^x + x^2e^x$, and $xe^x$ comes out. The product's derivative isn't the product of the derivatives.
=== Unit 2 Derivatives/Notes 4, Trig, Exponentials and Logs
> [!question] Warm up
> If $f(1) = 2$, $f'(1) = 5$, $g(1) = 3$ and $g'(1) = -1$, find $(f \cdot g)'(1)$.

> [!answer]- Check
> $5 \cdot3 + 2 \cdot(-1) =$ **$13$**

## Sine and cosine

Follow the sine curve and write down only its *slope*. At 0 it climbs as steeply as it ever does: 1. At the top of the wave it's flat: 0. Going down through the middle: $-1$. At the bottom: 0. Now plot those numbers: 1, 0, $-1$, 0, 1. That's the **cosine**. Do the same to cosine, and you get sine upside down.

![[sine-slopes.svg|Top: sin x with its slope marked. Bottom: those slopes, plotted.]]

> [!question] Fill in the gaps
> The slopes of $\sin x$ go 1, 0, $-1$, 0, 1. That's the graph of ______ .
> Just after $x = 0$, $\cos x$ is going ______ , so its derivative needs a ______ sign.

> [!answer]- Check
> **$\cos x$**; **down**; **minus**

> [!key] Learn these six
> $(\sin x)' = \cos x$
> $(\cos x)' = -\sin x$
> $(\tan x)' = \sec^{2} x$
> $(\cot x)' = -\csc^{2} x$
> $(\sec x)' = \sec x \tan x$
> $(\csc x)' = -\csc x \cot x$
> The ones that start with **$c$** have the minus.

> [!question] Example 1. Show where $\tan$ comes from
> Use the quotient rule on $\frac{\sin x}{\cos x}$.

> [!answer]- Check
> $\frac{\cos x \cdot\cos x - \sin x \cdot(-\sin x)}{\cos^{2} x} = \frac{\cos^{2} x + \sin^{2} x}{\cos^{2} x} = \frac{1}{\cos^{2} x} =$ **$\sec^{2} x$**

## Exponentials and logs

The definition on $a^{x}$ gives $a^{x}$ · $\frac{a^{h} - 1}{h}$. The second part has no $x$, so it's just a number:

| Base | That number |
|---|---|
| 2 | 0.693 |
| **$e = 2.718\dots$** | **$1$** |
| 3 | 1.099 |

> [!question] Fill in the gaps
> For base e, the slope always equals the ______ . For any other base, multiply by ______ .

> [!answer]- Check
> **height**; **$\ln a$**. ($\ln2 = 0.693$ and $\ln3 = 1.099$.)

> [!why] What's so special about e?
> A population that doubles every day grows faster the bigger it is: its *growth rate is proportional to its size*. For $2^{x}$, the slope is 0.69 times the height. For $3^{x}$, 1.10 times. Somewhere between is a base where the slope **equals** the height. That number is $e = 2.718\dots$ So $e^{x}$ is its own derivative. It wasn't luck: e was *chosen* for that.

> [!why] Why is the derivative of $\ln x$ equal to $\frac{1}{x}$?
> $\ln x$ asks "what power of e gives $x$?" It's $e^{x}$ with the axes swapped, so its slope is the other one's, turned upside down. On $e^{x}$, the slope at height $x$ is $x$. So on $\ln x$, it's $\frac{1}{x}$.

> [!key] And these four
> $(e^{x})' = e^{x}$
> $(a^{x})' = a^{x} \cdot\ln a$
> $(\ln x)' = \frac{1}{x}$
> (log_a $x$)′ $= \frac{1}{x \cdot\ln a}$

## Finding derivatives

**Example 2 (worked).** $y = 4 \cos x - 3e^{x} + 2 \ln x$

$y' =$ **$-4 \sin x - 3e^{x} + \frac{2}{x}$**

> [!question] Example 3
> (a) $y = x^{2} \cdot\sin x$
> (b) $y = \frac{e^{x}}{x}$
> (c) $y = x \cdot\ln x$
> (d) $y = 5^{x} + x^{5}$
> (e) $y = \sec x \cdot\tan x$

> [!answer]- Check
> (a) **$2x \sin x + x^{2} \cos x$**
> (b) $\frac{e^{x} \cdot x - e^{x}}{x^{2}} =$ **$\frac{e^{x}(x - 1)}{x^{2}}$**
> (c) $1 \cdot\ln x + x \cdot\frac{1}{x} =$ **$\ln x + 1$**
> (d) **$5^{x} \ln5 + 5x^{4}$**. Two different rules!
> (e) **$\sec x \tan^{2} x + \sec^{3} x$**

> [!question] Example 4
> Where on $[0,\, 2\pi]$ does $y = x + 2 \cos x$ have a horizontal tangent?

> [!answer]- Check
> $1 - 2 \sin x = 0 \to\sin x = \frac{1}{2} \to$ **$x = \frac{\pi}{6}$ and $\frac{5\pi}{6}$**

> [!question] Example 5
> Find the tangent line to $y = x \cdot e^{x}$ at $x = 1$.

> [!answer]- Check
> Point $(1,\, e)$. $y' = e^{x} + x \cdot e^{x}$, so the slope is $2e$. Line: **$y - e = 2e(x - 1)$**

> [!question] Example 6. Limits in disguise
> (a) $\lim_{h\to0} \frac{e^{2 + h} - e^{2}}{h}$
> (b) $\lim_{h\to0} \frac{\cos\left(\dfrac{\pi}{2} + h\right)}{h}$

> [!hint]- For (b)
> $\cos\left(\frac{\pi}{2}\right) = 0$, so "$-0$" is hiding on the top.

> [!answer]- Check
> (a) $f = e^{x}$ at 2: **$e^{2}$**. (b) $f = \cos x$ at $\frac{\pi}{2}$: $-\sin\left(\frac{\pi}{2}\right) =$ **$-1$**

> [!question] Example 7
> Find the 49th derivative of $\sin x$.

> [!hint]- Don't do 49 of them
> Do five and look for the pattern.

> [!answer]- Check
> $\sin\to\cos\to-\sin\to-\cos\to$ sin. It repeats every **$4$**. $49 = 4 \cdot12 + 1$, so it's the same as the first: **$\cos x$**

> [!warning] Not yet
> $\sin(2x)$, $e^{3x}$ and $\ln(x^{2})$ have something *inside*. These rules alone give the wrong answer. They need the chain rule, in Unit 3.

## More practice

> [!question] 1.
> Differentiate $y = 3\sin x - 2\ln x + e^x$.

> [!answer]- Check
> **$3\cos x - \frac{2}{x} + e^x$**

> [!question] 2.
> The derivative of $\tan x$ at $\frac{\pi}{4}$ is
> a) $\frac{1}{2}$
> b) $1$
> c) $2$
> d) $\sqrt{2}$

> [!answer]- Check
> **c) $2$.** It's $\sec^2 x$, and $\cos^2\frac{\pi}{4} = \frac{1}{2}$.

> [!question] 3.
> Find $\lim_{h\to0} \frac{\cos(\pi + h) + 1}{h}$ without working out the limit.

> [!answer]- Check
> It's the derivative of $\cos x$ at $\pi$, since $\cos\pi = -1$. So $-\sin\pi =$ **0**.
=== Unit 2 Derivatives/Practice 1, Finding Derivatives
**No calculator.** Do all twelve on paper, then check. Aim for under 20 minutes. If you miss one, the answer says where to look.

> [!question] 1.
> $y = 7x^{3} - x + 4$

> [!answer]- Check
> **$21x^{2} - 1$** (Notes 2)

> [!question] 2.
> $y = \frac{3}{x^{2}} + 2\sqrt{x}$

> [!answer]- Check
> **$-\frac{6}{x^{3}} + \frac{1}{\sqrt{x}}$** (Notes 2, rewrite first)

> [!question] 3.
> $y = (x - 2)(x + 5)$

> [!answer]- Check
> $x^{2} + 3x - 10 \to$ **$2x + 3$** (Notes 2)

> [!question] 4.
> $y = \frac{4x^{3} - x^{2}}{x}$

> [!answer]- Check
> $4x^{2} - x \to$ **$8x - 1$** (Notes 3, do you need a rule?)

> [!question] 5.
> $y = x^{3} \cdot e^{x}$

> [!answer]- Check
> **$3x^{2} \cdot e^{x} + x^{3} \cdot e^{x}$** (Notes 3)

> [!question] 6.
> $y = \frac{1 - x}{1 + x}$

> [!answer]- Check
> $\frac{-(1 + x) - (1 - x)}{(1 + x)^{2}} =$ **$-\frac{2}{(1 + x)^{2}}$**. Got 0 or $-2x$ on top? Look at your brackets.

> [!question] 7.
> $y = \sin x \cdot\cos x$

> [!answer]- Check
> **$\cos^{2} x - \sin^{2} x$** (Notes 4)

> [!question] 8.
> $y = \frac{\ln x}{x^{2}}$

> [!answer]- Check
> $\frac{\dfrac{1}{x} \cdot x^{2} - \ln x \cdot2x}{x^{4}} = \frac{x - 2x \ln x}{x^{4}} =$ **$\frac{1 - 2 \ln x}{x^{3}}$**

> [!question] 9.
> $y = \frac{\tan x}{x}$

> [!answer]- Check
> **$\frac{x \cdot\sec^{2} x - \tan x}{x^{2}}$**

> [!question] 10.
> $y = x \cdot2^{x}$

> [!answer]- Check
> **$2^{x} + x \cdot2^{x} \cdot\ln2$** (Notes 4)

> [!question] 11.
> Find $y''$ if $y = x \cdot\sin x$.

> [!answer]- Check
> $y' = \sin x + x \cos x$. $y'' = \cos x + \cos x - x \sin x =$ **$2 \cos x - x \sin x$**

> [!question] 12. Three things multiplied
> $y = x^{2} \cdot e^{x} \cdot\sin x$

> [!hint]- Think of a box
> Three sides grow, one at a time.

> [!answer]- Check
> **$2x \cdot e^{x} \sin x + x^{2} \cdot e^{x} \sin x + x^{2} \cdot e^{x} \cos x$**

**10 or more right:** go to Practice 2. **Fewer:** do the ones you missed again tomorrow, without looking.
=== Unit 2 Derivatives/Practice 2, Tables, Reasons and Graphs
The questions here are about *understanding*. Write full reasons, because that's where the points are.

## Part A: from a table

| $x$ | $f$ | $f'$ | $g$ | $g'$ |
|---|---|---|---|---|
| 1 | 2 | 3 | $-1$ | 4 |
| 3 | 5 | $-2$ | 2 | 1 |

> [!question] 1.
> $h = f \cdot g$. Find $h'(1)$.

> [!answer]- Check
> $3(-1) + 2(4) =$ **$5$**

> [!question] 2.
> $k = \frac{g}{f}$. Find $k'(3)$.

> [!answer]- Check
> $\frac{g'f - g \cdot f'}{f^{2}} = \frac{1 \cdot5 - 2 \cdot(-2)}{25} =$ **$\frac{9}{25}$**. Here *$g$* is on top.

> [!question] 3.
> $p = f + x \cdot g$. Find $p'(3)$.

> [!answer]- Check
> $f' + (1 \cdot g + x \cdot g') = -2 + 2 + 3 \cdot1 =$ **$3$**

> [!question] 4.
> Use the tangent line to $f$ at $x = 3$ to estimate $f(3.1)$.

> [!answer]- Check
> $y = 5 - 2(x - 3)$, so $f(3.1) \approx5 - 0.2 =$ **$4.8$**

## Part $B$: true or false? Explain.

> [!question] 5.
> If $f$ is continuous at 2, then $f$ is differentiable at 2.

> [!answer]- Check
> **False.** $|x - 2|$ is continuous at 2 but has a corner there.

> [!question] 6.
> If $f'(2)$ exists, then $\lim_{x\to2} f(x) = f(2)$.

> [!answer]- Check
> **True.** Differentiable means continuous, and that limit is what continuous means.

> [!question] 7.
> If $f'(x) = g'(x)$ for every $x$, then $f = g$.

> [!answer]- Check
> **False.** $x^{2}$ and $x^{2} + 5$ have the same derivative. They can differ by a constant.

> [!question] 8.
> If $f$ has a vertical tangent at a, then $f$ isn't continuous at a.

> [!answer]- Check
> **False.** ∛$x$ has a vertical tangent at 0 and is continuous there.

## Part $C$: corners and joins

> [!question] 9.
> $f(x) = |x - 1| + x^{2}$. Is it differentiable at $x = 1$? Give a reason.

> [!hint]- Get rid of the bars
> For $x < 1$, $|x - 1| = 1 - x$.

> [!answer]- Check
> **No.** From the left the slope is $-1 + 2 = 1$. From the right it's $1 + 2 = 3$. They're different, so there's a **corner**.

> [!question] 10.
> $f(x) = x^{3}$ for $x \le2$, and $kx^{2} + c$ for $x > 2$. Find $k$ and $c$ so $f$ is differentiable at 2.

> [!answer]- Check
> Slopes: $12 = 4k$, so **$k = 3$**. Heights: $8 = 12 + c$, so **$c = -4$**.

## Part $D$: in words

> [!question] 11.
> $C(x)$ is the cost, in dollars, of making $x$ kilograms of soap. Explain $C'(50) = 4$.

> [!answer]- Check
> "When 50 kg have been made, the cost is **increasing by about 4 dollars per kilogram**." It's *not* the cost of 50 kg, and it's not the average cost.

> [!question] 12.
> A plant's height $H$, in cm, on day $t$:
> $H(0) = 3$, $H(2) = 7$, $H(5) = 16$, $H(9) = 20$. Estimate $H'(4)$, with units.

> [!answer]- Check
> 4 lies between 2 and 5: $\frac{16 - 7}{5 - 2} =$ **3 cm per day**
=== Unit 2 Derivatives/Quiz, 20 Points
**25 minutes. No calculator. Close your notes.** Write your work as if someone will mark it. Then mark it yourself with [[Quiz Solutions]], point by point.

**1.** (2 points each) Find the derivative.

(a) $y = 6x^{3} - \frac{2}{x}$

(b) $y = x^{4} \cdot\ln x$

(c) $y = \frac{e^{x}}{x + 2}$

(d) $y = 3 \sec x - \pi$

**2.** (3 points) Use the **definition** of the derivative to find $f'(x)$ for $f(x) = 2x^{2} - x$.

**3.** (3 points) Find the equation of the tangent line to $y = x + \sin x$ at $x = \pi$.

**4.** (3 points) $f(x) = ax^{2} + 1$ for $x \le1$, and $4x + b$ for $x > 1$. Find $a$ and $b$ so that $f$ is differentiable at $x = 1$.

**5.** (3 points) A particle moves on a line with position $s(t) = t^{3} - 9t^{2} + 24t$ for $t \ge0$.

(a) When is the particle at rest?

(b) At $t = 2.5$, is it speeding up or slowing down? Give a reason.
=== Unit 2 Derivatives/Quiz Solutions
Only give yourself a point if it's *on your paper*. "I knew that" doesn't count on the real exam either.

## Question 1 (8 points)

(a) **$18x^{2} + \frac{2}{x^{2}}$**
- 1 point for each term

(b) **$4x^{3} \cdot\ln x + x^{3}$**
- 1 point for using the product rule
- 1 point for the answer. $x^{4} \cdot\frac{1}{x}$ is fine for the second term.

(c) $\frac{e^{x}(x + 2) - e^{x}}{(x + 2)^{2}} =$ **$\frac{e^{x}(x + 1)}{(x + 2)^{2}}$**
- 1 point for using the quotient rule
- 1 point for the answer. You don't have to simplify.

(d) **$3 \sec x \tan x$**
- 1 point for $\sec x \tan x$
- 1 point for $\pi$ becoming 0

## Question 2 (3 points)

- 1 point: $\frac{2(x + h)^{2} - (x + h) - (2x^{2} - x)}{h}$
- 1 point: simplifies to $4x + 2h - 1$
- 1 point: $h \to0$ gives **$4x - 1$**

*Used the power rule? That's 0 points, even with the right answer. It said "definition".*

## Question 3 (3 points)

- 1 point: the point is $(\pi,\, \pi)$, since $\sin\pi= 0$
- 1 point: $y' = 1 + \cos x$, which is $1 - 1 = 0$ at $\pi$
- 1 point: the line is **$y = \pi$**

## Question 4 (3 points)

- 1 point: slopes match, $2a = 4$
- 1 point: heights match, a $+1 = 4 + b$
- 1 point: **$a = 2$ and $b = -1$**

## Question 5 (3 points)

(a) $v = 3t^{2} - 18t + 24 = 3(t - 2)(t - 4)$
- 1 point: **$t = 2$ and $t = 4$**

(b) $v(2.5) = -2.25$ and $a(2.5) = 6(2.5) - 18 = -3$
- 1 point: finding both signs
- 1 point: **speeding up, because velocity and acceleration have the same sign**

## Your score

| Points | What to do |
|---|---|
| 18 to 20 | On to Unit 3 |
| 14 to 17 | Redo the questions you lost points on, tomorrow |
| 0 to 13 | Go back to the Examples. Cover the answers and do them again |

**Look at *how* you lost points.** A wrong rule means more practice. A missing reason or bracket means slowing down.
=== Unit 2 Derivatives/One-Page Summary
For looking things up, after the notes.

| $f$ | $f'$ |
|---|---|
| $x^{n}$ | $n \cdot x^{n-1}$ |
| constant | 0 |
| $e^{x}$ | $e^{x}$ |
| $a^{x}$ | $a^{x} \cdot\ln a$ |
| $\ln x$ | $\frac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\sec^{2} x$ |
| $\cot x$ | $-\csc^{2} x$ |
| $\sec x$ | $\sec x \tan x$ |
| $\csc x$ | $-\csc x \cot x$ |

**Pattern:** the ones that start with "$c$" have a minus sign.

## Product rule

$(f \cdot g)' =$ **$f' \cdot g + f \cdot g'$**

> $(x^{2} \cdot\sin x)' = 2x \cdot\sin x + x^{2} \cdot\cos x$

## Quotient rule

$\left(\frac{f}{g}\right)$′ $=$ **$\frac{f' \cdot g - f \cdot g'}{g^{2}}$** ("low $d$-high minus high $d$-low, over low squared")

> $\frac{x}{x + 1}$′ $= \frac{1 \cdot(x + 1) - x \cdot1}{(x + 1)^{2}} =$ **$\frac{1}{(x + 1)^{2}}$**

## Rewrite before you differentiate

- $\sqrt{x} = x^{1/2}$, so the derivative is $\frac{1}{2\sqrt{x}}$
- $\frac{5}{x^{3}} = 5x^{-3}$, so the derivative is $-15x^{-4}$
- $\frac{x^{2} + 1}{x} = x + x^{-1}$. No quotient rule needed!

## With a table instead of a formula

> $f(3) = 2$, $f'(3) = 5$, $g(3) = -1$, $g'(3) = 4$. Find (fg)′(3).
> $f'g$ + fg′ $= 5(-1) + 2(4) =$ **$3$**

These come up every year. Write the rule first, then the numbers.
=== Unit 2 Derivatives/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\frac{d}{dx}(3x^4 - 2\sqrt{x}) =$
   a) $12x^3 - \frac{2}{\sqrt{x}}$
   b) $12x^3 - \sqrt{x}$
   c) $12x^3 - \frac{1}{\sqrt{x}}$
   d) $7x^3 - \frac{1}{\sqrt{x}}$

> [!answer]- Check
> **c) $12x^3 - \frac{1}{\sqrt{x}}$.** $2x^{1/2}$ gives $x^{-1/2}$.

2. $\frac{d}{dx}(x^2\sin x) =$
   a) $2x\sin x + x^2\cos x$
   b) $2x\cos x$
   c) $x^2\cos x$
   d) $2x\sin x - x^2\cos x$

> [!answer]- Check
> **a) $2x\sin x + x^2\cos x$.** The product rule.

3. $f(2) = 3$, $f'(2) = 5$, $g(2) = 4$, $g'(2) = -1$. $(fg)'(2) =$
   a) $-5$
   b) $12$
   c) $17$
   d) $23$

> [!answer]- Check
> **c) $17$.** $5(4) + 3(-1)$.

4. With the same numbers, $\left(\frac{f}{g}\right)'(2) =$
   a) $\frac{17}{16}$
   b) $\frac{23}{4}$
   c) $-5$
   d) $\frac{23}{16}$

> [!answer]- Check
> **d) $\frac{23}{16}$.** $\frac{5(4) - 3(-1)}{16}$.

5. $\frac{d}{dx}\tan x =$
   a) $\sec^2x$
   b) $-\sec^2x$
   c) $\cot x$
   d) $\sec x\tan x$

> [!answer]- Check
> **a) $\sec^2x$.** From the quotient rule on $\frac{\sin x}{\cos x}$.

6. $\lim_{h\to0}\frac{\cos(\pi + h) - \cos\pi}{h} =$
   a) $-1$
   b) does not exist
   c) $0$
   d) $1$

> [!answer]- Check
> **c) $0$.** It's the derivative of cosine at $\pi$: $-\sin\pi$.

7. The tangent to $y = e^x$ at $x = 0$ is
   a) $y = x - 1$
   b) $y = x + 1$
   c) $y = x$
   d) $y = ex$

> [!answer]- Check
> **b) $y = x + 1$.** Height 1, slope 1.

8. $f(x) = |x - 2|$ at $x = 2$ is
   a) continuous, but not differentiable
   b) differentiable
   c) differentiable, but not continuous
   d) neither

> [!answer]- Check
> **a) continuous, but not differentiable.** It has a corner.

9. $f$ is differentiable at $a$. Which must be true?
   a) $f'(a) = 0$
   b) $f$ is continuous at $a$
   c) $f'$ is continuous at $a$
   d) $f$ has a maximum or minimum at $a$

> [!answer]- Check
> **b) $f$ is continuous at $a$.** Differentiable always means continuous, but not the other way round.

10. A table gives $f(3) = 10$ and $f(5) = 16$. The best estimate of $f'(4)$ is
   a) $13$
   b) $3$
   c) $6$
   d) $\frac{1}{3}$

> [!answer]- Check
> **b) $3$.** The slope between the nearest points.

## Free response, 9 points

Let $f(x) = x^3 - 3x^2 + 2$. (a) Find $f'(1)$ from the *definition* of the derivative. (b) Find the tangent line at $x = 1$. (c) Where is the tangent horizontal? (d) Let $g(x) = e^xf(x)$. Find $g'(0)$. (e) Is there a tangent to $f$ with slope $-4$? Justify.

## Solution

> [!answer]- Free response, scored
> **(a)** $\lim_{h\to0}\frac{(1+h)^3 - 3(1+h)^2 + 2 - 0}{h}$ **[1]** $= \lim\frac{-3h + h^3}{h}$ **[1]** $= -3$ **[1]**
> **(b)** $f(1) = 0$: $y = -3(x - 1)$ **[1]**
> **(c)** $3x^2 - 6x = 0$ **[1]** at $x = 0$ and $x = 2$ **[1]**
> **(d)** $g' = e^xf + e^xf'$ **[1]**, so $g'(0) = 2 + 0 =$ **2** **[1]**
> **(e)** $3x^2 - 6x + 4 = 0$ has $36 - 48 < 0$, so **no**. The smallest slope is $-3$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 3 Chain, Inverse and Implicit/Notes 1, The Chain Rule
> [!question] Warm up
> Multiply out $(3x + 1)^{2}$ and differentiate it.

> [!answer]- Check
> $9x^{2} + 6x + 1 \to$ **$18x + 6$**. Keep that answer. You'll need it in a moment.

## Why there's an extra piece

The power rule alone would give $2(3x + 1) = 6x + 2$. The truth is $18x + 6$, which is **3 times** as much.

> [!question] Think
> Where does the 3 come from?

> [!answer]- Check
> From the inside. When $x$ grows by a little, $3x + 1$ grows **three times** as much, so everything after it changes three times as fast.

Think of gears. If gear A turns gear B 3 times as fast, and $B$ turns C 2 times as fast, then A turns C 6 times as fast. **Rates multiply.**

**Think of gears.** Turn the first gear once, and the second turns 3 times. Turn the second once, and the third turns 2 times. So one turn of the first gives $3 \times2 =$ **$6$** turns of the third. The rates *multiply*.

In $\sin(3x)$, the inside changes 3 times as fast as $x$. So the sine runs through its ups and downs 3 times as fast, and its slopes are 3 times as steep. Leaving out the inside's derivative is forgetting that first gear.

> [!key] Chain rule
> $[f(g(x))]' =$ **$f'(g(x)) \cdot g'(x)$**
> Derivative of the outside with the inside *left alone*, times the derivative of the inside.
> Or: $\frac{dy}{dx} = \frac{dy}{du} \cdot\frac{du}{dx}$

**Example 1 (worked).** $y = (x^{2} - 5)^{4}$

- Outside: $()^{4}$. Inside: $x^{2} - 5$.
- $y' = 4(x^{2} - 5)^{3} \cdot2x =$ **$8x(x^{2} - 5)^{3}$**

> [!question] Example 2. Name the outside and the inside first
> (a) $y = \sin(4x)$
> (b) $y = e^{x^{2} + 3x}$
> (c) $y = \ln(7x - 2)$
> (d) $y = \sqrt{1 + x^{3}}$
> (e) $y = \tan^{2} x$

> [!hint]- For (e)
> $\tan^{2} x$ means $(\tan x)^{2}$. So what's the outside?

> [!answer]- Check
> (a) **$4 \cos(4x)$**
> (b) **$(2x + 3) \cdot e^{x^{2} + 3x}$**
> (c) **$\frac{7}{7x - 2}$**
> (d) **$\frac{3x^{2}}{2\sqrt{1 + x^{3}}}$**
> (e) **$2 \tan x \cdot\sec^{2} x$**

> [!key] Shortcuts worth knowing
> $(e^{u})' = e^{u} \cdot u'$
> $(\ln u)' = \frac{u'}{u}$
> $(\sin u)' = \cos u \cdot u'$

## Three layers

**Example 3 (worked).** $y = \cos^{3}(2x)$, which is $[\cos(2x)]^{3}$

1. Outside, the cube: $3[\cos(2x)]^{2}$
2. Middle, the cosine: $-\sin(2x)$
3. Inside: 2
4. Multiply: **$-6 \cos^{2}(2x) \sin(2x)$**

> [!question] Example 4
> (a) $y = e^{\sin5x}$
> (b) $y = \ln(\cos(x^{2}))$

> [!answer]- Check
> (a) **$5 \cos(5x) \cdot e^{\sin5x}$**
> (b) $\frac{-\sin(x^{2}) \cdot2x}{\cos(x^{2})} =$ **$-2x \tan(x^{2})$**

## Mixed with other rules

> [!question] Fill in the gap
> To choose, ask: "if I were working this out with numbers, what would I do ______ ?" That's the first rule to use.

> [!answer]- Check
> **last**

> [!question] Example 5
> (a) $y = x^{2} \cdot e^{-3x}$
> (b) $y = \left[\frac{x}{x + 1}\right]^{5}$

> [!answer]- Check
> (a) Last step is multiplying, so product first: **$2x \cdot e^{-3x} - 3x^{2} \cdot e^{-3x}$**
> (b) Last step is the power, so chain first: $5\left[\frac{x}{x + 1}\right]^{4} \cdot\frac{1}{(x + 1)^{2}} =$ **$\frac{5x^{4}}{(x + 1)^{6}}$**

## From a table

| $x$ | $f$ | $f'$ | $g$ | $g'$ |
|---|---|---|---|---|
| 1 | 6 | 8 | 3 | $-2$ |
| 3 | 2 | 5 | 1 | 4 |

**Example 6 (worked).** $h(x) = f(g(x))$. Find $h'(1)$.

$h'(1) = f'(g(1)) \cdot g'(1) = f'$(**$3$**)$\cdot(-2) = 5(-2) =$ **$-10$**

*The trap is $f'(1) = 8$. Go through $g$ first.*

> [!question] Example 7
> (a) $k(x) = g(f(x))$. Can you find $k'(3)$ from this table?
> (b) $m(x) = [g(x)]^{3}$. Find $m'(3)$.
> (c) $n(x) = f(x^{2})$. Find $n'(1)$.

> [!answer]- Check
> (a) **No.** It needs $g'(f(3)) = g'(2)$, and 2 isn't in the table.
> (b) $3[g(3)]^{2} \cdot g'(3) = 3(1)(4) =$ **$12$**
> (c) $f'(1) \cdot2(1) =$ **$16$**

> [!mistake] Two popular errors
> (1) $(\sin3x)' = \cos3x$
> (2) $(e^{5x})' = 5x \cdot e^{5x - 1}$

> [!answer]- Check
> (1) The inside derivative is missing: **$3 \cos3x$**. (2) That's the power rule on an exponential: it should be **$5e^{5x}$**.

## More practice

> [!question] 1.
> Differentiate $y = \sin^3(2x)$.

> [!answer]- Check
> Three layers: $3\sin^2(2x) \cdot \cos(2x) \cdot 2 =$ **$6\sin^2(2x)\cos(2x)$**

> [!question] 2.
> $h(x) = f(g(x))$, with $g(2) = 5$, $g'(2) = 3$, $f'(5) = 4$, $f'(2) = 7$. $h'(2)$ is
> a) $12$
> b) $20$
> c) $21$
> d) $28$

> [!answer]- Check
> **a) $12$.** $f'(g(2))g'(2) = f'(5)(3)$. The 7 is the trap: the outside is looked up at 5.

> [!question] 3.
> Differentiate $y = \ln(x^2 + 4)$ and $y = e^{-x^2}$.

> [!answer]- Check
> **$\frac{2x}{x^2 + 4}$** and **$-2xe^{-x^2}$**
=== Unit 3 Chain, Inverse and Implicit/Notes 2, Inverse Functions
> [!question] Warm up
> Derivative of $\ln(x^{2} + 1)$?

> [!answer]- Check
> **$\frac{2x}{x^{2} + 1}$**

## Swap the point, flip the slope

If $f$ goes through $(2,\, 7)$, its inverse goes through $(7,\, 2)$. Up and across trade places, so the slope m becomes $\frac{1}{m}$.

An inverse function swaps input and output, so its graph is the same curve with the axes swapped. A line that goes up 5 for each 1 across becomes one that goes up 1 for each 5 across. Slope 5 becomes slope **$\frac{1}{5}$**. The only care you need: the same point is called $(a,\, b)$ on one graph and $(b,\, a)$ on the other.

> [!key] Derivative of an inverse
> If $g = f^{-1}$, then **$g'(b) = \frac{1}{f'}(g(b))$**

> [!question] Fill in the gaps
> To find $g'(b)$: first find a with $f(a) =$ ______ . Then $g'(b) = 1$/ ______ .

> [!answer]- Check
> **$b$**; **$f'(a)$**

**Example 1 (worked).** $f(x) = x^{3} + 2x - 1$, and $g = f^{-1}$. Find $g'(2)$.

1. Which $x$ gives $f(x) = 2$? Try small numbers: $f(1) = 1 + 2 - 1 = 2$. So $a =$ **$1$**.
2. $f'(x) = 3x^{2} + 2$, so $f'(1) = 5$
3. $g'(2) =$ **$\frac{1}{5}$**

> [!question] Example 2
> $f(x) = x^{5} + x + 4$, and $g = f^{-1}$. Find $g'(4)$.

> [!answer]- Check
> $f(0) = 4$, so $a = 0$. $f'(0) = 1$. $g'(4) =$ **$1$**

> [!question] Example 3. From a table
> $f(3) = 5$, $f'(3) = 4$, $f(5) = 9$, $f'(5) = 2$, and $g = f^{-1}$. Find $g'(5)$, then write the tangent line to $g$ at $x = 5$.

> [!hint]- Which row?
> You need the row where the *output* of $f$ is 5.

> [!answer]- Check
> $f(3) = 5$, so $g(5) = 3$ and $g'(5) = \frac{1}{f'}(3) =$ **$\frac{1}{4}$**. Line: **$y - 3 = \frac{1}{4}(x - 5)$**

## Inverse trig

> [!key] Learn these three
> $(\arcsin x)' = \frac{1}{\sqrt{1 - x^{2}}}$
> $(\arccos x)' = -\frac{1}{\sqrt{1 - x^{2}}}$
> $(\arctan x)' = \frac{1}{1 + x^{2}}$

**Where arctan's comes from:** $y = \arctan x$ means $\tan y = x$. The slope of $\tan$ at $y$ is $\sec^{2} y$, so the flipped slope is $\frac{1}{\sec^{2} y} = \frac{1}{1 + \tan^{2} y} = \frac{1}{1 + x^{2}}$.

> [!question] Example 4
> (a) $y = \arctan(4x)$
> (b) $y = \arcsin(x^{2})$
> (c) $y = x \cdot\arctan x$

> [!answer]- Check
> (a) **$\frac{4}{1 + 16x^{2}}$**. Square the *whole* $4x$.
> (b) **$\frac{2x}{\sqrt{1 - x^{4}}}$**
> (c) **$\arctan x + \frac{x}{1 + x^{2}}$**

> [!mistake] What's wrong?
> "$f^{-1}(x)$ is the same as $\frac{1}{f}(x)$."

> [!answer]- Check
> The $-1$ here means *undo*, not *one over*. $f^{-1}(5)$ asks: which $x$ gives 5?

## More practice

> [!question] 1.
> $f(x) = x^3 + 2x + 1$. Find $(f^{-1})'(4)$.

> [!answer]- Check
> Which $x$ gives 4? $1 + 2 + 1 = 4$, so $x = 1$. $f'(1) = 5$. The answer's **$\frac{1}{5}$**.

> [!question] 2.
> The derivative of $\arctan(3x)$ is
> a) $\frac{3}{1 + 3x^2}$
> b) $\frac{3}{1 + 9x^2}$
> c) $\frac{3}{\sqrt{1 - 9x^2}}$
> d) $\frac{1}{1 + 9x^2}$

> [!answer]- Check
> **b) $\frac{3}{1 + 9x^2}$.** $\frac{1}{1 + (3x)^2} \cdot 3$. Square the whole $3x$.

> [!question] 3.
> $g$ is the inverse of $f$. $f(2) = 7$ and $f'(2) = -4$. Write the tangent line to $g$ at $x = 7$.

> [!answer]- Check
> $g(7) = 2$ and $g'(7) = -\frac{1}{4}$, so **$y = 2 - \frac{1}{4}(x - 7)$**.
=== Unit 3 Chain, Inverse and Implicit/Notes 3, Implicit Differentiation
> [!question] Warm up
> Derivative of $[f(x)]^{3}$?

> [!answer]- Check
> **$3[f(x)]^{2} \cdot f'(x)$**. Now call $f(x)$ by the name $y$: the derivative of $y^{3}$ is $3y^{2} \cdot\frac{dy}{dx}$. That's the whole lesson.

## The idea

In $x^{2} + y^{2} = 25$, $y$ depends on $x$ even though nobody solved for it. So every $y$ is an *inside function*.

> [!question] Fill in the gaps
> $\frac{d}{dx}$ of $x^{3}$ is ______ . $\frac{d}{dx}$ of $y^{3}$ is ______ . $\frac{d}{dx}$ of $xy$ is ______ .

> [!answer]- Check
> **$3x^{2}$**; **$3y^{2}\left(\frac{dy}{dx}\right)$**; **$y + x\left(\frac{dy}{dx}\right)$**, by the product rule

> [!why] Why does every $y$ get an extra $\frac{dy}{dx}$?
> On a circle, when you move $x$, $y$ has to move too, to stay on the curve. So $y$ is secretly a *function of $x$*, even though nobody has solved for it. By the chain rule, the derivative of $y^{2}$ is $2y$ (outside) times the derivative of $y$ (inside), and that's $\frac{dy}{dx}$. For $x^{2}$ the inside is $x$, and its derivative is just 1.

> [!key] Steps
> 1. $\frac{d}{dx}$ of **both sides**
> 2. Every time you differentiate a $y$, multiply by $\frac{dy}{dx}$
> 3. Move the $\frac{dy}{dx}$ terms to one side
> 4. Factor out $\frac{dy}{dx}$ and divide

**Example 1 (worked).** $x^{2} + xy + y^{3} = 7$

1. $2x + \left[y + x\left(\frac{dy}{dx}\right)\right] + 3y^{2}\left(\frac{dy}{dx}\right) = 0$
2. $(x + 3y^{2})\left(\frac{dy}{dx}\right) = -2x - y$
3. $\frac{dy}{dx} =$ **$\frac{-2x - y}{x + 3y^{2}}$**

> [!question] Example 2
> (a) $x^{2} + 4y^{2} = 20$
> (b) $\sin y = x + y$
> (c) $x^{2}y = 6 + y^{2}$

> [!answer]- Check
> (a) $2x + 8y\left(\frac{dy}{dx}\right) = 0 \to$ **$-\frac{x}{4y}$**
> (b) $\cos y\left(\frac{dy}{dx}\right) = 1 + \frac{dy}{dx} \to$ **$\frac{1}{\cos y - 1}$**
> (c) $2xy + x^{2}\left(\frac{dy}{dx}\right) = 2y\left(\frac{dy}{dx}\right) \to$ **$-\frac{2xy}{x^{2} - 2y}$**

## Tangent lines on curves

> [!question] Example 3
> Find the tangent line to $x^{2} + 4y^{2} = 20$ at $(2,\, 2)$.

> [!answer]- Check
> Slope $-\frac{2}{4 \cdot2} = -\frac{1}{4}$. Line: **$y - 2 = -\frac{1}{4}(x - 2)$**

> [!question] Fill in the gaps
> The tangent is horizontal where the ______ of $\frac{dy}{dx}$ is 0. It's vertical where the ______ is 0. In both cases the point must also be ______ .

> [!answer]- Check
> **top** (and the bottom isn't); **bottom** (and the top isn't); **on the curve**

> [!question] Example 4
> For $x^{2} + 4y^{2} = 20$, find the points with a horizontal tangent and the points with a vertical tangent.

> [!answer]- Check
> Horizontal: $x = 0$, so $4y^{2} = 20$: **$\left(0,\, \sqrt{5}\right)$ and $\left(0,\, -\sqrt{5}\right)$**
> Vertical: $y = 0$, so $x^{2} = 20$: **$\left(2\sqrt{5},\, 0\right)$ and $\left(-2\sqrt{5},\, 0\right)$**

## Second derivatives

**Example 5 (worked).** $x^{2} + y^{2} = 25$. Find $\frac{d^{2}y}{dx^{2}}$.

1. $\frac{dy}{dx} = -\frac{x}{y}$
2. Quotient rule: $\frac{d^{2}y}{dx^{2}} = -\frac{1 \cdot y - x \cdot\dfrac{dy}{dx}}{y^{2}}$
3. **Put $-\frac{x}{y}$ in for $\frac{dy}{dx}$:** $-\frac{y + \dfrac{x^{2}}{y}}{y^{2}} = -\frac{y^{2} + x^{2}}{y^{3}}$
4. The original says $x^{2} + y^{2} = 25$, so it's **$-\frac{25}{y^{3}}$**

> [!question] Example 6
> $\frac{dy}{dx} = 2x - y$. Find $\frac{d^{2}y}{dx^{2}}$ in terms of $x$ and $y$.

> [!answer]- Check
> $2 - \frac{dy}{dx} = 2 - (2x - y) =$ **$2 - 2x + y$**

> [!mistake] What's missing?
> "$x^{2} + y^{2} = 25$, so $2x + 2y\left(\frac{dy}{dx}\right) = 25$."

> [!answer]- Check
> The derivative of the *right* side. 25 is a constant, so it becomes **$0$**.

## More practice

> [!question] 1.
> Find $\frac{dy}{dx}$ at $(2, 1)$ on $x^2 + xy + y^2 = 7$.

> [!answer]- Check
> $2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0$, so $\frac{dy}{dx} = -\frac{2x + y}{x + 2y} =$ **$-\frac{5}{4}$**

> [!question] 2.
> On $x^2 + y^2 = 25$, find $\frac{d^2y}{dx^2}$ at $(3, 4)$.

> [!answer]- Check
> $\frac{dy}{dx} = -\frac{x}{y}$. Then $\frac{d^2y}{dx^2} = -\frac{y - x\frac{dy}{dx}}{y^2} = -\frac{4 + \frac{9}{4}}{16} =$ **$-\frac{25}{64}$**

> [!question] 3.
> Where does $x^2 + 4y^2 = 16$ have a **vertical** tangent?
> a) $(0, \pm2)$
> b) nowhere
> c) $(\pm4, 0)$
> d) $(\pm2, 0)$

> [!answer]- Check
> **c) $(\pm4, 0)$.** $\frac{dy}{dx} = -\frac{x}{4y}$, whose bottom is 0 at $y = 0$, where the top isn't.
=== Unit 3 Chain, Inverse and Implicit/Practice
**No calculator.** Decide which rule comes first *before* you write.

> [!question] 1.
> $y = (4 - 3x)^{5}$

> [!answer]- Check
> **$-15(4 - 3x)^{4}$**

> [!question] 2.
> $y = \frac{1}{(x^{2} + 1)^{3}}$

> [!answer]- Check
> $(x^{2} + 1)^{-3} \to$ **$-\frac{6x}{(x^{2} + 1)^{4}}$**

> [!question] 3.
> $y = e^{2x} \cdot\cos(3x)$

> [!answer]- Check
> **$2e^{2x} \cos(3x) - 3e^{2x} \sin(3x)$**

> [!question] 4.
> $y = \ln\left(x^{3} \cdot\sqrt{x + 1}\right)$

> [!hint]- Logs first
> Split it with log rules before you differentiate.

> [!answer]- Check
> $3 \ln x + \frac{1}{2} \ln(x + 1) \to$ **$\frac{3}{x} + \frac{1}{2(x + 1)}$**

> [!question] 5.
> $y = \arctan(e^{x})$

> [!answer]- Check
> **$\frac{e^{x}}{1 + e^{2x}}$**

> [!question] 6.
> $y^{3} + xy = 10$. Find $\frac{dy}{dx}$ at $(1,\, 2)$.

> [!answer]- Check
> $3y^{2}y' + y + xy' = 0 \to y' = -\frac{y}{3y^{2} + x} =$ **$-\frac{2}{13}$**

> [!question] 7.
> $f(x) = 2x + \cos x$ and $g = f^{-1}$. Find $g'(1)$.

> [!answer]- Check
> $f(0) = 1$. $f'(x) = 2 - \sin x$, so $f'(0) = 2$. $g'(1) =$ **$\frac{1}{2}$**

> [!question] 8.
> $h(x) = f(x^{3})$, with $f'(8) = 5$ and $f'(2) = 7$. Find $h'(2)$.

> [!answer]- Check
> $f'(8) \cdot3(2)^{2} = 5 \cdot12 =$ **$60$**. The 7 is a trap.

> [!question] 9.
> $y = x^{x}$ for $x > 0$

> [!hint]- Neither rule fits
> The base *and* the power change. Take $\ln$ of both sides: $\ln y = x \cdot\ln x$. Then differentiate implicitly.

> [!answer]- Check
> $\frac{y'}{y} = \ln x + 1 \to$ **$y' = x^{x}(\ln x + 1)$**

> [!question] 10. True or false? Explain.
> If $y = f(2x)$, then $y'' = 2 \cdot f''(2x)$.

> [!answer]- Check
> **False.** The 2 comes out each time: $y' = 2f'(2x)$ and $y'' =$ **$4f''(2x)$**.
=== Unit 3 Chain, Inverse and Implicit/Quiz, 16 Points
**20 minutes. No calculator. Notes closed.**

> [!question] 1. (2 points each)
> (a) $y = \sqrt{3x^{2} + 1}$
> (b) $y = \sin^{2}(5x)$
> (c) $y = x \cdot e^{-x^{2}}$

> [!answer]- Solutions
> One point for a correct chain rule, one for the answer.
> (a) **$\frac{3x}{\sqrt{3x^{2} + 1}}$**
> (b) $2 \sin(5x) \cdot\cos(5x) \cdot5 =$ **$10 \sin(5x) \cos(5x)$**
> (c) **$e^{-x^{2}} - 2x^{2} \cdot e^{-x^{2}}$**

> [!question] 2. (5 points) The curve $x^{2} - xy + y^{2} = 7$
> (a) Show that $\frac{dy}{dx} = \frac{y - 2x}{2y - x}$.
> (b) Write the tangent line at $(3,\, 1)$.
> (c) Is there a horizontal tangent at $(1,\, 2)$? Why or why not?

> [!answer]- Solutions
> (a) 1 point: $2x - \left[y + x\left(\frac{dy}{dx}\right)\right] + 2y\left(\frac{dy}{dx}\right) = 0$. 1 point: solving for $\frac{dy}{dx}$.
> (b) 1 point: slope $\frac{1 - 6}{2 - 3} = 5$. 1 point: **$y - 1 = 5(x - 3)$**.
> (c) 1 point: **No. The top is 0 there, but $1 - 2 + 4 = 3$, not 7, so $(1,\, 2)$ isn't on the curve.**

> [!question] 3. (3 points)
> $f(x) = x^{3} + 3x + 2$ and $g = f^{-1}$. Find $g'(6)$.

> [!answer]- Solutions
> 1 point: $f(1) = 6$. 1 point: $f'(1) = 6$. 1 point: **$\frac{1}{6}$**.

> [!question] 4. (2 points)
> $f(4) = 9$, $f'(4) = 12$. Find the derivative of $\sqrt{f(x)}$ at $x = 4$.

> [!answer]- Solutions
> 1 point: $\frac{f'(x)}{2\sqrt{f(x)}}$. 1 point: $\frac{12}{2 \cdot3} =$ **$2$**.

**14 to 16:** on to Unit 4. **10 to 13:** redo what you missed tomorrow. **Under 10:** Notes 1 again, with the answers covered.
=== Unit 3 Chain, Inverse and Implicit/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\frac{d}{dx}(x^2 + 1)^5 =$
   a) $10x(x^2 + 1)^5$
   b) $5(2x)^4$
   c) $10x(x^2 + 1)^4$
   d) $5(x^2 + 1)^4$

> [!answer]- Check
> **c) $10x(x^2 + 1)^4$.** Outside first, then times the inside's derivative.

2. $\frac{d}{dx}\ln(\cos x) =$
   a) $-\cot x$
   b) $\frac{1}{\cos x}$
   c) $\tan x$
   d) $-\tan x$

> [!answer]- Check
> **d) $-\tan x$.** $\frac{-\sin x}{\cos x}$.

3. $h(x) = f(g(x))$, $g(1) = 3$, $g'(1) = 2$, $f'(1) = 7$, $f'(3) = 4$. $h'(1) =$
   a) $6$
   b) $8$
   c) $14$
   d) $28$

> [!answer]- Check
> **b) $8$.** $f'(g(1)) \cdot g'(1) = 4(2)$.

4. $x^2 + y^2 = 25$. At $(3, 4)$, $\frac{dy}{dx} =$
   a) $-\frac{3}{4}$
   b) $\frac{3}{4}$
   c) $-\frac{4}{3}$
   d) $\frac{4}{3}$

> [!answer]- Check
> **a) $-\frac{3}{4}$.** $2x + 2yy' = 0$.

5. $f(2) = 5$ and $f'(2) = 3$. $(f^{-1})'(5) =$
   a) $-\frac{1}{3}$
   b) $\frac{1}{3}$
   c) $3$
   d) $\frac{1}{5}$

> [!answer]- Check
> **b) $\frac{1}{3}$.** One over the slope at the *matching* point.

6. $\frac{d}{dx}\arctan(3x) =$
   a) $\frac{1}{1 + 9x^2}$
   b) $\frac{3}{1 + 9x^2}$
   c) $\frac{3}{\sqrt{1 - 9x^2}}$
   d) $\frac{3}{1 + 3x^2}$

> [!answer]- Check
> **b) $\frac{3}{1 + 9x^2}$.** Don't forget the inside 3, or its square.

7. $\frac{d}{dx}e^{x^2} =$
   a) $e^{x^2}$
   b) $e^{2x}$
   c) $2xe^{x^2}$
   d) $x^2e^{x^2 - 1}$

> [!answer]- Check
> **c) $2xe^{x^2}$.** The chain rule. The power rule is only for a number in the exponent.

8. $y = \sin^2(3x)$. $y' =$
   a) $6\cos^2(3x)$
   b) $2\sin(3x)\cos(3x)$
   c) $2\cos(3x)$
   d) $6\sin(3x)\cos(3x)$

> [!answer]- Check
> **d) $6\sin(3x)\cos(3x)$.** Three layers: square, sine, $3x$.

9. $xy = 6$. $\frac{d^2y}{dx^2}$ at $(2, 3)$ is
   a) $3$
   b) $\frac{3}{4}$
   c) $-\frac{3}{2}$
   d) $\frac{3}{2}$

> [!answer]- Check
> **d) $\frac{3}{2}$.** $y = \frac{6}{x}$, so $y'' = \frac{12}{x^3}$.

10. $\frac{d}{dx}2^x =$
   a) $2^x\ln2$
   b) $\frac{2^x}{\ln2}$
   c) $x2^{x-1}$
   d) $2^x$

> [!answer]- Check
> **a) $2^x\ln2$.** $2^x = e^{x\ln2}$.

## Free response, 9 points

The curve is $x^2 + xy + y^2 = 7$. (a) Show that $\frac{dy}{dx} = -\frac{2x + y}{x + 2y}$. (b) Find the tangent line at $(1, 2)$. (c) Find every point where the tangent is horizontal. (d) Find $\frac{d^2y}{dx^2}$ at $(1, 2)$.

## Solution

> [!answer]- Free response, scored
> **(a)** $2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0$ **[1]** for the product, **[1]** for the rest; then solve
> **(b)** Slope $-\frac{4}{5}$ **[1]**: $y - 2 = -\frac{4}{5}(x - 1)$ **[1]**
> **(c)** $y = -2x$ **[1]**, so $x^2 - 2x^2 + 4x^2 = 7$, $x = \pm\sqrt{\frac{7}{3}}$ **[1]**, with $y = \mp2\sqrt{\frac{7}{3}}$ **[1]**
> **(d)** $-\frac{(2 + y')(x + 2y) - (2x + y)(1 + 2y')}{(x + 2y)^2}$ **[1]** $= -\frac{(1.2)(5) - 4(-0.6)}{25} = -\frac{8.4}{25} =$ **$-0.336$** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 4 Using Derivatives/Notes 1, Related Rates
> [!question] Warm up
> $x$ and $y$ both depend on $t$. Differentiate $x^{2} + y^{2} = 100$ with respect to $t$.

> [!answer]- Check
> $2x\left(\frac{dx}{dt}\right) + 2y\left(\frac{dy}{dt}\right) = 0$. Every letter gets its own rate.

## The idea

Two things change together because an equation ties them. If you know how fast one changes, you can find the other.

Blow up a balloon at a steady rate. At first it grows quickly, and later you hardly see it. The volume goes up steadily, but the radius doesn't. The two are tied together by a formula, $V = \frac{4}{3}\pi r^{3}$, that's true at *every* moment. So if you differentiate both sides with respect to **time**, you get a formula that ties their *rates* together.

> [!why] Why must you wait before plugging in the numbers?
> "The radius is 5" is true for one instant. Plug it in first, and you've turned $r$ into a constant, whose rate is 0. You'd be describing a balloon that isn't growing. Differentiate while everything can still move, then freeze the picture.

> [!key] Steps
> 1. **Draw** it. Letters for what changes, numbers for what never changes.
> 2. Write what you **know** and **want**, as rates
> 3. One **equation** linking the letters
> 4. **$\frac{d}{dt}$** of both sides
> 5. *Now* put in the numbers for that moment
> 6. Answer with units and a direction

> [!question] Fill in the gap
> Numbers for "that moment" go in ______ you differentiate. If you do it sooner, a changing quantity turns into a ______ , and its rate becomes 0.

> [!answer]- Check
> **after**; **constant**

**Example 1 (worked).** A 13 m ladder leans on a wall. Its foot slides out at 2 m/s. How fast is the top falling when the foot is 5 m out?

1. $x =$ foot, $y =$ top. 13 never changes.
2. Know $\frac{dx}{dt} = 2$. Want $\frac{dy}{dt}$ when $x = 5$.
3. $x^{2} + y^{2} = 169$
4. $2x\left(\frac{dx}{dt}\right) + 2y\left(\frac{dy}{dt}\right) = 0$
5. When $x = 5$, $y = 12$: $2(5)(2) + 2(12)\left(\frac{dy}{dt}\right) = 0$, so $\frac{dy}{dt} = -\frac{5}{6}$
6. **The top is falling at $\frac{5}{6}$ m/s.**

> [!question] Example 2
> A round oil spill's radius grows at 3 m/min. How fast is the area growing when the radius is 20 m?

> [!answer]- Check
> $A = \pi r^{2} \to\frac{dA}{dt} = 2\pi r\left(\frac{dr}{dt}\right) = 2\pi(20)(3) =$ **$120\pi$ m² per minute**

> [!question] Example 3
> A cube of ice melts so that its volume shrinks at 6 cm³ per minute. How fast is each side shrinking when the side is 2 cm?

> [!answer]- Check
> $V = s^{3} \to\frac{dV}{dt} = 3s^{2}\left(\frac{ds}{dt}\right)$. $-6 = 3(4)\left(\frac{ds}{dt}\right)$, so $\frac{ds}{dt} = -\frac{1}{2}$: **shrinking at 0.5 cm per minute**. The $-6$ is there because the volume is *going down*.

## Similar triangles: too many letters

**Example 4 (worked).** A paper cone is 12 cm tall with a top radius of 4 cm. Water runs in at 5 cm³/s. How fast is the water rising when it's 6 cm deep?

- $V = \frac{1}{3}\pi r^{2}h$ has two changing letters. The water is always the same shape as the cone: $\frac{r}{h} = \frac{4}{12}$, so **$r = \frac{h}{3}$**.
- $V = \frac{1}{3}\pi\left(\frac{h}{3}\right)^{2}h = \frac{\pi}{27}h^{3}$
- $\frac{dV}{dt} = \frac{\pi}{9}h^{2}\left(\frac{dh}{dt}\right)$
- $5 = \frac{\pi}{9}(36)\left(\frac{dh}{dt}\right) \to\frac{dh}{dt} =$ **$\frac{5}{4\pi}$ cm/s**

> [!question] Example 5
> A 1.8 m tall runner moves away from a 5.4 m lamp post at 4 m/s. How fast is the shadow getting longer?

> [!hint]- Set it up
> $x =$ distance from the post, $s =$ shadow length. Big triangle over small triangle: $\frac{5.4}{x + s} = \frac{1.8}{s}$.

> [!answer]- Check
> $5.4s = 1.8x + 1.8s \to s = \frac{x}{2}$. So $\frac{ds}{dt} = \frac{1}{2}(4) =$ **2 m/s**. The *tip* of the shadow moves at $4 + 2 = 6$ m/s.

> [!question] Example 6. With an angle
> A camera on the ground is 100 m from a rocket's launch pad. When the camera's angle is $\frac{\pi}{4}$, the rocket is rising at 40 m/s. How fast is the angle changing?

> [!answer]- Check
> $\tan\theta= \frac{y}{100} \to\sec^{2} \theta\left(\frac{d\theta}{dt}\right) = \frac{1}{100}\left(\frac{dy}{dt}\right)$
> $\sec^{2}\left(\frac{\pi}{4}\right) = 2$, so $\frac{d\theta}{dt} = \frac{0.4}{2} =$ **0.2 radians per second**

## More practice

> [!question] 1.
> A 13 ft ladder's foot slides out at 2 ft/s. How fast is the top falling when the foot is 5 ft out?

> [!answer]- Check
> $x^2 + y^2 = 169$, so $y = 12$. $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$: $5(2) + 12\frac{dy}{dt} = 0$, so $\frac{dy}{dt} = -\frac{5}{6}$. It falls at **$\frac{5}{6}$ ft/s**.

> [!question] 2.
> Air goes into a balloon at 100 cm³/s. How fast is the radius growing at $r = 5$ cm?

> [!answer]- Check
> $V = \frac{4}{3}\pi r^3$, so $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$: $\frac{dr}{dt} = \frac{100}{100\pi} =$ **$\frac{1}{\pi} \approx 0.32$ cm/s**

> [!question] 3.
> A square's side grows at 3 cm/s. When the side is 10 cm, its area grows at
> a) 9 cm²/s
> b) 30 cm²/s
> c) 60 cm²/s
> d) 100 cm²/s

> [!answer]- Check
> **c) 60 cm²/s.** $A = s^2$, so $\frac{dA}{dt} = 2s\frac{ds}{dt} = 2(10)(3)$.
=== Unit 4 Using Derivatives/Notes 2, Mean and Extreme Values
> [!question] Warm up
> State the IVT.

> [!answer]- Check
> If $f$ is continuous on [a, b] and $N$ is between $f(a)$ and $f(b)$, then $f(c) = N$ for some $c$ in $(a,\, b)$.

## Mean Value Theorem

Two police cars stand 10 km apart. You pass the first at 2:00 and the second at 2:05. They never see you speeding, but you get a ticket. Why? You averaged 120 km/h. If you'd always been slower, you couldn't have made it. If you'd always been faster, you'd have come sooner. So at **some moment** you were going *exactly* 120. That's the Mean Value Theorem.

![[mvt.svg|Somewhere, the instant rate equals the average rate]]

> [!question] Fill in the gaps
> If $f$ is ______ on [a, b] and ______ on $(a,\, b)$, then for some $c$ inside, $f'(c) =$ ______ .

> [!answer]- Check
> **continuous**; **differentiable**; **$\frac{f(b) - f(a)}{b - a}$**

**Example 1 (worked).** $f(x) = x^{3} - x$ on [0, 2]. Find the $c$ from the MVT.

- It's a polynomial, so both conditions hold
- Average: $\frac{6 - 0}{2} = 3$
- $3c^{2} - 1 = 3 \to c^{2} = \frac{4}{3} \to$ **$c = \frac{2}{\sqrt{3}}$**. The negative one isn't in $(0,\, 2)$.

> [!question] Example 2
> $f(x) = \sqrt{x}$ on [1, 9]. Find $c$.

> [!answer]- Check
> $\frac{3 - 1}{8} = \frac{1}{4}$. $\frac{1}{2\sqrt{c}} = \frac{1}{4} \to\sqrt{c} = 2 \to$ **$c = 4$**

> [!question] Example 3
> $f(x) = |x|$ on $[-1,\, 1]$. The average rate is 0, but $f'$ is never 0. Why doesn't that break the theorem?

> [!answer]- Check
> $f$ isn't **differentiable** at 0, so the MVT makes no promise here.

> [!question] Example 4. IVT or MVT?
> A drone's height $H$ is differentiable, with $H(0) = 10$ and $H(5) = 40$.
> (a) Was it ever at exactly 25 m? (b) Was it ever rising at exactly 6 m/s?

> [!answer]- Check
> (a) About a **value of $H$**: IVT. $H$ is continuous and $10 < 25 < 40$, so **yes**.
> (b) About a **rate**: MVT. $H$ is differentiable, so it's continuous too, and $\frac{40 - 10}{5} = 6$. **Yes.**

## Extreme Value Theorem

> [!why] Why check only critical points and endpoints?
> Suppose the highest point is somewhere in the middle, and the curve is smooth there. If it were still climbing, a step to the right would be higher. If it were falling, a step to the left would. So it can only be flat: $f' = 0$. The only other chances are a corner (no $f'$), or the *edges*, where you simply ran out of road.

> [!key] EVT
> If $f$ is **continuous** on a **closed** interval [a, b], then $f$ has an absolute max *and* an absolute min there.

> [!question] Fill in the gaps
> A critical point is where $f'$ is ______ or ______ (and $f$ exists).
> An absolute max or min can only be at a ______ or an ______ .

> [!answer]- Check
> **$0$**; **undefined**; **critical point**; **endpoint**

**Example 5 (worked).** Absolute extremes of $f(x) = x^{3} - 6x^{2} + 5$ on $[-1,\, 5]$.

$f' = 3x^{2} - 12x = 3x(x - 4) = 0$ at $x = 0$ and $x = 4$. Check those and both ends:

| $x$ | $-1$ | 0 | 4 | 5 |
|---|---|---|---|---|
| $f(x)$ | $-2$ | 5 | $-27$ | $-20$ |

Absolute max **5 at $x = 0$**. Absolute min **$-27$ at $x = 4$**. *The table is your reason.*

> [!question] Example 6
> $f(x) = 3x^{2/3} - 2x$ on $[-1,\, 8]$. Find the absolute extremes.

> [!hint]- There are two critical points
> $f' = \frac{2}{x^{1/3}} - 2$. Where is it 0? Where is it undefined?

> [!answer]- Check
> $f' = 0$ at $x = 1$, and undefined at $x = 0$.
> $f(-1) = 5$, $f(0) = 0$, $f(1) = 1$, $f(8) = 12 - 16 = -4$
> Absolute max **5 at $x = -1$**, absolute min **$-4$ at $x = 8$**

## More practice

> [!question] 1.
> Find the $c$ promised by the Mean Value Theorem for $f(x) = x^2 + x$ on [0, 4].

> [!answer]- Check
> Average slope: $\frac{20 - 0}{4} = 5$. $2c + 1 = 5$, so **$c = 2$**.

> [!question] 2.
> Find the largest and smallest values of $f(x) = x^3 - 12x$ on [0, 3].

> [!answer]- Check
> $3x^2 - 12 = 0$ at $x = 2$. Compare: $f(0) = 0$, $f(2) = -16$, $f(3) = -9$. **Largest 0, smallest −16**. Always check the ends.

> [!question] 3.
> $f$ is differentiable, $f(1) = 3$, and $f'(x) \leq 4$ everywhere. The most $f(6)$ can be is
> a) $20$
> b) $23$
> c) $24$
> d) $27$

> [!answer]- Check
> **b) $23$.** The MVT says the average slope is a slope it really has, so it's at most 4: $3 + 4(5)$.
=== Unit 4 Using Derivatives/Notes 3, Curve Sketching
> [!question] Warm up
> Find the critical points of $f(x) = x^{4} - 8x^{2}$.

> [!answer]- Check
> $4x^{3} - 16x = 4x(x - 2)(x + 2) = 0 \to$ **$x = 0$, 2, $-2$**

## What $f'$ tells you

> [!question] Fill in the gaps
> $f' > 0$: $f$ is ______ . $f' < 0$: $f$ is ______ .
> $f'$ changes + to −: relative ______ . $f'$ changes − to +: relative ______ . No change: ______ .

> [!answer]- Check
> **increasing**; **decreasing**; **max**; **min**; **neither**

**Example 1 (worked).** $f(x) = x^{4} - 8x^{2}$. Test one number between each pair of critical points.

| | $x < -2$ | $(-2,\, 0)$ | $(0,\, 2)$ | $x > 2$ |
|---|---|---|---|---|
| $f'$ | − | + | − | + |

Relative min at **$x = -2$** and **$x = 2$**, where $f'$ changes from − to +. Relative max at **$x = 0$**, where $f'$ changes from + to −.

> [!warning] A sign chart isn't a reason
> It's fine for *you*. For points, say it in words: "$f$ has a relative min at $x = 2$ because **$f'$ changes from negative to positive** there."

> [!why] Why isn't $f' = 0$ enough for a max?
> A flat spot could be a hilltop, a valley, or a ledge where you rest before climbing on (like $x^{3}$ at 0). You need to know what happens on **both sides**: up then down is a top. That's why a sign *change* is what earns the point.

## What $f''$ tells you

$f''$ is how the *slope* is changing. If it's positive, the slope keeps growing: from steep down, to flat, to steep up. That bends the curve like a cup. If it's negative, the slope keeps shrinking, and you get an arch. Where it switches, the curve changes its bend: an inflection point.

> [!why] So why does $f'' > 0$ mean a minimum?
> You're standing at a flat spot, and the curve bends like a cup there. Then it goes up on both sides. You're at the bottom.

> [!question] Fill in the gaps
> $f'' > 0$: concave ______ , and $f'$ is ______ . $f'' < 0$: concave ______ , and $f'$ is ______ .
> An inflection point is where concavity ______ .

> [!answer]- Check
> **up**; **increasing**; **down**; **decreasing**; **changes**

> [!question] Example 2
> For $f(x) = x^{4} - 8x^{2}$, where is $f$ concave down? Find the inflection points' $x$-values.

> [!answer]- Check
> $f'' = 12x^{2} - 16 = 0$ at $x = \pm\frac{2}{\sqrt{3}}$. It's negative between them: concave down on **$\left(-\frac{2}{\sqrt{3}},\, \frac{2}{\sqrt{3}}\right)$**. The sign changes at both, so both are inflection points.

> [!question] Example 3
> $f''(0) = 0$ for both $x^{3}$ and $x^{4}$. Which has an inflection point at 0?

> [!answer]- Check
> **$x^{3}$.** Its $f'' = 6x$ changes sign. For $x^{4}$, $f'' = 12x^{2}$ is positive on both sides.

> [!key] Second derivative test
> $f'(c) = 0$ and $f''(c) > 0$: relative **min**. $f'(c) = 0$ and $f''(c) < 0$: relative **max**.
> $f''(c) = 0$: it tells you nothing. Go back to $f'$.

> [!question] Example 4
> $f'(3) = 0$ and $f''(3) = -2$. What happens at $x = 3$?

> [!answer]- Check
> A **relative max**, because $f'(3) = 0$ and $f''(3) < 0$.

## Reading the graph of $f'$

![[three-graphs.svg|Follow the dotted lines down: a max of f is a zero of f ′]]

You'll be shown the graph of **$f'$** and asked about **$f$**. Write "THIS IS $f'$" on it first.

> [!question] Fill in the gaps
> $f$ increases where the graph of $f'$ is ______ .
> $f$ has a relative max where the graph ______ .
> $f$ is concave up where the graph is ______ .
> $f$ has an inflection point where the graph ______ .

> [!answer]- Check
> **above the $x$-axis**; **crosses from above to below**; **going up**; **turns** (its own max or min)

> [!question] Example 5
> The graph of $f'$ is a straight line from $(0,\, 4)$ to $(6,\, -2)$.
> (a) Where does $f$ have a relative max? (b) Is $f$ concave up or down? (c) Which is bigger, $f(0)$ or $f(4)$?

> [!answer]- Check
> The slope is $-1$, so $f' = 4 - x$.
> (a) **$x = 4$**, where $f'$ changes from + to −.
> (b) **Concave down**, because $f'$ is decreasing.
> (c) **$f(4)$**, because $f' > 0$ on $(0,\, 4)$, so $f$ climbs the whole way.

> [!mistake] Why does this earn nothing?
> "It has a max at 4 because it changes from positive to negative."

> [!answer]- Check
> *What* changes? Name the function: "**$f'$** changes from positive to negative at $x = 4$." Never write "it" or "the graph".

## More practice

> [!question] 1.
> $f'(x) = (x - 1)^2(x - 4)$. Where does $f$ have a local minimum?
> a) nowhere
> b) $x = 1$ only
> c) $x = 1$ and $x = 4$
> d) $x = 4$ only

> [!answer]- Check
> **d) $x = 4$ only.** The sign must change. At 1 it's negative on both sides. At 4 it goes from − to +.

> [!question] 2.
> Find the points of inflection of $f(x) = x^4 - 6x^2$.

> [!answer]- Check
> $f'' = 12x^2 - 12 = 0$ at $x = \pm1$, and it changes sign at both. **(−1, −5) and (1, −5)**.

> [!question] 3.
> $f'(3) = 0$ and $f''(3) = -2$. What does $f$ have at 3, and why?

> [!answer]- Check
> A **local maximum**: the graph is flat there and bends down.
=== Unit 4 Using Derivatives/Notes 4, Motion on a Line
> [!question] Warm up
> $s(t) = t^{3} - 3t^{2}$. Find $v(1)$ and $a(1)$.

> [!answer]- Check
> $v = 3t^{2} - 6t \to$ **$-3$**. $a = 6t - 6 \to$ **$0$**

> [!why] When is a particle speeding up?
> Acceleration is a push. Push something in the direction it's already going, and it speeds up. Push against it, and it slows down. So compare the **signs** of $v$ and a: the same means speeding up. A negative acceleration alone tells you nothing.

> [!question] Fill in the gaps
> At rest: ______ . Moving right: ______ . Changes direction: $v$ ______ .
> Speeding up: $v$ and a have ______ . Slowing down: ______ .

> [!answer]- Check
> **$v = 0$**; **$v > 0$**; **changes sign**; **the same sign**; **opposite signs**

**Example 1 (worked).** $x(t) = t^{3} - 9t^{2} + 15t + 2$ for $0 \le t \le6$.

(a) When does the particle change direction?
$v = 3t^{2} - 18t + 15 = 3(t - 1)(t - 5)$. $v$ goes +, −, +, so it changes at **$t = 1$ and $t = 5$**.

(b) How far does it travel from $t = 0$ to $t = 6$?
Break it up where it turns: $x(0) = 2$, $x(1) = 9$, $x(5) = -23$, $x(6) = -16$.
$|9 - 2| + |-23 - 9| + |-16 + 23| = 7 + 32 + 7 =$ **$46$**

(c) Its displacement? $x(6) - x(0) =$ **$-18$**

> [!question] Example 2, the same particle
> (a) When is it moving left? (b) At $t = 2$, is it speeding up or slowing down? Give a reason. (c) What's its greatest *speed* on [0, 6]?

> [!hint]- For (c)
> Speed is $|v|$. Check $v$ at both ends and wherever $a = 0$.

> [!answer]- Check
> (a) **$1 < t < 5$**, where $v < 0$
> (b) $v(2) = -9$ and $a(2) = 6(2) - 18 = -6$. **Speeding up, because $v(2)$ and $a(2)$ are both negative.**
> (c) $v(0) = 15$, $v(3) = -12$, $v(6) = 15$. Greatest speed: **$15$**

> [!question] Example 3. From a table
>
> | t (s) | 0 | 2 | 5 | 9 |
> |---|---|---|---|---|
> | $v \frac{m}{s}$ | 4 | $-1$ | $-7$ | 3 |
>
> $v$ is differentiable. (a) Estimate $a(3)$ with units. (b) What's the fewest times the particle must be at rest? (c) Must $a(t) = 0$ at some time?

> [!answer]- Check
> (a) $\frac{-7 + 1}{5 - 2} =$ **$-2$ m/s²**
> (b) $v$ changes sign on $(0,\, 2)$ and on $(5,\, 9)$, and it's continuous, so by the IVT at least **2 times**.
> (c) **Yes.** $v$ is continuous, so it has a minimum on [2, 9]. That minimum isn't at an end, because $v(5) = -7$ is lower than $v(2)$ and $v(9)$. So it's inside, where $a = 0$.

## More practice

> [!question] 1.
> $x(t) = t^3 - 6t^2 + 9t$. When is the particle at rest, and when is it moving left?

> [!answer]- Check
> $v = 3(t - 1)(t - 3)$. At rest at **$t = 1$ and 3**, moving left for **$1 < t < 3$**.

> [!question] 2.
> $v(2) = -5$ and $a(2) = -3$. At $t = 2$, the particle is
> a) at rest
> b) turning around
> c) speeding up
> d) slowing down

> [!answer]- Check
> **c) speeding up.** The signs match, so it's being pushed the way it's already going.

> [!question] 3.
> For $x(t) = t^3 - 6t^2 + 9t$, how far does it **travel** from 0 to 4?

> [!answer]- Check
> $x(0) = 0$, $x(1) = 4$, $x(3) = 0$, $x(4) = 4$. So $4 + 4 + 4 =$ **12**, although it ends up only 4 from the start.
=== Unit 4 Using Derivatives/Notes 5, Optimization
> [!question] Warm up
> Find the absolute max of $f(x) = 6x - x^{2}$ on [0, 5].

> [!answer]- Check
> $f' = 6 - 2x = 0$ at 3. $f(0) = 0$, $f(3) = 9$, $f(5) = 5$. **9 at $x = 3$**

Why is there a best answer at all? Take the pen with 60 m of fence. Make it very thin, and there's no area. Make it very wide, and it has no depth, so again no area. Somewhere between it must rise and fall again. At the best spot, a tiny change neither helps nor hurts. That's what *derivative $= 0$* says.

> [!key] Steps
> 1. Draw and label
> 2. Write the thing you want biggest or smallest
> 3. Use the other fact to get it down to **one variable**
> 4. Which values make sense?
> 5. Derivative $= 0$
> 6. **Prove** it's the max or min
> 7. Answer the question that was asked

**Example 1 (worked).** You have 60 m of fence for a rectangular pen against a long barn wall, so it needs only three sides. What's the biggest area?

- $A = xy$ and $2x + y = 60$, so $A = x(60 - 2x) = 60x - 2x^{2}$, with $0 \le x \le30$
- $A' = 60 - 4x = 0 \to x = 15$
- $A(0) = 0$, $A(15) = 450$, $A(30) = 0$
- **450 m²**, with sides of 15 m and 30 m

> [!question] Example 2
> An open box has a square base and holds 32 cm³. What size uses the least cardboard?

> [!hint]- Two equations
> Base $x$ by $x$, height $h$. Volume $x^{2}h = 32$. Cardboard $S = x^{2} + 4xh$.

> [!answer]- Check
> $h = \frac{32}{x^{2}}$, so $S = x^{2} + \frac{128}{x}$. $S' = 2x - \frac{128}{x^{2}} = 0 \to x^{3} = 64 \to x = 4$, $h = 2$.
> $S'' = 2 + \frac{256}{x^{3}} > 0$ for *every* $x > 0$, so it's the absolute min. **4 by 4 by 2 cm**

> [!question] Example 3
> Which point on $y = \sqrt{x}$ is closest to $(4,\, 0)$?

> [!hint]- Make it easier
> A distance is smallest when its *square* is smallest, so you can drop the root.

> [!answer]- Check
> $D^{2} = (x - 4)^{2} + x = x^{2} - 7x + 16$. Derivative $2x - 7 = 0 \to x = 3.5$. It changes from − to + there and nowhere else. **$\left(3.5,\, \sqrt{3.5}\right)$**

> [!question] Example 4
> A rectangle sits on the $x$-axis with its top corners on $y = 12 - x^{2}$. What's its largest area?

> [!answer]- Check
> Width $2x$, height $12 - x^{2}$: $A = 24x - 2x^{3}$ for $0 \le x \le\sqrt{12}$. $A' = 24 - 6x^{2} = 0 \to x = 2$. $A(2) = 48 - 16 = 32$, and both ends give 0. **$32$**

> [!question] Fill in the gap
> "$A'$ changes from + to − at $x = 2$" only proves a ______ max. For an *absolute* max, compare the ______ , or say $A' > 0$ for **all** $x$ before and $A' < 0$ for **all** $x$ after.

> [!answer]- Check
> **relative**; **endpoints**

## More practice

> [!question] 1.
> A farmer has 200 m of fence for a rectangle against a river (no fence there). Find the largest area.

> [!answer]- Check
> $A = x(200 - 2x)$, and $A' = 200 - 4x = 0$ at $x = 50$. $50 \times 100 =$ **5000 m²**. $A'' = -4 < 0$, so it's a maximum.

> [!question] 2.
> Find the point on $y = \sqrt{x}$ closest to $(3, 0)$.

> [!answer]- Check
> Make the square of the distance smallest: $D = (x - 3)^2 + x$. $D' = 2(x - 3) + 1 = 0$, so $x = 2.5$: **$(2.5, \sqrt{2.5})$**

> [!question] 3.
> Two positive numbers multiply to 36. The smallest their sum can be is
> a) $12$
> b) $13$
> c) $15$
> d) $20$

> [!answer]- Check
> **a) $12$.** $S = x + \frac{36}{x}$, and $S' = 1 - \frac{36}{x^2} = 0$ at 6. Then $6 + 6$.
=== Unit 4 Using Derivatives/Notes 6, Linearization and L'Hospital
> [!question] Warm up
> Tangent line to $y = \sqrt{x}$ at $x = 16$?

> [!answer]- Check
> $y - 4 = \frac{1}{8}(x - 16)$

## Linear approximation

> [!key] Near a, the curve is almost its tangent line
> $f(x) \approx$ **$f(a) + f'(a)(x - a)$**

**Example 1 (worked).** Estimate $\sqrt{16.4}$: $4 + \frac{1}{8}(0.4) =$ **$4.05$**. (Really 4.0497.)

> [!why] Why is the estimate too big here?
> $\sqrt{x}$ bends like an arch, so it falls away *below* its tangent line. Any estimate from the tangent sits above the curve: too big. If a curve bends like a cup, its tangent lies below: too small.

> [!question] Fill in the gaps
> If $f$ is concave ______ , the tangent line is above the curve, and the estimate is too ______ .
> If $f$ is concave ______ , it's below, and the estimate is too ______ .

> [!answer]- Check
> **down**, **big**; **up**, **small**

> [!question] Example 2
> $f(2) = 5$, $f'(2) = -3$ and $f''(x) > 0$ for all $x$. Estimate $f(2.1)$. Too big or too small? Why?

> [!answer]- Check
> $5 - 3(0.1) =$ **$4.7$**. **Too small**, because $f'' > 0$ means $f$ is concave up, so the tangent line lies below the graph.

## L'Hospital's Rule

> [!why] Why does L'Hospital's rule work?
> Two runners cross the same line at the same moment: both functions are 0 at a. A tiny bit later, how do their distances compare? It depends only on **how fast each was going**. In a tiny time $h$, $f$ has moved about $f'(a) \cdot h$ and $g$ about $g'(a) \cdot h$. Divide, and the $h$ cancels. If they aren't both at 0 to begin with, that argument falls apart, and so does the rule.

> [!key] Only for $\frac{0}{0}$ or $\frac{\infty}{\infty}$
> $\lim\frac{f}{g} = \lim$ **$\frac{f'}{g'}$**. Top and bottom *separately*. It isn't the quotient rule.

**Example 3 (worked).** $\lim_{x\to0} \frac{e^{3x} - 1}{\sin x}$

- $\lim(e^{3x} - 1) = 0$ and $\lim\sin x = 0$. *Write these two separately. Don't write "$\frac{0}{0}$" in your answer.*
- By L'Hospital's Rule: $\lim\frac{3e^{3x}}{\cos x} =$ **$3$**

> [!question] Example 4
> (a) $\lim_{x\to1} \frac{\ln x}{x^{2} - 1}$
> (b) $\lim_{x\to\infty} \frac{x^{2}}{e^{x}}$
> (c) $\lim_{x\to0} \frac{x - \sin x}{x^{3}}$
> (d) $\lim_{x\to0} \frac{\cos x}{x + 1}$

> [!answer]- Check
> (a) $\frac{\dfrac{1}{x}}{2x} \to$ **$\frac{1}{2}$**
> (b) $\frac{2x}{e^{x}}$, then $\frac{2}{e^{x}} \to$ **$0$**. You can use it twice.
> (c) $\frac{1 - \cos x}{3x^{2}}$, then $\frac{\sin x}{6x} \to$ **$\frac{1}{6}$**
> (d) Just plug in: **$1$**. It isn't $\frac{0}{0}$, so the rule doesn't apply.

## Other shapes (BC)

> [!question] Fill in the gaps
> $0 \cdot\infty$: rewrite it as a ______ . $1^{\infty}$, $0^{0}$ or $\infty^{0}$: take the ______ first.

> [!answer]- Check
> **fraction**; **natural log**

> [!question] Example 5
> (a) $\lim_{x\to0^{+}} x \cdot\ln x$
> (b) $\lim_{x\to\infty} \left(1 + \frac{2}{x}\right)^{x}$

> [!answer]- Check
> (a) $\frac{\ln x}{\dfrac{1}{x}} \to\frac{\dfrac{1}{x}}{-\dfrac{1}{x^{2}}} = -x \to$ **$0$**
> (b) $\ln y = x \cdot\ln\left(1 + \frac{2}{x}\right) = \frac{\ln\left(1 + \dfrac{2}{x}\right)}{\dfrac{1}{x}} \to\frac{2}{1 + \dfrac{2}{x}} \to2$. So $\ln y \to2$, and $y \to$ **$e^{2}$**. Don't forget to undo the ln.

## More practice

> [!question] 1.
> Use a tangent line to estimate $\sqrt{26}$. Is it too big or too small?

> [!answer]- Check
> At 25: $5 + \frac{1}{10}(1) =$ **5.1**. The curve bends down, so the line lies above it: **too big** (it's really 5.0990).

> [!question] 2.
> Find $\lim_{x\to0} \frac{e^{2x} - 1 - 2x}{x^2}$.

> [!answer]- Check
> $\frac{0}{0}$, so differentiate top and bottom: $\frac{2e^{2x} - 2}{2x}$, still $\frac{0}{0}$. Again: $\frac{4e^{2x}}{2} \to$ **2**

> [!question] 3.
> $\lim_{x\to\infty} \frac{\ln x}{x}$ is
> a) $0$
> b) $1$
> c) $\infty$
> d) $e$

> [!answer]- Check
> **a) $0$.** $\frac{\infty}{\infty}$, so take derivatives: $\frac{1/x}{1} \to 0$. Logs lose to every power.
=== Unit 4 Using Derivatives/Practice
Write a full reason wherever it says "why".

> [!question] 1.
> Air goes into a round balloon at $36\pi$ cm³/s. How fast is the radius growing when $r = 3$?

> [!answer]- Check
> $\frac{dV}{dt} = 4\pi r^{2}\left(\frac{dr}{dt}\right) \to36\pi= 36\pi\left(\frac{dr}{dt}\right) \to$ **1 cm/s**

> [!question] 2.
> Two cars leave a crossing, one north at 60 km/h, one east at 80 km/h. How fast is the distance between them growing after half an hour?

> [!answer]- Check
> $y = 30$, $x = 40$, $z = 50$. $z\left(\frac{dz}{dt}\right) = x\left(\frac{dx}{dt}\right) + y\left(\frac{dy}{dt}\right) \to50\left(\frac{dz}{dt}\right) = 3200 + 1800 \to$ **100 km/h**

> [!question] 3.
> $f'(x) = (x - 1)^{2}(x - 4)$. Where does $f$ have relative extremes, and why?

> [!answer]- Check
> Only a relative **min at $x = 4$**, because $f'$ changes from − to +. At $x = 1$ the square keeps $f'$ negative on both sides, so there's nothing.

> [!question] 4.
> Find the inflection point of $f(x) = x^{3} - 6x^{2} + 5$.

> [!answer]- Check
> $f'' = 6x - 12$ changes sign at 2. **$(2,\, -11)$**

> [!question] 5.
> Where is $f(x) = x \cdot e^{x}$ increasing? Concave up?

> [!answer]- Check
> $f' = e^{x}(1 + x)$: increasing for **$x > -1$**. $f'' = e^{x}(2 + x)$: concave up for **$x > -2$**.

> [!question] 6.
> $f$ is differentiable, $f(1) = 3$, and $f'(x) \le4$ for all $x$. What's the biggest $f(6)$ can be?

> [!answer]- Check
> By the MVT, $\frac{f(6) - 3}{5} = f'(c) \le4$, so $f(6) \le$ **$23$**.

> [!question] 7.
> Two positive numbers multiply to 36. What's the smallest their sum can be?

> [!answer]- Check
> $S = x + \frac{36}{x}$, $S' = 1 - \frac{36}{x^{2}} = 0 \to x = 6$. **$12$**

> [!question] 8.
> $\lim_{x\to0} \frac{e^{2x} - 1 - 2x}{x^{2}}$

> [!answer]- Check
> $\frac{2e^{2x} - 2}{2x}$, then $\frac{4e^{2x}}{2} \to$ **$2$**

> [!question] 9.
> $v(t) = t^{2} - 5t + 4$. When is the particle slowing down, for $t \ge0$?

> [!answer]- Check
> $v > 0$ on [0, 1), $v < 0$ on $(1,\, 4)$, $v > 0$ after. $a = 2t - 5$ is negative before 2.5, positive after. Opposite signs on **$(0,\, 1)$ and $(2.5,\, 4)$**.

> [!question] 10. True or false? Why?
> If $f'(c) = 0$, then $f$ has a relative max or min at $c$.

> [!answer]- Check
> **False.** $f(x) = x^{3}$ at 0: $f'(0) = 0$, but $f'$ is positive on both sides.
=== Unit 4 Using Derivatives/Quiz, 18 Points
**30 minutes. No calculator. Notes closed.**

> [!question] 1. (4 points)
> Sand falls into a pile shaped like a cone whose height always equals its radius. It falls at $12\pi$ m³ per hour. How fast is the height growing when the pile is 2 m high?

> [!answer]- Solutions
> 1 point: $V = \frac{1}{3}\pi h^{3}$ (one variable)
> 1 point: $\frac{dV}{dt} = \pi h^{2}\left(\frac{dh}{dt}\right)$
> 1 point: $12\pi= 4\pi\left(\frac{dh}{dt}\right)$
> 1 point: **3 meters per hour**, with units

> [!question] 2. (6 points) $f(x) = x^{3} - 3x^{2} - 9x + 4$
> (a) Find the relative extremes. Justify.
> (b) Find the absolute max on $[-2,\, 6]$. Justify.
> (c) Where is $f$ both decreasing and concave up?

> [!answer]- Solutions
> $f' = 3(x - 3)(x + 1)$. 1 point for $f' = 0$ at 3 and $-1$.
> (a) 1 point: **max at $x = -1$**, $f'$ changes + to −. 1 point: **min at $x = 3$**, $f'$ changes − to +.
> (b) 1 point: the table $f(-2) = 2$, $f(-1) = 9$, $f(3) = -23$, $f(6) = 58$. 1 point: **58, at $x = 6$**. The biggest one is at an *end*.
> (c) $f'' = 6x - 6$. 1 point: **$(1,\, 3)$**

> [!question] 3. (4 points)
> A farmer fences a rectangle of 150 m². Three sides cost 2 dollars a meter, and the fourth costs 4 dollars a meter. What size is cheapest?

> [!answer]- Solutions
> Let $x$ be the length of the dear side, and $y$ the other. 1 point: $C = 4x + 2x + 4y = 6x + 4y$, with $xy = 150$.
> 1 point: $C = 6x + \frac{600}{x}$
> 1 point: $C' = 6 - \frac{600}{x^{2}} = 0 \to x = 10$
> 1 point: $C'' > 0$ for all $x > 0$, so it's the min: **10 m by 15 m**

> [!question] 4. (4 points)
> $f(3) = 7$, $f'(3) = 2$, $f''(x) < 0$ for all $x$.
> (a) Estimate $f(3.2)$. (b) Too big or too small? Why?
> (c) $\lim_{x\to3} \frac{f(x) - 7}{x^{2} - 9}$

> [!answer]- Solutions
> (a) 1 point: **$7.4$**
> (b) 1 point: **too big, because $f'' < 0$, so $f$ is concave down and lies below its tangent line**
> (c) 1 point: top and bottom both go to 0, so L'Hospital's applies. 1 point: $\frac{f'(3)}{2 \cdot3} =$ **$\frac{1}{3}$**

**16 to 18:** on to Unit 5. **12 to 15:** redo what you missed tomorrow. **Under 12:** find which Notes page each miss came from, and start there.
=== Unit 4 Using Derivatives/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A circle's radius grows at 2 cm/s. How fast does its *area* grow when $r = 5$ cm?
   a) $4\pi$ cm²/s
   b) $10\pi$ cm²/s
   c) $20\pi$ cm²/s
   d) $25\pi$ cm²/s

> [!answer]- Check
> **c) $20\pi$ cm²/s.** $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$.

2. $f(x) = x^3 - 12x$ has a relative *maximum* at
   a) $x = \pm2$
   b) $x = 0$
   c) $x = -2$
   d) $x = 2$

> [!answer]- Check
> **c) $x = -2$.** $f' = 3x^2 - 12$ goes from $+$ to $-$ there.

3. $f'' > 0$ on an interval. There, $f$ is
   a) decreasing
   b) increasing
   c) concave up
   d) positive

> [!answer]- Check
> **c) concave up.** It says nothing about up or down.

4. $f(0) = 2$ and $f(4) = 10$, and $f$ is differentiable. The Mean Value Theorem promises a $c$ with
   a) $f'(c) = 0$
   b) $f'(c) = 8$
   c) $f'(c) = 2$
   d) $f(c) = 6$

> [!answer]- Check
> **c) $f'(c) = 2$.** $\frac{10 - 2}{4}$.

5. The absolute maximum of $f(x) = x^3 - 3x$ on $[0, 3]$ is
   a) $-2$
   b) $0$
   c) $2$
   d) $18$

> [!answer]- Check
> **d) $18$.** Check the ends! $f(3) = 27 - 9$.

6. $v(t) = t^2 - 6t + 8$. When is the particle speeding up?
   a) $2 < t < 3$ and $t > 4$
   b) $t < 2$
   c) $t > 4$ only
   d) $t > 3$

> [!answer]- Check
> **a) $2 < t < 3$ and $t > 4$.** $v$ and $a = 2t - 6$ must have the same sign.

7. $\lim_{x\to0}\frac{e^x - 1 - x}{x^2} =$
   a) $\frac{1}{2}$
   b) $1$
   c) $0$
   d) $\infty$

> [!answer]- Check
> **a) $\frac{1}{2}$.** L'Hospital twice.

8. The linearization of $\sqrt{x}$ at 25 gives $\sqrt{26} \approx$
   a) $5.01$
   b) $5.1$
   c) $5.2$
   d) $5.5$

> [!answer]- Check
> **b) $5.1$.** $5 + \frac{1}{10}(1)$. It's a little too big, since the curve bends down.

9. $f'$ changes from *increasing* to *decreasing* at $x = 1$. There, $f$ has
   a) a corner
   b) a point of inflection
   c) a minimum
   d) a maximum

> [!answer]- Check
> **b) a point of inflection.** $f''$ changes sign.

10. Two numbers add up to 20. Their product is greatest when they're
   a) 5 and 15
   b) 8 and 12
   c) 10 and 10
   d) 1 and 19

> [!answer]- Check
> **c) 10 and 10.** $x(20 - x)$ peaks at 10.

## Free response, 9 points

$f'(x) = (x - 1)(x - 4)$ for all $x$, and $f(0) = 3$. (a) Where is $f$ increasing? Justify. (b) Where does $f$ have relative extremes? Say which, and why. (c) Where is $f$ concave down? (d) A ladder 5 m long slides down a wall. Its foot moves away at 0.6 m/s. How fast does its top fall when the foot is 3 m out?

## Solution

> [!answer]- Free response, scored
> **(a)** On $x < 1$ and $x > 4$ **[1]**, because $f' > 0$ there **[1]**
> **(b)** Maximum at $x = 1$: $f'$ goes from $+$ to $-$ **[1]**. Minimum at $x = 4$: from $-$ to $+$ **[1]**
> **(c)** $f'' = 2x - 5 < 0$ **[1]** for $x < \frac{5}{2}$ **[1]**
> **(d)** $x^2 + y^2 = 25$ **[1]**, $2xx' + 2yy' = 0$ **[1]**, with $y = 4$: $y' = -\frac{3(0.6)}{4} =$ **$-0.45$ m/s** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 5 Integration/Notes 1, Riemann Sums
> [!question] Warm up
> You drive at 60 km/h for 2 hours, then at 80 km/h for half an hour. How far did you go?

> [!answer]- Check
> $60 \cdot2 + 80 \cdot\frac{1}{2} =$ **160 km**. Rate times time, added up. That's all an integral is.

## Area as adding up

If the rate keeps changing, cut the time into short pieces, pretend it's steady on each piece, and add. On a graph, each piece is a rectangle.

![[riemann.svg|Which is too big or small depends on whether f goes up or down]]

> [!question] Fill in the gaps
> Each piece adds ______ times ______ . As the pieces get thinner, the sum becomes the ______ .

> [!answer]- Check
> **height**; **width**; **integral**

**Example 1 (worked).** $R(t)$ is how fast a printer prints, in pages per minute.

| $t$ (min) | 0 | 2 | 8 | 10 |
|---|---|---|---|---|
| $R(t)$ | 30 | 34 | 50 | 54 |

The widths are **2, 6 and 2**. They're not equal, so check every time.

- **Left:** $2(30) + 6(34) + 2(50) =$ **$364$**
- **Right:** $2(34) + 6(50) + 2(54) =$ **$476$**
- **Trapezoid:** $2 \cdot\frac{30 + 34}{2} + 6 \cdot\frac{34 + 50}{2} + 2 \cdot\frac{50 + 54}{2} = 64 + 252 + 104 =$ **$420$**

*Write out the products. The number alone earns nothing.*

> [!question] Example 2
> Same table. What does $\int_{0}^{10} R(t)\,dt$ mean, with units?

> [!answer]- Check
> The total number of **pages printed from $t = 0$ to $t = 10$ minutes**. (Pages per minute) × (minutes) $=$ pages.

> [!question] Example 3. A midpoint sum
>
> | $x$ | 0 | 1 | 2 | 3 | 4 |
> |---|---|---|---|---|---|
> | $f(x)$ | 5 | 8 | 6 | 3 | 1 |
>
> Use a midpoint sum with **two** equal pieces for $\int_{0}^{4} f$.

> [!answer]- Check
> Pieces [0, 2] and [2, 4], midpoints 1 and 3: $2(8) + 2(3) =$ **$22$**

Don't memorize it. **Draw it.** On a rising curve, each left rectangle takes its height from the low end of its piece. So it misses a bit on the right. Every one is too small, and so is the sum.

## Too big or too small?

> [!question] Fill in the gaps
> $f$ increasing: left sums are too ______ , right sums too ______ .
> $f$ concave up: trapezoids are too ______ .

> [!answer]- Check
> **small**; **big**; **big**. (Decreasing or concave down: the other way round.)

## From a sum to an integral

> [!key] Definition of the definite integral
> $\int_{a}^{b} f(x)\,dx = \lim_{n\to\infty}$ of **$\sum f(a + k\Delta x) \cdot\Delta x$**, with $\Delta x = \frac{b - a}{n}$

> [!why] Why do the errors disappear?
> Each rectangle misses a little corner. Cut the pieces in half, and you have twice as many corners, but each is only about a *quarter* as big (half as wide and half as tall). So the total error is halved. Keep going, and it heads for 0.

The strange sign $\int$ is a stretched $S$, for *sum*. $f(x)\,dx$ is one thin rectangle: height times a tiny width. So the integral sign says just what it does: "add up all of these."

**Example 4 (worked).** $\lim_{n\to\infty} \sum\left(2 + \frac{3k}{n}\right)^{2} \cdot\frac{3}{n}$

- $\Delta x = \frac{3}{n}$, so the interval is 3 long
- $2 + \frac{3k}{n}$ starts at 2, so it ends at 5
- $f$ is squaring: **$\int_{2}^{5} x^{2}\,dx$**

> [!question] Example 5
> Write $\lim_{n\to\infty} \sum\sqrt{1 + \frac{4k}{n}} \cdot\frac{4}{n}$ as an integral.

> [!answer]- Check
> **$\int_{1}^{5} \sqrt{x}\,dx$**. ($\int_{0}^{4} \sqrt{1 + x}\,dx$ is also right.)

## Using shapes and rules

> [!question] Example 6
> (a) $\int_{-3}^{3} \sqrt{9 - x^{2}}\,dx$
> (b) $\int_{0}^{5} (x - 2)\,dx$, with triangles

> [!answer]- Check
> (a) Half a circle of radius 3: **$\frac{9\pi}{2}$**
> (b) A triangle below the axis, $-\frac{1}{2}(2)(2) = -2$, and one above, $\frac{1}{2}(3)(3) = 4.5$: **$2.5$**. Area below the axis counts as *negative*.

> [!question] Example 7
> $\int_{1}^{4} f = 6$ and $\int_{1}^{9} f = 2$. Find (a) $\int_{4}^{9} f$ (b) $\int_{9}^{4} f$ (c) $\int_{1}^{4} [2f(x) + 3]\,dx$

> [!answer]- Check
> (a) $2 - 6 =$ **$-4$**
> (b) **$4$**
> (c) $2(6) + 3(3) =$ **$21$**

## More practice

> [!question] 1.
> Estimate $\int_0^6 f(x)\,dx$ with three equal **left** rectangles: $f(0) = 2$, $f(2) = 5$, $f(4) = 4$, $f(6) = 1$.

> [!answer]- Check
> Width 2, left heights: $2(2 + 5 + 4) =$ **22**

> [!question] 2.
> Use the same table and three **trapezoids**.

> [!answer]- Check
> $\frac{2}{2}(2 + 2 \cdot 5 + 2 \cdot 4 + 1) =$ **21**

> [!question] 3.
> $f$ is increasing. A right Riemann sum for its integral is
> a) too small
> b) exact
> c) can't tell
> d) too big

> [!answer]- Check
> **d) too big.** Each rectangle uses its highest value.
=== Unit 5 Integration/Notes 2, The Fundamental Theorem
> [!question] Warm up
> Find a function whose derivative is $6x^{2}$.

> [!answer]- Check
> **$2x^{3}$**, or $2x^{3} + 5$, or $2x^{3}$ + any constant. That's why there's a "$+C$".

## Antiderivatives

> [!question] Fill in the gaps
> $\int x^{n}\,dx =$ ______ $(n \ne-1)$
> $\int\frac{1}{x}\,dx =$ ______
> $\int e^{x}\,dx =$ ______
> $\int\cos x\,dx =$ ______
> $\int\sin x\,dx =$ ______
> $\int\sec^{2} x\,dx =$ ______
> $\int\frac{1}{1 + x^{2}}\,dx =$ ______

> [!answer]- Check
> **$\frac{x^{n+1}}{n + 1} + C$**; **$\ln|x| + C$**
> **$e^{x} + C$**; **$\sin x + C$**; **$-\cos x + C$**
> **$\tan x + C$**; **$\arctan x + C$**

*Always check by differentiating. It takes five seconds.*

> [!question] Example 1
> (a) $\int\left(6x^{2} - \frac{4}{x}\right)\,dx$
> (b) $\int\frac{x^{2} + 1}{\sqrt{x}}\,dx$
> (c) $\int(2 \sin x - 3e^{x})\,dx$

> [!answer]- Check
> (a) **$2x^{3} - 4 \ln|x| + C$**
> (b) Split: $x^{3/2} + x^{-1/2} \to$ **$\frac{2}{5}x^{5/2} + 2\sqrt{x} + C$**
> (c) **$-2 \cos x - 3e^{x} + C$**

> [!question] Example 2. With a starting value
> $f'(x) = 3x^{2} - 2$ and $f(1) = 4$. Find $f(x)$.

> [!answer]- Check
> $f = x^{3} - 2x + C$. $4 = 1 - 2 + C$, so $C = 5$. **$x^{3} - 2x + 5$**

## The Fundamental Theorem

> [!key] FTC
> $\int_{a}^{b} f(x)\,dx =$ **$F(b) - F(a)$**, where $F' = f$

## Why area and slope are opposites

This is the most surprising fact in calculus, so look at it slowly. Let $A(x)$ be the area under a curve from a up to $x$. Move x a tiny bit $h$ to the right. What's added is a thin strip: about $f(x)$ tall and $h$ wide. So the area grows by $f(x) \cdot h$, and its rate of growth is **$f(x)$**.

In words: *the area grows exactly as fast as the curve is high.* So the derivative of the area is the curve. To find an area, you need a function whose derivative is $f$. That's why undoing derivatives finds areas.

![[ftc-strip.svg|Move x a little, and one thin strip is added]]

Why? $F$ is the total so far, and $f$ is its rate. Add up all the little changes and you get the *whole* change.

**Example 3 (worked).** $\int_{1}^{4} (2x + 1)\,dx = [x^{2} + x]_{1}^{4} = 20 - 2 =$ **$18$**

> [!question] Example 4
> (a) $\int_{0}^{\pi} \sin x\,dx$
> (b) $\int_{1}^{e^{2}} \frac{3}{x}\,dx$
> (c) $\int_{0}^{1} \frac{4}{1 + x^{2}}\,dx$

> [!answer]- Check
> (a) $-\cos\pi+ \cos0 =$ **$2$**
> (b) $3 \ln(e^{2}) - 0 =$ **$6$**
> (c) $4 \arctan1 =$ **$\pi$**

## The version you'll use most

> [!question] Fill in the gap
> $f(b) =$ ______ $+\int_{a}^{b} f'(x)\,dx$

> [!answer]- Check
> **$f(a)$**. End $=$ start + change.

> [!question] Example 5
> A tank holds 50 L at $t = 0$ and fills at $r(t) = 6 + 2t$ liters per minute. How much is in it at $t = 5$?

> [!answer]- Check
> $50 + [6t + t^{2}]_{0}^{5} = 50 + 55 =$ **105 L**. Forgetting the 50 is the classic mistake.

> [!mistake] What's wrong?
> $\int_{-1}^{1} \left(\frac{1}{x^{2}}\right)\,dx = \left[-\frac{1}{x}\right]_{-1}^{1} = -2$

> [!answer]- Check
> $\frac{1}{x^{2}}$ is always positive, so the answer can't be negative. It has a **vertical asymptote at 0**, inside the interval, so the theorem doesn't apply. (BC: this is an *improper* integral, in Notes 7.)

## More practice

> [!question] 1.
> Find $\int_1^4 \left(\sqrt{x} + \frac{2}{x^2}\right)dx$.

> [!answer]- Check
> $\left[\frac{2}{3}x^{3/2} - \frac{2}{x}\right]_1^4 = \left(\frac{16}{3} - \frac{1}{2}\right) - \left(\frac{2}{3} - 2\right) = \frac{14}{3} + \frac{3}{2} =$ **$\frac{37}{6}$**

> [!question] 2.
> $f(1) = 3$ and $\int_1^5 f'(x)\,dx = 8$. $f(5)$ is
> a) $5$
> b) $8$
> c) $11$
> d) $24$

> [!answer]- Check
> **c) $11$.** Start plus change: $3 + 8$.

> [!question] 3.
> $\int_0^3 f = 7$ and $\int_0^8 f = 4$. Find $\int_3^8 f$ and $\int_8^3 2f$.

> [!answer]- Check
> $4 - 7 =$ **−3**. Backward and doubled: **6**.
=== Unit 5 Integration/Notes 3, Functions Made of Integrals
> [!question] Warm up
> $\int_{2}^{x} 3t^{2}\,dt =$ ? Now differentiate your answer.

> [!answer]- Check
> $x^{3} - 8$, and its derivative is **$3x^{2}$**. You're back where you started.

## Differentiating an integral

$g(x) = \int_{0}^{x} f(t)\,dt$ is an ordinary function. You put in $x$, and out comes the area so far. Its derivative asks how fast the area is growing as you move the right edge. That's the height of the curve **at the edge**, $f(x)$. If the edge itself moves at a different speed, as with $x^{3}$, the chain rule multiplies by that speed.

> [!key] The other half of the theorem
> $\frac{d}{dx}\int_a^{x} f(t)\,dt = f(x)$

With something else on top, use the chain rule: $\frac{d}{dx}$ of $\int_{a}^{g(x)} f(t)\,dt =$ **$f(g(x)) \cdot g'(x)$**

**Example 1 (worked).** $h(x) = \int_{1}^{x^{3}} \cos(t^{2})\,dt \to h'(x) = \cos(x^{6})$·**$3x^{2}$**

> [!question] Example 2
> Find the derivative. (a) $\int_{5}^{x} \sqrt{t^{3} + 1}\,dt$ (b) $\int_{x}^{4} e^{t^{2}}\,dt$ (c) $\int_{0}^{\sin x} \frac{1}{1 + t^{4}}\,dt$ (d) $\int_{x}^{x^{2}} \ln t\,dt$

> [!hint]- For (b) and (d)
> (b) Swap the ends and change the sign. (d) Top part minus bottom part.

> [!answer]- Check
> (a) **$\sqrt{x^{3} + 1}$**. The 5 doesn't matter.
> (b) **$-e^{x^{2}}$**
> (c) **$\frac{\cos x}{1 + \sin^{4} x}$**
> (d) $\ln(x^{2}) \cdot2x - \ln x =$ **$4x \ln x - \ln x$**

## The graph question

It's on nearly every exam: *$g(x) = \int_{0}^{x} f(t)\,dt$*, and you're given the graph of **$f$**.

> [!question] Fill in the gaps
> $g(4)$ is the ______ under $f$ from 0 to 4. $g'(4)$ is the ______ of $f$ at 4. $g''(4)$ is the ______ of $f$ at 4.

> [!answer]- Check
> **area**; **height**; **slope**. First, write **$g' = f$** on your paper. That alone can earn a point.

**Example 3.** The graph of $f$ is made of straight lines through $(0,\, 2)$, $(2,\, 2)$, $(4,\, -2)$ and $(6,\, 0)$. $g(x) = \int_{0}^{x} f(t)\,dt$.

> [!question] Draw it, then answer
> (a) Find $g(2)$, $g(4)$ and $g(6)$.
> (b) Find $g'(3)$ and $g''(3)$.
> (c) Where on $(0,\, 6)$ does $g$ have a relative max? Why?
> (d) What's the absolute min of $g$ on [0, 6]?
> (e) Where does $g$ have an inflection point? Why?

> [!hint]- For the areas
> From 2 to 4 the line crosses zero at $x = 3$: a triangle of $+1$, then one of $-1$.

> [!answer]- Check
> (a) $g(2) =$ **$4$**. $g(4) = 4 + 1 - 1 =$ **$4$**. $g(6) = 4 - \frac{1}{2}(2)(2) =$ **$2$**.
> (b) $g'(3) = f(3) =$ **$0$**. $g''(3) =$ slope $=$ **$-2$**.
> (c) **$x = 3$**, because $g' = f$ changes from positive to negative there.
> (d) Check the ends and $x = 3$: $g(0) = 0$, $g(3) = 5$, $g(6) = 2$. Min: **0, at $x = 0$**.
> (e) **$x = 4$**, because $g' = f$ changes from decreasing to increasing there.

> [!question] Example 4
> With the same $g$, let $h(x) = x^{2} \cdot g(x)$. Find $h'(4)$.

> [!answer]- Check
> $2x \cdot g(x) + x^{2} \cdot g'(x) = 8(4) + 16(-2) =$ **$0$**

## More practice

> [!question] 1.
> $g(x) = \int_2^x \sqrt{t^3 + 1}\,dt$. Find $g(2)$ and $g'(2)$.

> [!answer]- Check
> $g(2) =$ **0** (no width), and $g'(2) = \sqrt{9} =$ **3**.

> [!question] 2.
> $\frac{d}{dx}\int_0^{x^2} \cos t\,dt$ is
> a) $-2x\sin(x^2)$
> b) $\sin(x^2)$
> c) $\cos(x^2)$
> d) $2x\cos(x^2)$

> [!answer]- Check
> **d) $2x\cos(x^2)$.** Put the top in, then multiply by its derivative (chain rule).

> [!question] 3.
> $g(x) = \int_0^x f(t)\,dt$, and $f$ is positive on (0, 3) and negative on (3, 6). Where is $g$ largest on [0, 6]?

> [!answer]- Check
> At **$x = 3$**: it adds up area until there, and loses it afterward ($g' = f$ goes from + to −).
=== Unit 5 Integration/Notes 4, u-Substitution
> [!question] Warm up
> Differentiate $(x^{2} + 3)^{5}$.

> [!answer]- Check
> **$5(x^{2} + 3)^{4} \cdot2x$**. So $\int5(x^{2} + 3)^{4} \cdot2x\,dx$ must be $(x^{2} + 3)^{5} + C$. You just ran the chain rule backwards.

Each derivative rule gives an integration rule when you read it backward. The chain rule gives $F(u(x)) \to f(u(x)) \cdot u'(x)$. So when you see something inside something else, *with the inside's derivative standing next to it*, you're looking at a finished chain rule. Substitution rolls it back up.

> [!why] Why must you replace $dx$ too?
> $dx$ is the width of a strip in the world of $x$. When you change to $u$, the strips get stretched. If $u = 2x$, each strip is twice as wide in $u$. So $du = 2\,dx$, and leaving out the 2 would give twice the area.

> [!key] Steps
> 1. $u =$ the *inside*
> 2. $du =$ its derivative times $dx$
> 3. Swap **everything**. No $x$ may be left.
> 4. Integrate
> 5. Put $x$ back

**Example 1 (worked).** $\int x \cdot e^{x^{2}}\,dx$

- $u = x^{2}$, so $du = 2x\,dx$, so $x\,dx = \frac{1}{2}\,du$
- $\frac{1}{2} \int e^{u}\,du = \frac{1}{2}e^{u} + C =$ **$\frac{1}{2}e^{x^{2}} + C$**

> [!question] Example 2
> (a) $\int x^{2}(x^{3} - 1)^{4}\,dx$
> (b) $\int\cos(5x)\,dx$
> (c) $\int\frac{\ln x}{x}\,dx$
> (d) $\int\sin^{3} x \cos x\,dx$
> (e) $\int\tan x\,dx$

> [!hint]- For (e)
> $\tan x = \frac{\sin x}{\cos x}$. Let $u = \cos x$.

> [!answer]- Check
> (a) **$\frac{(x^{3} - 1)^{5}}{15} + C$**
> (b) **$\frac{1}{5}\sin(5x) + C$**
> (c) $u = \ln x$: **$\frac{(\ln x)^{2}}{2} + C$**
> (d) $u = \sin x$: **$\frac{\sin^{4} x}{4} + C$**
> (e) **$-\ln|\cos x| + C$**

## With limits, change the limits

**Example 3 (worked).** $\int_{0}^{2} \frac{x}{x^{2} + 1}\,dx$

- $u = x^{2} + 1$. When $x = 0$, $u =$ **$1$**. When $x = 2$, $u =$ **$5$**.
- $\frac{1}{2} \int_{1}^{5} \frac{1}{u}\,du =$ **$\frac{1}{2} \ln5$**

No need to go back to $x$. *Leaving 0 and 2 on a $u$-integral loses a point.*

> [!question] Example 4
> (a) $\int_{0}^{1} x\sqrt{1 - x^{2}}\,dx$
> (b) $\int_{1}^{e} \frac{(\ln x)^{2}}{x}\,dx$

> [!answer]- Check
> (a) $u = 1 - x^{2}$, from 1 to 0: $-\frac{1}{2}\int_{1}^{0} \sqrt{u}\,du =$ **$\frac{1}{3}$**
> (b) $u$ from 0 to 1: **$\frac{1}{3}$**

## When there's an $x$ left over

> [!question] Example 5
> $\int x\sqrt{x + 1}\,dx$

> [!hint]- Solve for $x$
> $u = x + 1$, so $x = u - 1$.

> [!answer]- Check
> $\int(u - 1)\sqrt{u}\,du =$ **$\frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2} + C$**

## Rearranging first

> [!question] Example 6
> (a) $\int\frac{1}{x^{2} + 4x + 5}\,dx$
> (b) $\int\frac{x^{2}}{x + 1}\,dx$

> [!hint]- One idea each
> (a) Complete the square: $(x + 2)^{2} + 1$. (b) Long division: $x - 1 + \frac{1}{x + 1}$.

> [!answer]- Check
> (a) **$\arctan(x + 2) + C$**
> (b) **$\frac{x^{2}}{2} - x + \ln|x + 1| + C$**

> [!mistake] What's wrong?
> $\int e^{x^{2}}\,dx$: "$u = x^{2}$, so it's $\frac{e^{x^{2}}}{2x} + C$."

> [!answer]- Check
> You can't divide by $2x$ as if it were a number. Without an $x$ beside the $dx$, this doesn't work. In fact, no ordinary formula exists for this one.

## More practice

> [!question] 1.
> Find $\int x\sqrt{x^2 + 9}\,dx$.

> [!answer]- Check
> $u = x^2 + 9$, $du = 2x\,dx$: $\frac{1}{2}\int \sqrt{u}\,du =$ **$\frac{1}{3}(x^2 + 9)^{3/2} + C$**

> [!question] 2.
> Find $\int_0^1 \frac{x^2}{x^3 + 1}\,dx$.

> [!answer]- Check
> $u = x^3 + 1$ goes from 1 to 2: $\frac{1}{3}\int_1^2 \frac{du}{u} =$ **$\frac{\ln2}{3}$**. Change the limits too, and you never go back to $x$.

> [!question] 3.
> $\int \cos(5x)\,dx$ is
> a) $5\sin(5x) + C$
> b) $\frac{1}{5}\sin(5x) + C$
> c) $-\frac{1}{5}\sin(5x) + C$
> d) $\sin(5x) + C$

> [!answer]- Check
> **b) $\frac{1}{5}\sin(5x) + C$.** Differentiate it to check: the 5 from the chain rule cancels the $\frac{1}{5}$.
=== Unit 5 Integration/Notes 5, Average Value and Motion
> [!question] Warm up
> $\int_{0}^{3} x^{2}\,dx$

> [!answer]- Check
> **$9$**

## Average value

To average a list, you add it up and divide by how many there are. For a function, the integral does the adding, and you divide by the *length*.

To average ten numbers you add them and divide by ten. A curve has infinitely many heights. Adding them all up is what $\int$ does, and dividing by the length $b - a$ does the rest. As a picture: pour the area flat, like sand in a box. The level it settles at is the average value.

> [!key] Average value of $f$ on [a, b]
> **$\frac{1}{b - a} \cdot\int_{a}^{b} f(x)\,dx$**

**Example 1 (worked).** Average value of $x^{2}$ on [0, 3]: $\frac{1}{3}(9) =$ **$3$**. A rectangle of height 3 has the same area as the curve.

> [!question] Example 2
> $f(x) = x^{2}$ on [0, 3] again. Where does $f$ *equal* its average value?

> [!answer]- Check
> $c^{2} = 3 \to$ **$c = \sqrt{3}$**. If $f$ is continuous, there's always such a $c$. That's the MVT for integrals.

> [!question] Example 3. Don't mix these up
> $v(t) = 3t^{2}$ is a velocity on [0, 2]. Find (a) the average velocity (b) the average acceleration.

> [!answer]- Check
> (a) Average *value* of $v$: $\frac{1}{2}\int_{0}^{2} 3t^{2}\,dt =$ **$4$**
> (b) Average *rate of change* of $v$: $\frac{12 - 0}{2} =$ **$6$**

## Motion, now with integrals

![[velocity.svg|Going back counts against displacement, but not against distance]]

> [!question] Fill in the gaps
> Displacement $= \int$ ______ $dt$. Total distance $= \int$ ______ $dt$.
> Position at $b =$ ______ $+\int_{a}^{b} v(t)\,dt$.

> [!answer]- Check
> **$v(t)$**; **$|v(t)|$**; **position at a**

**Example 4.** $v(t) = 3t^{2} - 12t + 9$ for $0 \le t \le4$, and $x(0) = 2$.

> [!question] Do each part
> (a) Find $x(4)$. (b) Find the total distance travelled. (c) When is the particle farthest left?

> [!hint]- For (b)
> $v = 3(t - 1)(t - 3)$. Split it at 1 and 3. An antiderivative is $t^{3} - 6t^{2} + 9t$.

> [!answer]- Check
> (a) $2 + [t^{3} - 6t^{2} + 9t]_{0}^{4} = 2 + 4 =$ **$6$**
> (b) The antiderivative at 0, 1, 3, 4 is 0, 4, 0, 4. So $|4| + |-4| + |4| =$ **$12$**
> (c) Positions: $x(0) = 2$, $x(1) = 6$, $x(3) = 2$, $x(4) = 6$. Farthest left is 2, at **$t = 0$ and $t = 3$**.

> [!question] Example 5
> $a(t) = 6t - 4$, $v(0) = 1$ and $x(0) = 5$. Find $x(t)$.

> [!answer]- Check
> $v = 3t^{2} - 4t + 1$, so **$x = t^{3} - 2t^{2} + t + 5$**. Each time you integrate, use a starting value to find $C$.

## More practice

> [!question] 1.
> Find the average value of $f(x) = 3x^2$ on [0, 4].

> [!answer]- Check
> $\frac{1}{4}\int_0^4 3x^2\,dx = \frac{64}{4} =$ **16**

> [!question] 2.
> $v(t) = 6 - 2t$ m/s and $x(0) = 4$ m. Find $x(5)$, and the distance traveled from 0 to 5.

> [!answer]- Check
> $x(5) = 4 + [6t - t^2]_0^5 = 4 + 5 =$ **9 m**.
> It turns at $t = 3$: $9$ m forward, then $4$ m back. **13 m**.

> [!question] 3.
> The average **velocity** on $[a, b]$ is
> a) $\frac{v(b) - v(a)}{b - a}$
> b) $\frac{1}{b - a}\int_a^b v(t)\,dt$
> c) $\int_a^b v(t)\,dt$
> d) $\frac{v(a) + v(b)}{2}$

> [!answer]- Check
> **b) $\frac{1}{b - a}\int_a^b v(t)\,dt$.** Displacement over time. The change in $v$ over time would be the average *acceleration*.
=== Unit 5 Integration/Notes 6, Integration by Parts (BC)
> [!question] Warm up
> Differentiate $x \cdot e^{x}$.

> [!answer]- Check
> $e^{x} + x \cdot e^{x}$. So $\int(e^{x} + x \cdot e^{x})\,dx = x \cdot e^{x}$, which means $\int x \cdot e^{x}\,dx =$ **$x \cdot e^{x} - e^{x} + C$**. That's integration by parts.

$u$-substitution undoes the *chain* rule. This undoes the *product* rule.

It's the product rule, backward. $(uv)' = u'v + uv'$. Integrate both sides: $uv = \int v\,du + \int u\,dv$. Move one over, and there it is. You trade one integral for another, so choose $u$ so that the new one is **easier**: something that gets simpler when you differentiate it, like $x$ or $\ln x$.

> [!key] By parts
> **$\int u\,dv = uv - \int v\,du$**
> Choose $u$ as whichever comes first: **L**ogs, **I**nverse trig, **A**lgebra $(x,\, x^{2})$, **T**rig, **E**xponentials.

> [!question] Fill in the gap
> You want $u$ to get ______ when you differentiate it.

> [!answer]- Check
> **simpler**

**Example 1 (worked).** $\int x \cdot\cos x\,dx$

- $u = x$, $du = dx$  ·  $dv = \cos x\,dx$, $v = \sin x$
- $x \sin x - \int\sin x\,dx =$ **$x \sin x + \cos x + C$**

> [!question] Example 2
> (a) $\int x \cdot e^{2x}\,dx$
> (b) $\int x^{2} \cdot\ln x\,dx$
> (c) $\int\ln x\,dx$

> [!hint]- For (c)
> $u = \ln x$, and $dv$ is just $dx$.

> [!answer]- Check
> (a) **$\frac{1}{2}x \cdot e^{2x} - \frac{1}{4}e^{2x} + C$**
> (b) $u = \ln x$: $\left(\frac{x^{3}}{3}\right)\ln x - \int\frac{x^{2}}{3}\,dx =$ **$\left(\frac{x^{3}}{3}\right)\ln x - \frac{x^{3}}{9} + C$**
> (c) **$x \ln x - x + C$**

## Twice, or the table way

**Example 3 (worked).** $\int x^{2} \cdot e^{x}\,dx$. When $u$ is a power, use a table: differentiate down one side, integrate down the other.

| Sign | $u$ | $dv$ |
|---|---|---|
| + | $x^{2}$ | $e^{x}$ |
| − | $2x$ | $e^{x}$ |
| + | 2 | $e^{x}$ |
| | 0 | $e^{x}$ |

Multiply each $u$ by the $dv$ *one row down*, with its sign: **$x^{2}e^{x} - 2x \cdot e^{x} + 2e^{x} + C$**

> [!question] Example 4
> $\int x^{2} \cdot\sin x\,dx$

> [!answer]- Check
> **$-x^{2} \cos x + 2x \sin x + 2 \cos x + C$**

> [!question] Example 5. Going in circles
> $\int e^{x} \cdot\cos x\,dx$

> [!hint]- Do it twice
> After two rounds, the integral you started with comes back. Call it I, and solve for I.

> [!answer]- Check
> $I = e^{x} \cos x + \int e^{x} \sin x\,dx = e^{x} \cos x + e^{x} \sin x - I$
> $2I = e^{x}(\cos x + \sin x) \to$ **$\frac{1}{2}e^{x}(\sin x + \cos x) + C$**

> [!question] Example 6. From a table of values
> $f(0) = 2$, $f(3) = 5$, and $\int_{0}^{3} f(x)\,dx = 8$. Find $\int_{0}^{3} x \cdot f'(x)\,dx$.

> [!answer]- Check
> $u = x$, $dv = f'(x)\,dx$: $[x \cdot f(x)]_{0}^{3} - \int f\,dx = 15 - 8 =$ **$7$**. The $f(0)$ wasn't needed.

## More practice

> [!question] 1.
> Find $\int xe^{3x}\,dx$.

> [!answer]- Check
> $u = x$, $dv = e^{3x}dx$: $\frac{x}{3}e^{3x} - \int \frac{1}{3}e^{3x}dx =$ **$\frac{x}{3}e^{3x} - \frac{1}{9}e^{3x} + C$**

> [!question] 2.
> Find $\int_1^e \ln x\,dx$.

> [!answer]- Check
> $u = \ln x$, $dv = dx$: $[x\ln x - x]_1^e = 0 - (-1) =$ **1**

> [!question] 3.
> For $\int x^2\cos x\,dx$, the best $u$ is
> a) $dx$
> b) $x^2$
> c) $x^2\cos x$
> d) $\cos x$

> [!answer]- Check
> **b) $x^2$.** Its derivatives shrink to 0 after two more steps. Cosine only turns into sine.
=== Unit 5 Integration/Notes 7, Partial Fractions and Improper Integrals (BC)
> [!question] Warm up
> Add $\frac{1}{x - 2}$ and $\frac{3}{x + 1}$.

> [!answer]- Check
> $\frac{4x - 5}{(x - 2)(x + 1)}$. Partial fractions run this *backwards*, because the two small fractions are easy to integrate.

## Partial fractions

You can add $\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$. This does the reverse: it starts with the $\frac{5}{6}$ and asks which simple fractions made it. Why bother? Because nobody knows an antiderivative for the big fraction at sight, but each small one is just a logarithm.

**Example 1 (worked).** $\int\frac{4x - 5}{(x - 2)(x + 1)}\,dx$

1. Write it as $\frac{A}{x - 2} + \frac{B}{x + 1}$
2. Multiply through: $4x - 5 = A(x + 1) + B(x - 2)$
3. Put in $x = 2$: $3 = 3A$, so $A =$ **$1$**. Put in $x = -1$: $-9 = -3B$, so $B =$ **$3$**.
4. **$\ln|x - 2| + 3 \ln|x + 1| + C$**

> [!question] Example 2
> (a) $\int\frac{1}{x^{2} - 1}\,dx$
> (b) $\int\frac{x + 7}{x^{2} + x - 6}\,dx$

> [!answer]- Check
> (a) **$\frac{1}{2} \ln|x - 1| - \frac{1}{2} \ln|x + 1| + C$**
> (b) $(x - 2)(x + 3)$: $A = \frac{9}{5}$, $B = -\frac{4}{5}$. **$\frac{9}{5}\ln|x - 2| - \frac{4}{5}\ln|x + 3| + C$**

> [!question] Fill in the gap
> If the top's power is as big as the bottom's, or bigger, do ______ first.

> [!answer]- Check
> **long division**

> [!question] Example 3
> $\int\frac{x^{2}}{x^{2} - 4}\,dx$

> [!answer]- Check
> $1 + \frac{4}{x^{2} - 4} = 1 + \frac{1}{x - 2} - \frac{1}{x + 2} \to$ **$x + \ln|x - 2| - \ln|x + 2| + C$**

On the AP exam, the factors on the bottom are always different and to the first power. Your class may go further, with repeated factors.

## Improper integrals

An infinite shape can have a finite area. Never plug in $\infty$. Use a limit.

**Example 4 (worked).** $\int_{1}^{\infty} \frac{1}{x^{2}}\,dx$

$= \lim_{b\to\infty} \left[-\frac{1}{x}\right]_{1}^{b} = \lim\left(-\frac{1}{b} + 1\right) =$ **$1$**. It *converges*.

> [!question] Example 5
> (a) $\int_{1}^{\infty} \frac{1}{x}\,dx$
> (b) $\int_{0}^{\infty} e^{-2x}\,dx$
> (c) $\int_{0}^{\infty} x \cdot e^{-x}\,dx$

> [!answer]- Check
> (a) $\lim\ln b = \infty$: **diverges**
> (b) $\lim\left[-\frac{1}{2}e^{-2b} + \frac{1}{2}\right] =$ **$\frac{1}{2}$**
> (c) By parts: $\lim[-x \cdot e^{-x} - e^{-x}]_{0}^{b} =$ **$1$**. ($\frac{b}{e^{b}} \to0$, by L'Hospital's.)

> [!why] How can an endless region have a finite area?
> Eat half a cake, then half of what's left, and so on. You go on forever and never eat more than one cake. If the slices shrink **fast enough**, the total stays finite. $\frac{1}{x^{2}}$ shrinks fast enough. $\frac{1}{x}$ doesn't: from 1 to 2, 2 to 4, 4 to 8, each stretch adds the *same* area, 0.69, and there are infinitely many.

> [!key] Remember this one
> $\int_{1}^{\infty} \frac{1}{x^{p}}\,dx$ converges if **$p > 1$**, and diverges if **$p \le1$**. You'll need it for series.

**An asymptote inside counts too.** Split there, and use a one-sided limit.

> [!question] Example 6
> (a) $\int_{0}^{4} \frac{1}{\sqrt{x}}\,dx$
> (b) $\int_{-1}^{1} \frac{1}{x^{2}}\,dx$

> [!answer]- Check
> (a) $\lim_{a\to0^{+}} \left[2\sqrt{x}\right]_{a}^{4} =$ **$4$**
> (b) Split at 0. $\int_{0}^{1}$ is $\lim\left(-1 + \frac{1}{a}\right) = \infty$, so it **diverges**.

## More practice

> [!question] 1.
> Find $\int \frac{5x - 3}{(x - 3)(x + 1)}\,dx$.

> [!answer]- Check
> $5x - 3 = A(x + 1) + B(x - 3)$. At 3: $12 = 4A$, $A = 3$. At −1: $-8 = -4B$, $B = 2$. **$3\ln|x - 3| + 2\ln|x + 1| + C$**

> [!question] 2.
> Find $\int_0^\infty e^{-2x}\,dx$.

> [!answer]- Check
> $\lim_{b\to\infty}\left[-\frac{1}{2}e^{-2x}\right]_0^b = 0 + \frac{1}{2} =$ **$\frac{1}{2}$**

> [!question] 3.
> Which one converges?
> a) $\int_1^\infty \frac{dx}{x}$
> b) $\int_0^1 \frac{dx}{x}$
> c) $\int_1^\infty \frac{dx}{\sqrt{x}}$
> d) $\int_1^\infty \frac{dx}{x^{1.1}}$

> [!answer]- Check
> **d) $\int_1^\infty \frac{dx}{x^{1.1}}$.** Out to infinity, the power has to be more than 1, even by a little.
=== Unit 5 Integration/Practice
Name the method *before* you start: power rule, $u$-sub, parts or partial fractions.

> [!question] 1.
> $\int\left(3\sqrt{x} - \frac{2}{x^{3}}\right)\,dx$

> [!answer]- Check
> **$2x^{3/2} + \frac{1}{x^{2}} + C$**

> [!question] 2.
> $\int_{0}^{1} e^{3x}\,dx$

> [!answer]- Check
> **$\frac{e^{3} - 1}{3}$**

> [!question] 3.
> $\int\frac{x}{x^{2} + 9}\,dx$ and $\int\frac{1}{x^{2} + 9}\,dx$

> [!answer]- Check
> **$\frac{1}{2} \ln(x^{2} + 9) + C$** and **$\frac{1}{3}\arctan\left(\frac{x}{3}\right) + C$**. They look alike, but they aren't.

> [!question] 4.
> $\int\sec^{2}(3x)\,dx$

> [!answer]- Check
> **$\frac{1}{3}\tan(3x) + C$**

> [!question] 5.
> $f(1) = 4$ and $\int_{1}^{6} f'(x)\,dx = -3$. Find $f(6)$.

> [!answer]- Check
> **$1$**

> [!question] 6.
> $G(x) = \int_{2}^{x^{2}} \sqrt{1 + t^{3}}\,dt$. Find $G'(1)$.

> [!answer]- Check
> $\sqrt{1 + 1} \cdot2 =$ **$2\sqrt{2}$**

> [!question] 7.
> $f$ is increasing and concave down. Put these in order for $\int f$: left sum, right sum, trapezoid sum, the true value.

> [!answer]- Check
> **Left $<$ trapezoid $<$ true $<$ right**

> [!question] 8.
> Average value of $\cos x$ on $\left[0,\, \frac{\pi}{2}\right]$

> [!answer]- Check
> $\frac{2}{\pi}(1) =$ **$\frac{2}{\pi}$**

> [!question] 9. (BC)
> $\int x \cdot\sin(2x)\,dx$

> [!answer]- Check
> **$-\frac{1}{2}x \cos(2x) + \frac{1}{4} \sin(2x) + C$**

> [!question] 10. (BC)
> $\int_{3}^{\infty} \frac{2}{x^{2} - 1}\,dx$

> [!answer]- Check
> $\frac{1}{x - 1} - \frac{1}{x + 1}$, so $\lim\ln\left[\frac{b - 1}{b + 1}\right] - \ln\left(\frac{2}{4}\right) = 0 + \ln2 =$ **$\ln2$**

> [!question] 11. (BC)
> $\int\arctan x\,dx$

> [!answer]- Check
> Parts, with $u = \arctan x$: **$x \arctan x - \frac{1}{2} \ln(1 + x^{2}) + C$**
=== Unit 5 Integration/Quiz, 20 Points
**30 minutes. No calculator. Notes closed.** Question 4 is BC only. Without it, it's out of 14.

> [!question] 1. (2 points each)
> (a) $\int\frac{x^{3}}{x^{4} + 2}\,dx$
> (b) $\int_{0}^{\pi/6} \cos(3x)\,dx$
> (c) $\frac{d}{dx}$ of $\int_{0}^{x^{2}} \sin(t^{2})\,dt$

> [!answer]- Solutions
> (a) 1 point for $u = x^{4} + 2$, 1 point for **$\frac{1}{4} \ln(x^{4} + 2) + C$**. No "$+C$", no second point.
> (b) 1 point for $\frac{1}{3}\sin(3x)$, 1 point for **$\frac{1}{3}$**
> (c) 1 point for $\sin(x^{4})$, 1 point for the **$\cdot2x$**

> [!question] 2. (4 points)
>
> | $t$ (hours) | 0 | 3 | 4 | 8 |
> |---|---|---|---|---|
> | $S(t)$ (cm per hour) | 2 | 5 | 6 | 3 |
>
> Snow falls at the rate $S(t)$. There were 10 cm on the ground at $t = 0$.
> (a) Estimate $\int_{0}^{8} S(t)\,dt$ with a trapezoidal sum. (b) What does that integral mean? (c) About how deep is the snow at $t = 8$?

> [!answer]- Solutions
> (a) 1 point: $\frac{3(2 + 5)}{2} + \frac{1(5 + 6)}{2} + \frac{4(6 + 3)}{2}$. 1 point: $10.5 + 5.5 + 18 =$ **$34$**
> (b) 1 point: **the total snowfall, in cm, from $t = 0$ to $t = 8$ hours**
> (c) 1 point: **44 cm**

> [!question] 3. (4 points)
> $v(t) = 4 - 2t$ for $0 \le t \le5$, and $x(0) = 1$. Find (a) $x(5)$ (b) the total distance.

> [!answer]- Solutions
> (a) 1 point: $1 + \int_{0}^{5} v\,dt$. 1 point: $1 + (20 - 25) =$ **$-4$**
> (b) 1 point: splitting at $t = 2$. 1 point: $4 + 9 =$ **$13$**

> [!question] 4. (2 points each, BC)
> (a) $\int x \cdot e^{-x}\,dx$
> (b) $\int\frac{6}{x^{2} + 2x - 8}\,dx$
> (c) $\int_{1}^{\infty} \frac{3}{x^{4}}\,dx$

> [!answer]- Solutions
> (a) 1 point for the parts setup, 1 point for **$-x \cdot e^{-x} - e^{-x} + C$**
> (b) 1 point for $\frac{1}{x - 2} - \frac{1}{x + 4}$, 1 point for **$\ln|x - 2| - \ln|x + 4| + C$**
> (c) 1 point for writing it as a **limit**, 1 point for **$1$**

**18 to 20:** on to Unit 6. **14 to 17:** redo what you missed tomorrow. **Under 14:** do ten integrals a day this week. This is the unit where practice pays off most.
=== Unit 5 Integration/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\int(6x^2 - 4)\,dx =$
   a) $2x^3 + C$
   b) $12x + C$
   c) $3x^3 - 4x + C$
   d) $2x^3 - 4x + C$

> [!answer]- Check
> **d) $2x^3 - 4x + C$.** Check by differentiating.

2. $\int_1^e\frac{3}{x}\,dx =$
   a) $e$
   b) $3$
   c) $1$
   d) $3e - 3$

> [!answer]- Check
> **b) $3$.** $3\ln e - 3\ln1$.

3. $\int_0^2f = 5$ and $\int_2^6f = -3$. $\int_0^6 2f =$
   a) $-15$
   b) $2$
   c) $4$
   d) $16$

> [!answer]- Check
> **c) $4$.** $2(5 - 3)$.

4. $\frac{d}{dx}\int_1^{x^2}\cos t\,dt =$
   a) $\cos(x^2)$
   b) $-2x\sin(x^2)$
   c) $\sin(x^2)$
   d) $2x\cos(x^2)$

> [!answer]- Check
> **d) $2x\cos(x^2)$.** Put in the top, times its derivative.

5. $\int x\sqrt{x^2 + 1}\,dx =$
   a) $(x^2 + 1)^{3/2} + C$
   b) $\frac{2}{3}(x^2 + 1)^{3/2} + C$
   c) $\frac{1}{2}(x^2 + 1)^{1/2} + C$
   d) $\frac{1}{3}(x^2 + 1)^{3/2} + C$

> [!answer]- Check
> **d) $\frac{1}{3}(x^2 + 1)^{3/2} + C$.** $u = x^2 + 1$, so $\frac{1}{2}\int u^{1/2}du$.

6. A left Riemann sum for a *decreasing* function is
   a) impossible to judge
   b) too small
   c) exact
   d) too big

> [!answer]- Check
> **d) too big.** Each rectangle has the height of its higher end.

7. The average value of $3x^2$ on $[0, 2]$ is
   a) $4$
   b) $6$
   c) $8$
   d) $12$

> [!answer]- Check
> **a) $4$.** $\frac{1}{2}\int_0^2 3x^2dx$.

8. $v(t) = 6 - 2t$. The *distance* from $t = 0$ to $t = 5$ is
   a) $4$
   b) $5$
   c) $9$
   d) $13$

> [!answer]- Check
> **d) $13$.** $9$ forward until $t = 3$, then $4$ back.

9. $\int_0^1xe^{x^2}dx =$
   a) $e - 1$
   b) $\frac{e}{2}$
   c) $\frac{e - 1}{2}$
   d) $\frac{1}{2}$

> [!answer]- Check
> **c) $\frac{e - 1}{2}$.** $u = x^2$ from 0 to 1.

10. (BC) $\int xe^x\,dx =$
   a) $xe^x - e^x + C$
   b) $xe^x + C$
   c) $xe^x + e^x + C$
   d) $\frac{x^2}{2}e^x + C$

> [!answer]- Check
> **a) $xe^x - e^x + C$.** By parts, with $u = x$.

## Free response, 9 points

Water flows into a tank at $R(t)$ liters a minute. $R(0) = 10$, $R(2) = 16$, $R(5) = 22$, $R(8) = 25$, and $R$ is differentiable. (a) Estimate $R'(3.5)$, with units. (b) Estimate $\int_0^8R\,dt$ with a trapezoidal sum of three pieces. What does it mean? (c) Must there be a time when $R = 20$? Justify. (d) Let $g(x) = \int_0^{2x}R(t)\,dt$. Find $g'(1)$.

## Solution

> [!answer]- Free response, scored
> **(a)** $\frac{22 - 16}{3} =$ **2** **[1]** liters per minute *per minute* **[1]**
> **(b)** $\frac{10 + 16}{2}(2) + \frac{16 + 22}{2}(3) + \frac{22 + 25}{2}(3)$ **[1]** $= 26 + 57 + 70.5 =$ **153.5** **[1]**: the liters that flow in during the 8 minutes **[1]**
> **(c)** **Yes**: $R$ is differentiable, so continuous **[1]**, and 20 lies between 16 and 22: IVT **[1]**
> **(d)** $g'(x) = 2R(2x)$ **[1]**, so $2R(2) =$ **32** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 6 Using Integrals/Notes 1, Area and Arc Length
> [!question] Warm up
> Where do $y = x^{2}$ and $y = x + 6$ cross?

> [!answer]- Check
> $x^{2} - x - 6 = (x - 3)(x + 2) = 0 \to$ **$x = -2$ and $x = 3$**

![[area.svg|Add up thin strips, each as tall as the gap]]

> [!question] Fill in the gaps
> Each strip's height is ______ minus ______ , and its width is ______ .

> [!answer]- Check
> **top**; **bottom**; **$dx$**

Every use of integrals is the same move. **Cut it into thin pieces you can handle, write one piece, and add.** Here one piece is a strip $dx$ wide, and it reaches from the bottom curve to the top curve. So its height is top − bottom. That works even below the axis, because a height is always a difference.

> [!key] Area between curves
> **$\int$ (top − bottom) $dx$**, or sideways: **$\int$ (right − left) $dy$**

**Example 1 (worked).** Between $y = x + 6$ and $y = x^{2}$

- They cross at $-2$ and 3. Test $x = 0$: $6 > 0$, so the line is on top.
- $\int_{-2}^{3} [(x + 6) - x^{2}]\,dx = \left[\frac{x^{2}}{2} + 6x - \frac{x^{3}}{3}\right] = \frac{27}{2} - \left(-\frac{22}{3}\right) =$ **$\frac{125}{6}$**

> [!question] Example 2
> (a) Between $y = 4x - x^{2}$ and $y = x$
> (b) Between $y = x^{3}$ and $y = x$ (the whole area)

> [!hint]- For (b)
> They cross at $-1$, 0 and 1, and they swap places at 0. Use symmetry.

> [!answer]- Check
> (a) From 0 to 3: $\int(3x - x^{2})\,dx = \frac{27}{2} - 9 =$ **$\frac{9}{2}$**
> (b) $2\int_{0}^{1} (x - x^{3})\,dx = 2\left(\frac{1}{2} - \frac{1}{4}\right) =$ **$\frac{1}{2}$**. One integral from $-1$ to 1 gives 0, which can't be an area.

> [!question] Example 3. Sideways
> Between $x = y^{2}$ and $x = y + 2$

> [!answer]- Check
> They cross at $y = -1$ and $y = 2$, and the line is on the *right*. $\int_{-1}^{2} [(y + 2) - y^{2}]\,dy =$ **$\frac{9}{2}$**. With $dx$ you'd need two integrals.

> [!mistake] What's wrong?
> "$(x + 2) - (x^{2} - 2x) = x + 2 - x^{2} - 2x$"

> [!answer]- Check
> The minus has to reach *both* terms: **$x + 2 - x^{2} + 2x$**. Graders see this all the time.

## Arc length (BC)

A tiny piece of curve is the long side of a right triangle with sides $dx$ and $dy$.

A tiny bit of curve is practically straight. It goes $dx$ across and $dy$ up, so by Pythagoras its length is √(dx² + dy²). Pull out $dx$, and you have $\sqrt{1 + \left(\frac{dy}{dx}\right)^{2}}\,dx$. Then add them all up.

> [!key] Arc length
> **$L = \int_{a}^{b} \sqrt{1 + [f'(x)]^{2}}\,dx$**

**Example 4 (worked).** $y = \frac{2}{3}x^{3/2}$ from 0 to 3

- $y' = \sqrt{x}$, so $1 + (y')^{2} = 1 + x$
- $\int_{0}^{3} \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right] = \frac{2}{3}(8 - 1) =$ **$\frac{14}{3}$**

> [!question] Example 5
> Set up the length of $y = \sin x$ from 0 to $\pi$. Don't work it out.

> [!answer]- Check
> **$\int_{0}^{\pi} \sqrt{1 + \cos^{2} x}\,dx$**. Most arc lengths can't be done by hand, so the question is often "set up", or allows a calculator.

> [!question] Example 6
> $L = \int_{1}^{4} \sqrt{1 + 9x^{4}}\,dx$ is the length of a curve through $(1,\, 5)$. Find one possible curve.

> [!answer]- Check
> $(f')^{2} = 9x^{4}$, so $f' = 3x^{2}$ works. $f = x^{3} + C$, and $5 = 1 + C$: **$y = x^{3} + 4$**

## More practice

> [!question] 1.
> Find the area between $y = x^2$ and $y = 2x + 3$.

> [!answer]- Check
> They meet where $x^2 - 2x - 3 = 0$: $x = -1, 3$. $\int_{-1}^3 (2x + 3 - x^2)\,dx = \left[x^2 + 3x - \frac{x^3}{3}\right]_{-1}^3 = 9 + \frac{5}{3} =$ **$\frac{32}{3}$**

> [!question] 2.
> Write an integral for the length of $y = x^2$ from 0 to 2 (BC).

> [!answer]- Check
> **$\int_0^2 \sqrt{1 + 4x^2}\,dx$** ($\approx 4.65$)

> [!question] 3.
> For the area between $x = y^2$ and $x = 4$, the easiest way is to integrate
> a) with $dx$, from 0 to 2
> b) with $dy$, from −2 to 2
> c) with $dy$, from 0 to 4
> d) with $dx$, from −2 to 2

> [!answer]- Check
> **b) with $dy$, from −2 to 2.** Each slice runs sideways from the parabola to the line: $\int_{-2}^2 (4 - y^2)\,dy = \frac{32}{3}$.
=== Unit 6 Using Integrals/Notes 2, Volume by Slices
> [!question] Warm up
> A loaf of bread is cut into slices. How could you find its volume from the slices?

> [!answer]- Check
> Add up (area of each slice) × (thickness). So **$V = \int A(x)\,dx$**. Every formula on this page is that one idea.

![[volumes.svg|Three shapes, three setups]]

Think of a loaf of bread. One slice has an area A and a thickness $dx$, so its volume is A $dx$. The loaf is all its slices together: $\int A\,dx$. The only work is finding the area of *one* slice. The integral part is always the same.

## Known cross-sections

The region is the *floor*. The slices stand up on it.

> [!question] Fill in the gaps, where $s =$ top − bottom
> Square: $A =$ ______ . Semicircle with diameter $s$: $A =$ ______ .
> Equilateral triangle: $A =$ ______ . Isosceles right triangle with a leg $s$: $A =$ ______ .

> [!answer]- Check
> **$s^{2}$**; **$\frac{\pi}{8}s^{2}$**; **$\left(\frac{\sqrt{3}}{4}\right)s^{2}$**; **$\frac{1}{2}s^{2}$**

**Example 1 (worked).** The floor is the region between $y = \sqrt{x}$ and the $x$-axis, from 0 to 4. Slices perpendicular to the $x$-axis are squares.

$s = \sqrt{x}$, so $V = \int_{0}^{4} \left(\sqrt{x}\right)^{2}\,dx = \int x\,dx =$ **$8$**

> [!question] Example 2
> Same floor. Find $V$ if the slices are (a) semicircles (b) rectangles 3 times as tall as they are wide.

> [!answer]- Check
> (a) $\frac{\pi}{8}(8) =$ **$\pi$**
> (b) $A = s \cdot3s = 3s^{2}$, so **$24$**

> [!question] Example 3
> The floor is between $y = x^{2}$ and $y = 4$. Slices perpendicular to the **$y$-axis** are squares.

> [!hint]- Which way does $s$ go?
> At height $y$, the floor runs from $x = -\sqrt{y}$ to $x = \sqrt{y}$.

> [!answer]- Check
> $s = 2\sqrt{y}$, so $A = 4y$. $V = \int_{0}^{4} 4y\,dy =$ **$32$**

## Disks and washers

Spin the region around a line. Now each slice is a circle, or a circle with a hole.

Spin a strip around an axis, and it sweeps out a coin. The coin's radius is how far the curve is from the axis, so its area is $\pi R^{2}$. If there's a gap between the region and the axis, the coin has a hole: $\pi R^{2} - \pi r^{2}$.

> [!why] Why isn't it $\pi(R - r)^{2}$?
> That would be a *solid* coin as wide as the ring is thick. You want the big coin with the small one cut out, so subtract **areas**. For $R = 5$, $r = 3$: $25\pi- 9\pi= 16\pi$, not $4\pi$.

> [!key] Disk and washer
> **$V = \pi\int R^{2}\,dx$** when the region touches the axis.
> **$V = \pi\int(R^{2} - r^{2})\,dx$** when there's a gap.
> $R =$ axis to the *far* curve. $r =$ axis to the *near* curve.

**Example 4 (worked).** The region between $y = x$ and $y = x^{2}$, around the $x$-axis

- They cross at 0 and 1. Far: $R = x$. Near: $r = x^{2}$.
- $\pi\int_{0}^{1} (x^{2} - x^{4})\,dx = \pi\left(\frac{1}{3} - \frac{1}{5}\right) =$ **$\frac{2\pi}{15}$**

> [!question] Example 5. Other axes. Set up only.
> The same region, around (a) $y = -1$ (b) $y = 2$ (c) the $y$-axis

> [!hint]- For (b)
> The axis is *above*, so the lower curve is now the far one.

> [!answer]- Check
> (a) $R = x + 1$, $r = x^{2} + 1$: **$\pi\int_{0}^{1} [(x + 1)^{2} - (x^{2} + 1)^{2}]\,dx$**
> (b) $R = 2 - x^{2}$, $r = 2 - x$: **$\pi\int_{0}^{1} [(2 - x^{2})^{2} - (2 - x)^{2}]\,dx$**
> (c) Slices go sideways, so use $y$. $R = \sqrt{y}$, $r = y$: **$\pi\int_{0}^{1} (y - y^{2})\,dy$**

> [!mistake] Two popular errors
> (1) $\pi\int(R - r)^{2}\,dx$
> (2) $\pi$ in front of square cross-sections

> [!answer]- Check
> (1) It's **$R^{2} - r^{2}$**. Subtract *areas*, not radii. (2) Nothing's spinning, so there's no circle and no $\pi$.

## More practice

> [!question] 1.
> The region under $y = \sqrt{x}$ from 0 to 4 turns around the $x$-axis. Find its volume.

> [!answer]- Check
> $\pi\int_0^4 x\,dx =$ **$8\pi$**

> [!question] 2.
> The region between $y = x$ and $y = x^2$ turns around the $x$-axis. Its volume is
> a) $\pi\int_0^1 (x - x^2)^2\,dx$
> b) $\pi\int_0^1 (x^2 - x^4)\,dx$
> c) $2\pi\int_0^1 (x - x^2)\,dx$
> d) $\pi\int_0^1 (x^4 - x^2)\,dx$

> [!answer]- Check
> **b) $\pi\int_0^1 (x^2 - x^4)\,dx$.** Outer squared minus inner squared. You can't subtract first and then square: that fills in the hole.

> [!question] 3.
> The base is the region under $y = 4 - x^2$, above the $x$-axis. Slices across the $x$-axis are squares. Find the volume.

> [!answer]- Check
> $\int_{-2}^2 (4 - x^2)^2\,dx = 2\left[16x - \frac{8x^3}{3} + \frac{x^5}{5}\right]_0^2 = 2\left(32 - \frac{64}{3} + \frac{32}{5}\right) =$ **$\frac{512}{15} \approx 34.1$**
=== Unit 6 Using Integrals/Notes 3, Shells
The AP exam never *requires* shells. But your class may, and they turn some awful problems into easy ones.

> [!question] Warm up
> Unroll the label from a soup can. What shape is it, and what's its area?

> [!answer]- Check
> A rectangle: **$2\pi r$ wide and $h$ tall**, so $2\pi$rh.

![[shells.svg|A thin strip, spun around the axis, makes a can with no ends]]

Take the label off a soup can and lay it flat: a rectangle. It's $2\pi r$ long (once around) and $h$ tall. If it's $dx$ thick, its volume is $2\pi r \cdot h \cdot dx$. The solid is made of cans inside cans. Add them up.

> [!key] Shell method
> **$V = 2\pi\int$ (radius)(height) $dx$**
> The strip runs *parallel* to the axis.

> [!question] Fill in the gaps
> Disks and washers use strips ______ to the axis. Shells use strips ______ to it.

> [!answer]- Check
> **perpendicular**; **parallel**

**Example 1 (worked).** The region under $y = 3x - x^{2}$, around the **$y$-axis**

- Strips go up and down, parallel to the $y$-axis. Radius $x$, height $3x - x^{2}$.
- $2\pi\int_{0}^{3} x(3x - x^{2})\,dx = 2\pi\left[x^{3} - \frac{x^{4}}{4}\right]_{0}^{3} = 2\pi\left(27 - \frac{81}{4}\right) =$ **$\frac{27\pi}{2}$**

*With washers you'd have to solve $y = 3x - x^{2}$ for $x$. Shells skip that.*

> [!question] Example 2
> The region between $y = x$ and $y = x^{2}$, around the $y$-axis. Check it against the washer setup from Notes 2.

> [!answer]- Check
> Shells: $2\pi\int_{0}^{1} x(x - x^{2})\,dx = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) =$ **$\frac{\pi}{6}$**
> Washers: $\pi\int_{0}^{1} (y - y^{2})\,dy = \pi\left(\frac{1}{2} - \frac{1}{3}\right) =$ **$\frac{\pi}{6}$** ✓

> [!question] Example 3. Set up only
> The region under $y = \sqrt{x}$ from 0 to 4, around (a) $x = 4$ (b) $x = -1$

> [!answer]- Check
> The radius is the distance to the axis.
> (a) **$2\pi\int_{0}^{4} (4 - x)\sqrt{x}\,dx$**
> (b) **$2\pi\int_{0}^{4} (x + 1)\sqrt{x}\,dx$**

## More practice

> [!question] 1.
> The region under $y = x^2$ from 0 to 2 turns around the $y$-axis. Use shells.

> [!answer]- Check
> $2\pi\int_0^2 x \cdot x^2\,dx = 2\pi(4) =$ **$8\pi$**

> [!question] 2.
> The same region turns around the line $x = 3$. Each shell's radius is
> a) $x + 3$
> b) $x^2$
> c) $x - 3$
> d) $3 - x$

> [!answer]- Check
> **d) $3 - x$.** It's the distance from the slice to the axis, and the axis is on the right.

> [!question] 3.
> Why are shells easier than washers for $y = x - x^3$ turned around the $y$-axis?

> [!answer]- Check
> Washers need $x$ in terms of $y$, and you can't easily solve that. **Shells use the formula as it is**: $2\pi\int_0^1 x(x - x^3)\,dx = 2\pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{4\pi}{15}$.
=== Unit 6 Using Integrals/Notes 4, Rates In and Out
> [!question] Warm up
> A bucket has 5 L. Water pours in at 3 L/min and leaks out at 1 L/min. How much is there after 4 minutes?

> [!answer]- Check
> $5 + (3 - 1)(4) =$ **13 L**

Now let both rates change with time. The idea doesn't change.

A bathtub with the tap on and the drain open: each moment, some comes in and some goes out. What counts is the **difference** of the rates. Add up that difference over time, and you have the change. Then add what was there at the start.

> [!why] Why is it fullest when the two rates are equal?
> While more comes in than goes out, it rises. When less does, it falls. So it changes from rising to falling at the moment they **match**.

> [!key] Amount
> $A(t) =$ **start** $+\int_{0}^{t}$ of [**in(x) − out(x)**] $dx$, so $A'(t) =$ in(t) − out(t)

> [!question] Fill in the gaps
> The amount is increasing when ______ . It can have a max or min when ______ , or at an ______ .

> [!answer]- Check
> **in $>$ out**; **in $=$ out**; **endpoint**

**Example 1.** People enter a museum at $E(t) = 120 - 10t$ people per hour and leave at $L(t) = 40 + 6t$, for $0 \le t \le8$. At $t = 0$ there are 30 people inside.

> [!question] Do each part
> (a) How many people enter from $t = 0$ to $t = 8$?
> (b) Is the number inside increasing or decreasing at $t = 6$? Why?
> (c) When is the museum fullest, and how many people is that?

> [!hint]- For (c)
> Candidates: $t = 0$, $t = 8$, and where $E = L$.

> [!answer]- Check
> (a) $\int_{0}^{8} (120 - 10t)\,dt = 960 - 320 =$ **640 people**
> (b) $E(6) = 60$ and $L(6) = 76$. **Decreasing, because $E(6) < L(6)$.**
> (c) $E = L$ when $80 = 16t$, so $t = 5$. $N(t) = 30 + 80t - 8t^{2}$.
> $N(0) = 30$, $N(5) = 230$, $N(8) = 158$. **Fullest at $t = 5$, with 230 people.**

> [!question] Example 2. In words
> In Example 1, what do these mean? (a) $E(3) = 90$ (b) $\int_{2}^{5} L(t)\,dt$ (c) $\frac{1}{8}\int_{0}^{8} E(t)\,dt$

> [!answer]- Check
> (a) At $t = 3$ hours, people are entering at **90 people per hour**.
> (b) The **number of people who leave** from $t = 2$ to $t = 5$ hours.
> (c) The **average rate** people enter over the 8 hours, in people per hour.

> [!warning] On the calculator questions
> Write the setup, *then* the number: "$\int_{0}^{8} R(t)\,dt = 76.571$". Three decimals, no rounding along the way, and the calculator in **radians**.

## More practice

> [!question] 1.
> Water enters a tank at $E(t) = 8$ gal/min and leaves at $L(t) = 2t$ gal/min. There are 50 gal at $t = 0$. When is there most water, and how much?

> [!answer]- Check
> $E = L$ at **$t = 4$**, and before it more comes in than goes out. $50 + \int_0^4 (8 - 2t)\,dt = 50 + 16 =$ **66 gal**

> [!question] 2.
> $R(t)$ is the rate, in people per hour, at which people enter a park. What does $\int_2^5 R(t)\,dt = 900$ mean?

> [!answer]- Check
> **900 people** came in between hours 2 and 5. Say the number, the units, *and* the time.

> [!question] 3.
> Rain falls on a tank at $R(t)$, and it leaks at $D(t)$. The water level is **falling** when
> a) $R(t) < 0$
> b) $R'(t) < 0$
> c) $D(t) > R(t)$
> d) $D'(t) > 0$

> [!answer]- Check
> **c) $D(t) > R(t)$.** What matters is out against in, not whether either one is changing.
=== Unit 6 Using Integrals/Practice
Sketch the region first, every time. A 20-second sketch prevents most mistakes.

> [!question] 1.
> Area between $y = 4 - x^{2}$ and the $x$-axis

> [!answer]- Check
> **$\frac{32}{3}$**

> [!question] 2.
> Area between $y = e^{x}$, $y = 1$ and $x = 2$

> [!answer]- Check
> $\int_{0}^{2} (e^{x} - 1)\,dx =$ **$e^{2} - 3$**

> [!question] 3.
> The region under $y = \frac{1}{x}$ from 1 to 5, around the $x$-axis

> [!answer]- Check
> $\pi\left[-\frac{1}{x}\right]_{1}^{5} =$ **$\frac{4\pi}{5}$**

> [!question] 4.
> The region between $y = 2x$ and $y = x^{2}$, around the $x$-axis

> [!answer]- Check
> $\pi\int_{0}^{2} (4x^{2} - x^{4})\,dx = \pi\left(\frac{32}{3} - \frac{32}{5}\right) =$ **$\frac{64\pi}{15}$**

> [!question] 5.
> The floor is a circle $x^{2} + y^{2} = 9$. Slices perpendicular to the $x$-axis are squares.

> [!answer]- Check
> $s = 2\sqrt{9 - x^{2}}$. $V = \int_{-3}^{3} 4(9 - x^{2})\,dx =$ **$144$**

> [!question] 6. Set up only
> The region between $y = 4$ and $y = x^{2}$, around $y = 6$

> [!answer]- Check
> Far: $6 - x^{2}$. Near: 2. **$\pi\int_{-2}^{2} [(6 - x^{2})^{2} - 4]\,dx$**

> [!question] 7. (BC) Set up only
> The perimeter of the region between $y = x^{2}$ and $y = 2x$

> [!answer]- Check
> A curve plus a straight line: **$\int_{0}^{2} \sqrt{1 + 4x^{2}}\,dx + 2\sqrt{5}$**

> [!question] 8.
> Oil leaks at $r(t) = 10e^{-0.2t}$ liters per hour. How much leaks in the first 5 hours?

> [!answer]- Check
> $50(1 - e^{-1}) \approx$ **31.606 L**

> [!question] 9.
> A vertical line $x = k$ cuts the region under $y = \sqrt{x}$ from 0 to 4 into two equal areas. Find $k$.

> [!answer]- Check
> The whole area is $\frac{16}{3}$. $\frac{2}{3}k^{3/2} = \frac{8}{3} \to k^{3/2} = 4 \to$ **$k = 4^{2/3}$** $\approx2.520$

> [!question] 10. With shells
> The region under $y = e^{-x^{2}}$ from 0 to 1, around the $y$-axis

> [!answer]- Check
> $2\pi\int_{0}^{1} x \cdot e^{-x^{2}}\,dx =$ **$\pi\left(1 - \frac{1}{e}\right)$**. Washers couldn't do this one nicely.
=== Unit 6 Using Integrals/Quiz, 16 Points
**25 minutes. No calculator. Notes closed.**

$R$ is the region between $y = 6x - x^{2}$ and $y = 2x$.

> [!question] 1. (3 points)
> Find the area of $R$.

> [!answer]- Solutions
> 1 point: limits 0 and 4. 1 point: $\int(4x - x^{2})\,dx$. 1 point: $32 - \frac{64}{3} =$ **$\frac{32}{3}$**

> [!question] 2. (3 points) Set up only
> The volume when $R$ spins around the $x$-axis

> [!answer]- Solutions
> 1 point: $\pi$ and the limits. 2 points: **$\pi\int_{0}^{4} [(6x - x^{2})^{2} - (2x)^{2}]\,dx$**. Lose both if you wrote $(R - r)^{2}$.

> [!question] 3. (3 points) Set up only
> The volume when $R$ spins around $y = -3$

> [!answer]- Solutions
> 1 point: $R = 6x - x^{2} + 3$. 1 point: $r = 2x + 3$. 1 point: **$\pi\int_{0}^{4} [(6x - x^{2} + 3)^{2} - (2x + 3)^{2}]\,dx$**

> [!question] 4. (3 points)
> $R$ is the floor of a solid. Slices perpendicular to the $x$-axis are rectangles of height $x$. Find the volume.

> [!answer]- Solutions
> 1 point: $A = x(4x - x^{2})$. 1 point: $\left[\frac{4x^{3}}{3} - \frac{x^{4}}{4}\right]_{0}^{4}$. 1 point: $\frac{256}{3} - 64 =$ **$\frac{64}{3}$**

> [!question] 5. (4 points)
> Grain enters a silo at $12 - 2t$ tons per hour and leaves at $t$ tons per hour, for $0 \le t \le6$. It starts with 5 tons. When does it hold the most, and how much? Justify.

> [!answer]- Solutions
> 1 point: $12 - 2t = t$, so $t = 4$
> 1 point: $A(t) = 5 + 12t - \frac{3}{2}t^{2}$
> 1 point: comparing $A(0) = 5$, $A(4) = 29$, $A(6) = 23$
> 1 point: **29 tons at $t = 4$ hours**

**14 to 16:** on to Unit 7. **11 to 13:** redo what you missed tomorrow. **Under 11:** draw ten regions and just *set up* the integrals. The setup is where the points are.
=== Unit 6 Using Integrals/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. The area between $y = x$ and $y = x^2$ is
   a) $\frac{1}{3}$
   b) $\frac{1}{6}$
   c) $\frac{5}{6}$
   d) $\frac{1}{2}$

> [!answer]- Check
> **b) $\frac{1}{6}$.** $\int_0^1(x - x^2)dx$.

2. The region under $y = \sqrt{x}$ from 0 to 4 is spun around the $x$-axis. The volume is
   a) $4\pi$
   b) $16\pi$
   c) $\frac{16\pi}{3}$
   d) $8\pi$

> [!answer]- Check
> **d) $8\pi$.** $\pi\int_0^4x\,dx$.

3. A solid has square slices at right angles to the $x$-axis, with side $2 - x$, from 0 to 2. Its volume is
   a) $2$
   b) $4$
   c) $\frac{8}{3}$
   d) $\frac{8\pi}{3}$

> [!answer]- Check
> **c) $\frac{8}{3}$.** $\int_0^2(2 - x)^2dx$. No $\pi$: nothing is spun.

4. A washer has outer radius $R$ and inner radius $r$. Its area is
   a) $\pi(R - r)^2$
   b) $\pi(R^2 - r^2)$
   c) $\pi R^2 - r^2$
   d) $2\pi(R - r)$

> [!answer]- Check
> **b) $\pi(R^2 - r^2)$.** Square first, then subtract.

5. The region between $y = x^2$ and $y = 4$ is spun around the line $y = 4$. The volume is
   a) $\pi\int_0^4y\,dy$
   b) $\pi\int_{-2}^2(16 - x^4)dx$
   c) $\pi\int_{-2}^2x^4dx$
   d) $\pi\int_{-2}^2(4 - x^2)^2dx$

> [!answer]- Check
> **d) $\pi\int_{-2}^2(4 - x^2)^2dx$.** The radius is the distance from the *line* to the curve.

6. Water enters at $E(t)$ and leaves at $L(t)$. The amount is greatest where
   a) $L(t) = 0$
   b) $E'(t) = 0$
   c) $E(t)$ is greatest
   d) $E(t) = L(t)$ and it goes from filling to emptying, or at an end

> [!answer]- Check
> **d) $E(t) = L(t)$ and it goes from filling to emptying, or at an end.** The amount's derivative is $E - L$.

7. A tank has 50 liters at $t = 0$ and a net rate of $6t - 4$. At $t = 3$ it has
   a) $15$
   b) $64$
   c) $65$
   d) $77$

> [!answer]- Check
> **c) $65$.** $50 + [3t^2 - 4t]_0^3$.

8. $\int_a^b|v(t)|\,dt$ is
   a) the displacement
   b) the total distance
   c) the final position
   d) the average speed

> [!answer]- Check
> **b) the total distance.** Without the bars, it would be the displacement.

9. (BC) The length of $y = \frac{2}{3}x^{3/2}$ from 0 to 3 is
   a) $2\sqrt{3}$
   b) $3$
   c) $\frac{16}{3}$
   d) $\frac{14}{3}$

> [!answer]- Check
> **d) $\frac{14}{3}$.** $\int_0^3\sqrt{1 + x}\,dx = \frac{2}{3}(8 - 1)$.

10. The area between $x = y^2$ and $x = 4$ is most easily written as
   a) $\int_{-2}^2y^2\,dy$
   b) $\int_{-2}^2(4 - y^2)\,dy$
   c) $\int_0^4\sqrt{x}\,dx$
   d) $\int_0^4(4 - x^2)\,dx$

> [!answer]- Check
> **b) $\int_{-2}^2(4 - y^2)\,dy$.** Right minus left.

## Free response, 9 points

Region $R$ lies between $y = 4x - x^2$ and $y = x$. (a) Find its area. (b) Write, but don't evaluate, the volume when $R$ is spun around the $x$-axis. (c) Write the volume when it's spun around $y = -1$. (d) $R$ is the base of a solid whose slices at right angles to the $x$-axis are *semicircles*. Write its volume.

## Solution

> [!answer]- Free response, scored
> They meet at $x = 0$ and $x = 3$ **[1]**
> **(a)** $\int_0^3(3x - x^2)dx$ **[1]** $= \frac{27}{2} - 9 =$ **$\frac{9}{2}$** **[1]**
> **(b)** $\pi\int_0^3\left[(4x - x^2)^2 - x^2\right]dx$ **[1]** for the squares, **[1]** for the rest
> **(c)** $\pi\int_0^3\left[(4x - x^2 + 1)^2 - (x + 1)^2\right]dx$ **[2]**
> **(d)** The diameter is $3x - x^2$ **[1]**: $\int_0^3\frac{\pi}{8}(3x - x^2)^2dx$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 7 Differential Equations/Notes 1, Slope Fields and Euler's Method
> [!question] Warm up
> $\frac{dy}{dx} = x + y$. What's the slope at the point $(1,\, 2)$?

> [!answer]- Check
> **$3$**. A differential equation is a recipe for the slope at every point.

## Slope fields

An ordinary equation asks for a number. A differential equation asks for a whole **curve**, and it gives you only one kind of clue: at each point, which way the curve must be heading. A slope field draws that clue as little lines. It's like a field of signposts: stand anywhere, follow the arrow, look at the next one, and follow it. The path you walk is a solution. Start somewhere else, and you get another one.

![[slope-field.svg|Drop a leaf at the starting point and let it follow the lines]]

> [!question] Fill in the gaps
> If all the slopes in a *row* match, $\frac{dy}{dx}$ depends only on ______ . If all the slopes in a *column* match, it depends only on ______ .
> The lines are flat where $\frac{dy}{dx} =$ ______ .

> [!answer]- Check
> **$y$**; **$x$**; **$0$**

> [!question] Example 1. Which equation?
> A slope field is flat along the whole line $y = x$, with positive slopes below that line and negative ones above. Is it $\frac{dy}{dx} = x + y$, $x - y$, or $xy$?

> [!answer]- Check
> **$x - y$.** It's 0 when $y = x$, and positive when $y < x$.

> [!key] Sketching a solution
> Start **exactly** on the given point. Follow the lines *both* ways, to the edges. Don't cross a flat line that the solution should level off to.

## Checking a solution

> [!question] Example 2
> Is $y = 3e^{2x} - 1 a$ solution of $\frac{dy}{dx} = 2y + 2$?

> [!answer]- Check
> Left: $6e^{2x}$. Right: $2(3e^{2x} - 1) + 2 = 6e^{2x}$. **Yes.**

> [!question] Example 3
> $\frac{dy}{dx} = 2x - y$. Find $\frac{d^{2}y}{dx^{2}}$. Is a solution through $(0,\, 1)$ concave up or down there?

> [!answer]- Check
> $\frac{d^{2}y}{dx^{2}} = 2 - \frac{dy}{dx} = 2 - 2x + y$. At $(0,\, 1)$ it's $3 > 0$: **concave up**.

## Euler's method (BC)

You know where you are and which way it slopes. Take a small step that way, then look at the slope again.

Euler's method *is* that walk, with big steps. Take the slope where you stand, walk straight for a step, and look at the new signpost. The path you make is a bit off, because the real curve bends while you go straight. Smaller steps, smaller error.

> [!key] One step
> new $y =$ old $y$ + **(slope at the old point)$\cdot\Delta x$**

**Example 4 (worked).** $\frac{dy}{dx} = x + y$, $y(0) = 1$. Estimate $y(1)$ with two equal steps.

| $x$ | $y$ | slope $= x + y$ | slope$\cdot0.5$ |
|---|---|---|---|
| 0 | 1 | 1 | 0.5 |
| 0.5 | 1.5 | 2 | 1 |
| 1 | **$2.5$** | | |

> [!question] Example 5
> $\frac{dy}{dx} = 2x - y$, $y(1) = 3$. Estimate $y(1.4)$ with two equal steps.

> [!answer]- Check
> Step 0.2. At $(1,\, 3)$ the slope is $-1$: $y = 3 - 0.2 = 2.8$. At $(1.2,\, 2.8)$ it's $-0.4$: $y = 2.8 - 0.08 =$ **$2.72$**

> [!question] Fill in the gaps
> If the solution is concave up, every step follows a tangent line that lies ______ the curve, so Euler's estimate is too ______ .

> [!answer]- Check
> **below**; **small**

## More practice

> [!question] 1.
> $\frac{dy}{dx} = x + y$ and $y(0) = 1$. Use Euler's method with two steps of 0.5 to estimate $y(1)$ (BC).

> [!answer]- Check
> Slope at (0, 1) is 1: $y(0.5) \approx 1.5$. Slope there is 2: $y(1) \approx 1.5 + 0.5(2) =$ **2.5**

> [!question] 2.
> A slope field has the same slopes all along each **horizontal** line. The equation could be
> a) $\frac{dy}{dx} = x + y$
> b) $\frac{dy}{dx} = y - 1$
> c) $\frac{dy}{dx} = xy$
> d) $\frac{dy}{dx} = x - 1$

> [!answer]- Check
> **b) $\frac{dy}{dx} = y - 1$.** Moving sideways changes only $x$. If the slope doesn't change, there's no $x$ in it.

> [!question] 3.
> Is the estimate in question 1 too big or too small?

> [!answer]- Check
> $\frac{d^2y}{dx^2} = 1 + \frac{dy}{dx} > 0$, so the curve bends up and the straight steps stay below it: **too small** (it's really 3.44).
=== Unit 7 Differential Equations/Notes 2, Separating Variables
> [!question] Warm up
> Solve $\ln|y| = 2x + C$ for $y$.

> [!answer]- Check
> $|y| = e^{2x + C} = e^{C} \cdot e^{2x}$, so **$y = Ae^{2x}$**, where A can be any number except 0.

> [!why] Why must you separate first?
> You can only add up what you can see. In $\int y\,dx$, you'd need to know $y$ at every $x$, but $y$ is just what you don't know. With all the y's beside $dy$ and all the x's beside $dx$, each side is an ordinary integral.

> [!why] Why does $+C$ go in right away?
> The clue says how the curve bends, not where it starts, so there's a whole family of answers. $C$ picks one. If you add it at the end, after solving for $y$, it lands in the wrong place: $e^{x + C}$ is $C \cdot e^{x}$, not $e^{x} + C$.

> [!key] Steps, always in this order
> 1. **Separate:** every $y$ with $dy$, every $x$ with $dx$
> 2. **Integrate** both sides
> 3. **$+C$** straight away
> 4. **Put in the starting point** to find $C$
> 5. **Solve for $y$**

> [!question] Fill in the gap
> If you don't separate first, this question is worth ______ points.

> [!answer]- Check
> **$0$**. Everything else depends on that step.

**Example 1 (worked).** $\frac{dy}{dx} = xy$, $y(0) = 3$

1. $\frac{1}{y}\,dy = x\,dx$
2. $\ln|y| = \frac{x^{2}}{2} + C$
3. $\ln3 = 0 + C$
4. $|y| = e^{x^{2}/2 + \ln3} = 3e^{x^{2}/2}$
5. $y$ starts out positive, so **$y = 3e^{x^{2}/2}$**

> [!question] Example 2
> $\frac{dy}{dx} = \frac{2x + 1}{y}$, $y(0) = -4$

> [!hint]- Which root?
> You'll get $y^{2} =$ something. Look at the starting point to pick + or −.

> [!answer]- Check
> $y\,dy = (2x + 1)\,dx \to\frac{y^{2}}{2} = x^{2} + x + C$, with $C = 8$.
> $y =$ **$-\sqrt{2x^{2} + 2x + 16}$**. Negative, because $y(0) = -4$.

> [!question] Example 3
> $\frac{dy}{dx} = y^{2} \cdot\cos x$, $y(0) = \frac{1}{2}$

> [!answer]- Check
> $-\frac{1}{y} = \sin x + C \to C = -2$. **$y = \frac{1}{2 - \sin x}$**

> [!question] Example 4
> $\frac{dy}{dx} = e^{x - y}$, $y(0) = 0$

> [!answer]- Check
> $e^{x - y} = \frac{e^{x}}{e^{y}}$, so $e^{y}\,dy = e^{x}\,dx \to e^{y} = e^{x} + C$, $C = 0$. **$y = x$**

> [!question] Example 5. Can it be separated?
> (a) $\frac{dy}{dx} = x + y$
> (b) $\frac{dy}{dx} = x + xy$
> (c) $\frac{dy}{dx} = \frac{x + 1}{y - 2}$

> [!answer]- Check
> (a) **No.** (b) **Yes:** $x(1 + y)$. (c) **Yes.** You need a *product* or quotient of an $x$-part and a $y$-part.

> [!mistake] What went wrong?
> $\ln|y| = x^{2} + C$, so $y = e^{x^{2}} + C$

> [!answer]- Check
> The $C$ has to go up into the exponent *with* $x^{2}$: $e^{x^{2} + C} = A \cdot e^{x^{2}}$. It turns into a **multiplier**, not something added at the end.

## More practice

> [!question] 1.
> Solve $\frac{dy}{dx} = \frac{x}{y}$ with $y(0) = 3$.

> [!answer]- Check
> $y\,dy = x\,dx$, so $\frac{y^2}{2} = \frac{x^2}{2} + C$ with $C = \frac{9}{2}$. **$y = \sqrt{x^2 + 9}$** (the positive root, since $y(0) > 0$)

> [!question] 2.
> Solve $\frac{dy}{dx} = 2xy$ with $y(0) = 5$.

> [!answer]- Check
> $\frac{dy}{y} = 2x\,dx$, $\ln|y| = x^2 + C$: **$y = 5e^{x^2}$**

> [!question] 3.
> Which equation **can't** be separated?
> a) $\frac{dy}{dx} = xy + x$
> b) $\frac{dy}{dx} = \frac{y}{x}$
> c) $\frac{dy}{dx} = x + y$
> d) $\frac{dy}{dx} = e^{x + y}$

> [!answer]- Check
> **c) $\frac{dy}{dx} = x + y$.** You need a product of an $x$ part and a $y$ part. $xy + x = x(y + 1)$ and $e^{x+y} = e^xe^y$ both work.
=== Unit 7 Differential Equations/Notes 3, Growth, Decay and Logistic
> [!question] Warm up
> Write as an equation: "The population grows at a rate proportional to its size."

> [!answer]- Check
> **$\frac{dP}{dt} = kP$**. "Proportional to" means "$= k$ times".

## Exponential

Money in a bank, bacteria, radioactive atoms: what they share is that **the more there is, the faster it changes**. Twice as many bacteria have twice as many babies. Written down, that's $\frac{dy}{dt} =$ ky. And the only functions whose rate is proportional to themselves are exponentials, because that's just what e was made for.

> [!key] Use this straight away
> $\frac{dy}{dt} =$ ky means **$y = y_{0} \cdot e^{kt}$**

**Example 1 (worked).** Bacteria double every 3 hours. When are there 10 times as many?

- $2 = e^{3k}$, so $k = \frac{\ln2}{3}$
- $10 = e^{kt}$, so $t = \frac{\ln10}{k} =$ **$3 \frac{\ln10}{\ln2} \approx9.966$ hours**

> [!question] Example 2
> A medicine decays so that 80% is left after 2 hours. What's its half-life?

> [!answer]- Check
> $0.8 = e^{2k}$, so $k = \frac{\ln0.8}{2} \approx-0.1116$. $t = \frac{\ln(0.5)}{k} \approx$ **6.213 hours**

> [!question] Example 3. Cooling
> Tea at 90° sits in a 20° room: $\frac{dT}{dt} = -0.1(T - 20)$. Find $T(t)$.

> [!answer]- Check
> $\frac{1}{T - 20} dT = -0.1\,dt \to\ln|T - 20| = -0.1t + \ln70$
> **$T = 20 + 70e^{-0.1t}$**. As $t \to\infty$, $T \to20$. That makes sense.

## Logistic (BC)

Nothing grows forever. Food and space run out, and growth slows near a limit $L$, the *carrying capacity*.

Nothing doubles forever. As a pond fills up, each fish finds less food. The factor $\left(1 - \frac{P}{L}\right)$ is **the share of room that's left**. Early on, it's about 1, and growth looks exponential. When half full, $\frac{1}{2}$. When full, 0, and growth stops.

![[logistic.svg|Fastest growth is halfway up]]

> [!key] Logistic
> $\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)$, or the same thing written $\frac{dP}{dt} = \frac{k}{L} \cdot P(L - P)$

> [!question] Fill in the gaps
> As $t \to\infty$, $P \to$ ______ (if $P$ starts above 0).
> $P$ grows fastest when $P =$ ______ . That's also where the graph has an ______ .

> [!answer]- Check
> **$L$**; **$\frac{L}{2}$**; **inflection point**

**Example 4 (worked).** $\frac{dP}{dt} = 0.3P\left(1 - \frac{P}{600}\right)$, $P(0) = 50$

- Carrying capacity: 600, so $\lim P =$ **$600$**
- Fastest growth at $P =$ **$300$**
- That fastest rate: $0.3(300)\left(1 - \frac{1}{2}\right) =$ **45 per unit of time**

*You almost never have to solve it. Read the answers off the equation.*

> [!question] Example 5. In disguise
> $\frac{dP}{dt} = 0.02P(500 - P)$. Find the carrying capacity and the greatest growth rate.

> [!answer]- Check
> $\frac{dP}{dt} = 0$ at $P = 500$, so **$L = 500$**. Fastest at 250: $0.02(250)(250) =$ **$1250$**

> [!question] Example 6
> $\frac{dP}{dt} = 6P - 0.03P^{2}$. (a) $\lim_{t\to\infty} P(t)$ if $P(0) = 10$? (b) And if $P(0) = 300$?

> [!answer]- Check
> $6P\left(1 - \frac{P}{200}\right)$, so $L = 200$. (a) **$200$**. (b) **$200$** too, but falling toward it from above.

## More practice

> [!question] 1.
> A culture grows from 200 to 600 in 4 hours, at a rate in proportion to its size. How many at 10 hours?

> [!answer]- Check
> $3 = e^{4k}$, so $k = \frac{\ln3}{4}$. $200e^{10k} = 200(3^{2.5}) \approx$ **3120**

> [!question] 2.
> $\frac{dP}{dt} = 0.4P\left(1 - \frac{P}{500}\right)$ (BC). $P$ is growing fastest when it's
> a) $0.4$
> b) $200$
> c) $250$
> d) $500$

> [!answer]- Check
> **c) $250$.** At half the carrying capacity. In the long run it settles at 500.

> [!question] 3.
> Coffee at 90° cools in a 20° room to 70° in 10 minutes. Find its temperature after 20.

> [!answer]- Check
> The *difference* shrinks: 70 to 50 is a factor of $\frac{5}{7}$. Again: $50 \cdot \frac{5}{7} = 35.7$, so **about 55.7°**.
=== Unit 7 Differential Equations/Practice
> [!question] 1.
> $\frac{dy}{dx} = \frac{2x}{y}$, $y(0) = 4$

> [!answer]- Check
> $y^{2} = 2x^{2} + 16 \to$ **$y = \sqrt{2x^{2} + 16}$**

> [!question] 2.
> $\frac{dy}{dx} = y \cos x$, $y(0) = 5$

> [!answer]- Check
> **$y = 5e^{\sin x}$**

> [!question] 3.
> $\frac{dy}{dx} = (y - 1)^{2}$, $y(0) = 0$

> [!answer]- Check
> $-\frac{1}{y - 1} = x + 1 \to$ **$y = 1 - \frac{1}{x + 1}$**

> [!question] 4.
> $\frac{dy}{dx} = x\sqrt{y}$, $y(0) = 9 (y > 0)$

> [!answer]- Check
> $2\sqrt{y} = \frac{x^{2}}{2} + 6 \to$ **$y = \left(\frac{x^{2}}{4} + 3\right)^{2}$**

> [!question] 5.
> $\frac{dy}{dt} = -0.03y$, $y(0) = 200$. When is $y = 100$?

> [!answer]- Check
> $\frac{\ln2}{0.03} \approx$ **$23.105$**

> [!question] 6.
> For $\frac{dy}{dx} = y - 2x$, where are the slopes 0? Where are solutions concave up?

> [!answer]- Check
> Slopes are 0 on **$y = 2x$**. $\frac{d^{2}y}{dx^{2}} = \frac{dy}{dx} - 2 = y - 2x - 2$, so concave up where **$y > 2x + 2$**.

> [!question] 7. (BC)
> $\frac{dy}{dx} = xy$, $y(1) = 2$. Estimate $y(1.2)$ with two equal steps.

> [!answer]- Check
> $(1,\, 2)$: slope 2, $y = 2.2$. $(1.1,\, 2.2)$: slope 2.42, $y =$ **$2.442$**

> [!question] 8. (BC)
> $\frac{dP}{dt} = 0.5P\left(1 - \frac{P}{80}\right)$, $P(0) = 20$. Find $\lim P$, and $P$ when it's growing fastest.

> [!answer]- Check
> **$80$** and **$40$**

> [!question] 9. True or false? Why? (BC)
> For the logistic in question 8, the graph of $P$ has an inflection point even if $P(0) = 60$.

> [!answer]- Check
> **False.** Starting at 60 and rising to 80, $P$ never passes 40, so it's concave down the whole time.
=== Unit 7 Differential Equations/Quiz, 15 Points
**25 minutes. No calculator. Notes closed.** Question 3 is BC only. Without it, it's out of 10.

> [!question] 1. (6 points)
> $\frac{dy}{dx} = (3x^{2} + 1) \cdot y$, with $y(0) = 2$. Solve for $y$.

> [!answer]- Solutions
> 1 point: $\frac{1}{y}\,dy = (3x^{2} + 1)\,dx$
> 1 point: $\ln|y|$. 1 point: $x^{3} + x$
> 1 point: $+C$. 1 point: $C = \ln2$
> 1 point: **$y = 2e^{x^{3} + x}$**
> *No separation: 0 out of 6. No $+C$: 3 at the most.*

> [!question] 2. (4 points) $\frac{dy}{dx} = 4 - 2y$
> (a) At which $y$-value is every slope 0? (b) Find $\frac{d^{2}y}{dx^{2}}$ in terms of $y$. (c) A solution starts at $(0,\, 1)$. Is it concave up or down there? Why?

> [!answer]- Solutions
> (a) 1 point: **$y = 2$**
> (b) 1 point: $-2\left(\frac{dy}{dx}\right) =$ **$-8 + 4y$**
> (c) 1 point: $\frac{d^{2}y}{dx^{2}} = -4$ at $y = 1$. 1 point: **concave down, because $\frac{d^{2}y}{dx^{2}} < 0$**

> [!question] 3. (5 points, BC)
> $\frac{dP}{dt} = \frac{1}{5}P\left(1 - \frac{P}{40}\right)$, with $P(0) = 10$
> (a) Find $\lim_{t\to\infty} P(t)$. (b) What is $P$ when it's growing fastest? (c) Estimate $P(2)$ with one Euler step. (d) Is that too big or too small? Why?

> [!answer]- Solutions
> (a) 1 point: **$40$**. (b) 1 point: **$20$**.
> (c) 1 point: slope $\frac{1}{5}(10)\left(\frac{3}{4}\right) = 1.5$. 1 point: $10 + 1.5(2) =$ **$13$**.
> (d) 1 point: **too small, because $P$ is below 20, so it's concave up and the tangent line lies below it**

**13 to 15:** on to Unit 8. **9 to 12:** redo what you missed tomorrow. **Under 9:** do five separable equations in a row, writing all five steps every time.
=== Unit 7 Differential Equations/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Which is a solution of $\frac{dy}{dx} = 3y$?
   a) $y = e^x + 3$
   b) $y = 5e^{3x}$
   c) $y = 3e^x$
   d) $y = \frac{3}{2}y^2$

> [!answer]- Check
> **b) $y = 5e^{3x}$.** Put it in: $15e^{3x} = 3(5e^{3x})$.

2. $\frac{dy}{dx} = \frac{x}{y}$ and $y(0) = 2$. Then
   a) $y = x + 2$
   b) $y = \sqrt{x^2 + 4}$
   c) $y = \sqrt{x^2 + 2}$
   d) $y = 2e^{x^2/2}$

> [!answer]- Check
> **b) $y = \sqrt{x^2 + 4}$.** $y^2 = x^2 + C$, with $C = 4$.

3. On the slope field of $\frac{dy}{dx} = x - y$, the slopes are 0 along
   a) the $y$-axis
   b) the $x$-axis
   c) the line $y = -x$
   d) the line $y = x$

> [!answer]- Check
> **d) the line $y = x$.** Where $x - y = 0$.

4. Something grows at a rate proportional to its amount, and doubles in 5 years. $k =$
   a) $\frac{\ln5}{2}$
   b) $\frac{2}{5}$
   c) $\frac{\ln2}{5}$
   d) $5\ln2$

> [!answer]- Check
> **c) $\frac{\ln2}{5}$.** $2 = e^{5k}$.

5. Coffee cools in a 20° room. The equation is
   a) $\frac{dT}{dt} = -k(20 - T)$
   b) $\frac{dT}{dt} = -k(T - 20)$
   c) $\frac{dT}{dt} = -kT$
   d) $\frac{dT}{dt} = k(T - 20)$

> [!answer]- Check
> **b) $\frac{dT}{dt} = -k(T - 20)$.** Proportional to the *difference*, and falling when $T > 20$ $(k > 0)$.

6. $\frac{dy}{dx} = 2xy$. At the point $(1, 3)$, $\frac{d^2y}{dx^2} =$
   a) $6$
   b) $8$
   c) $12$
   d) $18$

> [!answer]- Check
> **d) $18$.** $2y + 2xy' = 6 + 2(6)$.

7. (BC) $\frac{dP}{dt} = 0.2P\left(1 - \frac{P}{600}\right)$. $P$ grows fastest at
   a) $0$
   b) $120$
   c) $300$
   d) $600$

> [!answer]- Check
> **c) $300$.** Half of the limit.

8. (BC) Euler's method with step 0.5: $\frac{dy}{dx} = x + y$, $y(0) = 1$. $y(1) \approx$
   a) $1.5$
   b) $2$
   c) $2.5$
   d) $3$

> [!answer]- Check
> **c) $2.5$.** $1 + 0.5(1) = 1.5$, then $1.5 + 0.5(2)$.

9. When you separate the variables, the $+C$ belongs
   a) at the very end
   b) at the moment you integrate
   c) only if there's no starting point
   d) nowhere

> [!answer]- Check
> **b) at the moment you integrate.** Add it late, and the exam gives you almost nothing for the rest.

10. $\frac{dy}{dx} = y^2$ and $y(0) = 1$. $y =$
   a) $\frac{x^3}{3} + 1$
   b) $e^x$
   c) $\frac{1}{1 - x}$
   d) $\frac{1}{1 + x}$

> [!answer]- Check
> **c) $\frac{1}{1 - x}$.** $-\frac{1}{y} = x - 1$.

## Free response, 9 points

$\frac{dy}{dx} = \frac{2x}{y}$, with $y(1) = 3$. (a) Write the tangent line at $(1, 3)$, and use it to estimate $y(1.1)$. (b) Find $\frac{d^2y}{dx^2}$ in terms of $x$ and $y$. Is your estimate too big or too small? (c) Find the solution $y = f(x)$.

## Solution

> [!answer]- Free response, scored
> **(a)** Slope $\frac{2}{3}$ **[1]**, $y(1.1) \approx 3 + \frac{2}{3}(0.1) =$ **3.067** **[1]**
> **(b)** $\frac{2y - 2xy'}{y^2}$ **[1]** $= \frac{2y^2 - 4x^2}{y^3}$ **[1]**. At $(1, 3)$ it's $\frac{14}{27} > 0$, so the curve bends up, and the estimate is **too small** **[1]**
> **(c)** $\int y\,dy = \int2x\,dx$ **[1]** $\to \frac{y^2}{2} = x^2 + C$ **[1]**, $C = \frac{7}{2}$ **[1]**, $y = \sqrt{2x^2 + 7}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 8 Infinite Series (BC)/Notes 1, Sequences and Geometric Series
Can you add up infinitely many numbers and get a normal answer? Walk halfway to a wall, then half of what's left, then half again...

$\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots$

> [!question] Think first
> After 1 step you've gone $\frac{1}{2}$. After 2 steps, $\frac{3}{4}$. After 3, $\frac{7}{8}$. Where is it heading?

> [!answer]- Check
> **$1$**, the wall. The total never passes 1, and gets as close as you like. So the infinite sum *is* 1.

## Two words people mix up

> [!question] Fill in the gaps
> A ______ is a list: $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$, ... A ______ is a sum: $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots$
> A series converges if its ______ sums head for a finite number.

> [!answer]- Check
> **sequence**; **series**; **partial** (the running totals)

> [!question] Example 1. Sequences: just take a limit
> (a) $a_{n} = \frac{3n + 1}{2n - 5}$
> (b) $a_{n} = (-1)^{n}$
> (c) $a_{n} = \frac{n}{e^{n}}$

> [!answer]- Check
> (a) **$\frac{3}{2}$**
> (b) **Diverges**, it keeps jumping
> (c) **$0$**

> [!why] How can you add infinitely many numbers?
> You can't, really. What you can do is add the first 10, the first 100, the first 1000, and watch. If those totals settle down at some number, we *call* that the sum. If they don't, there's no sum.

## The first test, always

If a total is settling down, the amounts you're still adding must be shrinking to nothing. If they don't shrink to 0, the total can't settle. But careful, it only works that way round. Shrinking terms are *needed*, but they're not *enough*. (The next notes show the famous example, $\frac{1}{n}$.)

> [!key] nth-term test
> If the terms *don't* go to 0, the series **diverges**.
> If they *do* go to 0, you know **nothing** yet.

> [!question] Example 2. What does the nth-term test say?
> (a) $\sum\frac{n}{n + 1}$
> (b) $\sum\frac{1}{n}$
> (c) $\sum\cos\left(\frac{1}{n}\right)$

> [!answer]- Check
> (a) Terms $\to1$: **diverges**. (b) Terms $\to0$: **no conclusion**. (c) Terms $\to1$: **diverges**.

## Geometric series

Each term is the one before, times $r$.

**Where $\frac{a}{1 - r}$ comes from.** Write $S = a + ar + ar^{2} + \dots$ Multiply everything by $r$: rS $= ar + ar^{2} + \dots$ It's the same list without the first term! Subtract: $S$ − rS $= a$. So $S = \frac{a}{1 - r}$. It only makes sense if the terms die out, so $|r| < 1$.

> [!key] Geometric
> a $+ar + ar^{2} + \dots$ converges when **$|r| < 1$**, and the sum is **$\frac{a}{1 - r}$**, where a is the *first term*.

Why? Call the sum $S$. Then rS is the same list without its first term, so $S$ − rS $= a$.

**Example 3 (worked).** $\sum_{n=0}^{\infty} 5\left(\frac{2}{3}\right)^{n}$: $a = 5$, $r = \frac{2}{3}$, so $\frac{5}{\dfrac{1}{3}} =$ **$15$**

> [!question] Example 4
> (a) $\sum_{n=1}^{\infty} \frac{4}{3^{n}}$
> (b) $\sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^{n}$
> (c) $\sum_{n=0}^{\infty} \left(\frac{5}{4}\right)^{n}$

> [!hint]- For (a)
> It starts at $n = 1$, so the first term isn't 4.

> [!answer]- Check
> (a) $a = \frac{4}{3}$, $r = \frac{1}{3}$: **$2$**
> (b) $\frac{1}{\dfrac{3}{2}} =$ **$\frac{2}{3}$**
> (c) $r > 1$: **diverges**

> [!question] Example 5
> Write 0.272727... as a fraction.

> [!answer]- Check
> $\frac{27}{100} + \frac{27}{10000} + \dots$: $a = 0.27$, $r = 0.01$. $\frac{0.27}{0.99} =$ **$\frac{3}{11}$**

## Telescoping

> [!question] Example 6
> $\sum_{n=1}^{\infty} \left[\frac{1}{n} - \frac{1}{n + 1}\right]$

> [!hint]- Write out four terms
> What cancels?

> [!answer]- Check
> $\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \dots$ Everything cancels except $1 - \frac{1}{n + 1}$, which $\to$ **$1$**

## More practice

> [!question] 1.
> Find the sum of $\sum_{n=0}^{\infty} \frac{3}{4^n}$.

> [!answer]- Check
> Geometric, first term 3, ratio $\frac{1}{4}$: $\frac{3}{1 - \frac{1}{4}} =$ **4**

> [!question] 2.
> Does $\sum \frac{n}{2n + 1}$ converge?

> [!answer]- Check
> The terms go to $\frac{1}{2}$, not 0, so it **diverges** (nth term test).

> [!question] 3.
> $\lim a_n = 0$. Then $\sum a_n$
> a) converges
> b) might converge or not
> c) diverges
> d) adds up to 0

> [!answer]- Check
> **b) might converge or not.** $\frac{1}{n}$ goes to 0 and its sum still grows forever. Going to 0 is needed, but it isn't enough.
=== Unit 8 Infinite Series (BC)/Notes 2, Integral and Comparison Tests
> [!question] Warm up
> Does $\int_{1}^{\infty} \frac{1}{x}\,dx$ converge?

> [!answer]- Check
> **No**, $\ln b \to\infty$.

## The harmonic series

$1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots$ The terms go to 0. Surely it converges?

> [!question] Look at these groups
> $\frac{1}{3} + \frac{1}{4}$ is more than $\frac{1}{2}$. So is $\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8}$. What does that tell you?

> [!answer]- Check
> You can keep making groups worth more than $\frac{1}{2}$, forever. So the sum passes every number: it **diverges**. Terms going to 0 isn't enough. They have to go to 0 *fast*.

## Integral test and $p$-series

Draw $\frac{1}{n}$ as rectangles, each 1 wide. Their total area *is* the sum. The curve $\frac{1}{x}$ runs right along their corners. So if the area under the curve is endless, the rectangles' is too, and if it's finite, so is theirs. The two always go together.

> [!key] Integral test
> If $f$ is **positive, continuous and decreasing**, then $\sum f(n)$ and $\int_{1}^{\infty} f(x)\,dx$ do the *same* thing.

> [!key] $p$-series
> $\sum\frac{1}{n^{p}}$ converges if **$p > 1$** and diverges if **$p \le1$**.

> [!question] Example 1
> (a) $\sum\frac{1}{n^{3}}$
> (b) $\sum\frac{1}{\sqrt{n}}$
> (c) $\sum n^{-1.01}$
> (d) $\sum\frac{5}{n}$

> [!answer]- Check
> (a) **Converges**, $p = 3$
> (b) **Diverges**, $p = \frac{1}{2}$
> (c) **Converges**, barely
> (d) **Diverges**, 5 times the harmonic

> [!question] Example 2
> Use the integral test on $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$.

> [!answer]- Check
> $\frac{1}{x \ln x}$ is positive, continuous and decreasing for $x \ge2$. With $u = \ln x$, the integral is $\lim\ln(\ln b) - \ln(\ln2) = \infty$. **Diverges.**

## Comparison

> [!question] Fill in the gaps
> Smaller than a ______ series: converges. Bigger than a ______ series: diverges. The other two cases tell you ______ .

> [!answer]- Check
> **convergent**; **divergent**; **nothing**

**Example 3 (worked).** $\sum\frac{1}{n^{2} + 5}$

$0 < \frac{1}{n^{2} + 5} < \frac{1}{n^{2}}$, and $\sum\frac{1}{n^{2}}$ converges $(p = 2)$. So by the comparison test it **converges**.

> [!question] Example 4
> $\sum\frac{1}{\sqrt{n} - 0.5}$

> [!answer]- Check
> $\frac{1}{\sqrt{n} - 0.5} > \frac{1}{\sqrt{n}} > 0$, and $\sum\frac{1}{\sqrt{n}}$ diverges $\left(p = \frac{1}{2}\right)$. **Diverges.**

## Limit comparison

When the inequality points the wrong way, compare *sizes in the long run* instead.

Far out, only the biggest terms matter, just as with limits at infinity. If $\frac{a_{n}}{b_{n}}$ settles at a number like 2, then from some point on $a_{n}$ is about $2b_{n}$. A list that's twice as big as a finite one is finite, and twice an endless one is endless. So they share the same fate.

> [!key] Limit comparison
> If $a_{n}$, $b_{n} > 0$ and $\lim\frac{a_{n}}{b_{n}}$ is a **finite number bigger than 0**, both series do the same thing.
> Pick $b_{n}$ by keeping only the biggest power on the top and bottom.

**Example 5 (worked).** $\sum\frac{2n + 1}{n^{3} - n + 4}$

- Biggest powers: $\frac{n}{n^{3}} = \frac{1}{n^{2}}$. Let $b_{n} = \frac{1}{n^{2}}$.
- $\lim\left[\frac{2n + 1}{n^{3} - n + 4}\right] \cdot n^{2} =$ **$2$**
- Finite and positive, and $\sum\frac{1}{n^{2}}$ converges, so it **converges**

> [!question] Example 6
> (a) $\sum\frac{n}{n^{2} + 1}$
> (b) $\sum\frac{\sqrt{n}}{n^{2} + 3}$

> [!answer]- Check
> (a) Compare with $\frac{1}{n}$: limit 1. **Diverges.** (b) Compare with $\frac{1}{n^{3/2}}$: limit 1. **Converges.**

> [!mistake] Why does this earn nothing?
> "$\frac{1}{n^{2} + 5}$ converges because it's like $\frac{1}{n^{2}}$."

> [!answer]- Check
> Name the test, show the inequality (or the limit), and say why the *known* series converges.

## More practice

> [!question] 1.
> Does $\sum \frac{1}{n^2 + 5}$ converge?

> [!answer]- Check
> Each term is less than $\frac{1}{n^2}$, whose sum converges ($p = 2$). So **yes**, by direct comparison.

> [!question] 2.
> Does $\sum \frac{n}{n^3 - 2}$ (from $n = 2$) converge?

> [!answer]- Check
> It behaves like $\frac{1}{n^2}$. $\lim \frac{n/(n^3 - 2)}{1/n^2} = 1$, so both do the same: **converges**, by limit comparison.

> [!question] 3.
> Which series diverges?
> a) $\sum \left(\frac{1}{2}\right)^n$
> b) $\sum \frac{1}{\sqrt{n}}$
> c) $\sum \frac{1}{n^2}$
> d) $\sum \frac{1}{n^{3/2}}$

> [!answer]- Check
> **b) $\sum \frac{1}{\sqrt{n}}$.** It's a $p$-series with $p = \frac{1}{2}$, and it needs more than 1.
=== Unit 8 Infinite Series (BC)/Notes 3, Alternating Series
> [!question] Warm up
> Does $1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots$ converge?

> [!answer]- Check
> No. It's the harmonic series.

Now flip every other sign: $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots$

> [!question] Do four steps
> Work out the running totals: 1, then $1 - \frac{1}{2}$, and so on. What do they do?

> [!answer]- Check
> 1, 0.5, 0.833, 0.583, ... They swing back and forth, with **smaller and smaller swings**. They close in on one number (it's $\ln2 \approx0.693$).

Walk one step forward, half a step back, a third forward, a quarter back. Each step is shorter than the last, so you never get past where you turned around before. You're caught between walls that keep closing in. If the steps shrink to 0, the walls meet, and **you must be heading for one spot**.

That picture also gives you the error. The next step would carry you *past* the target. So you're never farther from it than the length of that step.

> [!key] Alternating series test
> $\sum(-1)^{n}b_{n}$ with $b_{n} > 0$ converges if (1) $b_{n}$ is **decreasing** and (2) **$\lim b_{n} = 0$**.

> [!question] Example 1
> (a) $\sum\frac{(-1)^{n}}{\sqrt{n}}$
> (b) $\sum(-1)^{n} \cdot\frac{n}{2n + 1}$

> [!answer]- Check
> (a) $\frac{1}{\sqrt{n}}$ decreases to 0: **converges**.
> (b) $\frac{n}{2n + 1} \to\frac{1}{2}$, not 0: **diverges**, by the nth-term test.

## Absolute or conditional?

Take away the minus signs and ask again.

> [!question] Fill in the gaps
> $\sum|a_{n}|$ converges: the series converges ______ .
> $\sum|a_{n}|$ diverges, but $\sum a_{n}$ converges: it converges ______ .

> [!answer]- Check
> **absolutely**; **conditionally** (it *needs* the minus signs)

> [!question] Example 2. Absolute, conditional or divergent?
> (a) $\sum\frac{(-1)^{n}}{n}$
> (b) $\sum\frac{(-1)^{n}}{n^{2}}$
> (c) $\sum(-1)^{n} \cdot\frac{2^{n}}{n}$

> [!answer]- Check
> (a) **Conditional.** Without the signs it's harmonic. (b) **Absolute**, $p = 2$. (c) **Diverges**: $\frac{2^{n}}{n}$ doesn't go to 0.

## How far off are you?

The swings get smaller, so the true sum is always *between* two totals in a row.

> [!key] Alternating series error
> If you stop early, |error| $\le$ **the first term you left out**.

**Example 3 (worked).** Estimate $\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{3}}$ with 3 terms.

$1 - \frac{1}{8} + \frac{1}{27} \approx0.912$. The next term is $\frac{1}{64}$, so the error is **at most $\frac{1}{64}$**.

> [!question] Example 4
> How many terms of $\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{2}}$ guarantee an error of at most 0.01?

> [!answer]- Check
> The first one left out must be $\le\frac{1}{100}$: $(N + 1)^{2} \ge100$, so $N =$ **9 terms**

> [!question] Example 5
> In Example 3, is 0.912 too big or too small?

> [!answer]- Check
> **Too big.** The next term is $-\frac{1}{64}$, so the total swings down from here.

## More practice

> [!question] 1.
> Does $\sum \frac{(-1)^n}{\sqrt{n}}$ converge absolutely, conditionally or not at all?

> [!answer]- Check
> The terms shrink to 0 and change sign, so it converges. Without the signs, $p = \frac{1}{2}$ diverges. **Conditionally.**

> [!question] 2.
> How far off can $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4}$ be from the whole alternating series?

> [!answer]- Check
> At most the next term: **$\frac{1}{5}$**.

> [!question] 3.
> How many terms of $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2}$ make the error less than 0.01?
> a) $5$
> b) $9$
> c) $10$
> d) $100$

> [!answer]- Check
> **c) $10$.** The first one left out must be under 0.01. $\frac{1}{11^2} \approx 0.0083$ is, and $\frac{1}{10^2} = 0.01$ isn't *less*.
=== Unit 8 Infinite Series (BC)/Notes 4, Ratio Test and Power Series
> [!question] Warm up
> Simplify $\frac{(n + 1)!}{n!}$ and $\frac{3^{n+1}}{3^{n}}$.

> [!answer]- Check
> **$n + 1$** and **$3$**

## Ratio test

In a geometric series each term is $r$ times the last. The ratio test asks: *in the long run, is this one like a geometric series?*

In a geometric series, each term is $r$ times the last, and it converges if $|r| < 1$. Other series aren't exactly geometric, but many become *nearly* geometric far out. The ratio test asks: **what does the ratio settle down to?** Below 1, it shrinks like a geometric series, and it converges. Above 1, the terms grow. Exactly 1 is too close to call: $\frac{1}{n}$ and $\frac{1}{n^{2}}$ both give 1, and one diverges while the other converges.

> [!key] Ratio test
> $L = \lim\left|\frac{a_{n+1}}{a_{n}}\right|$. **$L < 1$**: converges absolutely. **$L > 1$**: diverges. **$L = 1$**: no conclusion.
> Use it for factorials and nth powers. For plain powers of $n$ it always gives 1, so don't bother.

**Example 1 (worked).** $\sum\frac{n^{2}}{3^{n}}$

$\left|\frac{a_{n+1}}{a_{n}}\right| = \left[\frac{(n + 1)^{2}}{3^{n+1}}\right] \cdot\left[\frac{3^{n}}{n^{2}}\right] = \frac{1}{3} \cdot\left[\frac{n + 1}{n}\right]^{2} \to$ **$\frac{1}{3} < 1$**. Converges.

> [!question] Example 2
> (a) $\sum\frac{5^{n}}{n!}$
> (b) $\sum\frac{n!}{100^{n}}$
> (c) $\sum\frac{1}{n^{4}}$

> [!answer]- Check
> (a) $\frac{5}{n + 1} \to0$: **converges**
> (b) $\frac{n + 1}{100} \to\infty$: **diverges**
> (c) The ratio gives 1, no help. It's a $p$-series: **converges**.

![[series-tests.svg|Go down the list and stop at the first yes]]

## Power series

Now put an $x$ in it: $\sum c_{n}(x - a)^{n}$. For some $x$ it converges, for others it doesn't. *Which* $x$?

> [!why] Why is there always an interval in the middle?
> Each term has $(x - c)^{n}$ in it. Near $c$ that's a small number to a high power, which dies quickly. Far from $c$, it's a big number to a high power, which explodes. Somewhere between is the edge. At the edge itself the ratio is 1, so the test can't decide, and you have to check both ends by hand.

> [!key] Finding the interval of convergence
> 1. Ratio test, keeping $|x - a|$
> 2. Set the limit **$< 1$** and solve. That gives the *radius* $R$.
> 3. **Test both endpoints by hand.** The ratio test says nothing there.

**Example 3 (worked).** $\sum_{n=1}^{\infty} \frac{(x - 2)^{n}}{n \cdot3^{n}}$

1. Ratio: $|x - 2| \cdot\frac{n}{3(n + 1)} \to\frac{|x - 2|}{3}$
2. $|x - 2| < 3$, so $R = 3$, and $-1 < x < 5$
3. $x = 5$: $\sum\frac{1}{n}$, harmonic, **diverges**. $x = -1$: $\sum\frac{(-1)^{n}}{n}$, **converges** (alternating).
4. Interval: **$-1 \le x < 5$**

> [!question] Example 4
> (a) $\sum\frac{x^{n}}{n^{2}}$
> (b) $\sum\frac{x^{n}}{n!}$
> (c) $\sum n! \cdot x^{n}$

> [!answer]- Check
> (a) $|x| < 1$, and both ends give a convergent $p = 2$ series: **$[-1,\, 1]$**
> (b) $\frac{|x|}{n + 1} \to0$ for every $x$: **all real numbers**, $R = \infty$
> (c) Goes to $\infty$ unless $x = 0$: **only $x = 0$**, $R = 0$

> [!question] Example 5
> A power series centered at 4 converges at $x = 1$. What do you know at $x = 6$? At $x = 8$?

> [!answer]- Check
> $x = 1$ is 3 away, so $R \ge3$. $x = 6$ is only 2 away: **converges**. $x = 8$ is 4 away: **can't tell**.

## More practice

> [!question] 1.
> Find the interval of convergence of $\sum \frac{(x - 2)^n}{n3^n}$.

> [!answer]- Check
> Ratio: $\frac{|x - 2|}{3} < 1$, so $-1 < x < 5$. At 5: $\sum\frac{1}{n}$, diverges. At −1: alternating, converges. **$[-1, 5)$**

> [!question] 2.
> The ratio test on $\sum \frac{n!}{5^n}$ gives
> a) converges, since the limit's 0
> b) nothing, since the limit's 1
> c) converges, since $5 > 1$
> d) diverges, since the limit's infinite

> [!answer]- Check
> **d) diverges, since the limit's infinite.** $\frac{n + 1}{5} \to \infty$. Factorials beat powers.

> [!question] 3.
> A power series centered at 1 converges at $x = 4$. What do you know at $x = -1$? At $x = 5$?

> [!answer]- Check
> The radius is at least 3. −1 is only 2 away, so it **converges**. 5 is 4 away, so you **can't tell**.
=== Unit 8 Infinite Series (BC)/Notes 5, Taylor Polynomials
> [!question] Warm up
> What's the tangent line to $f(x) = e^{x}$ at $x = 0$?

> [!answer]- Check
> **$y = 1 + x$**. It has the same height and slope as $e^{x}$ at 0.

## Better than a tangent line

A line can match the height and the slope. A parabola can match the *bend* too. A cubic matches one thing more...

![[taylor.svg|Each new term hugs the curve a little longer]]

> [!question] Work it out
> $P(x) = a + bx + cx^{2}$. Find $a$, $b$ and $c$ so that $P$, $P'$ and $P''$ match $f$ at $x = 0$.

> [!answer]- Check
> $P(0) = a$, $P'(0) = b$, $P''(0) = 2c$. So **$a = f(0)$, $b = f'(0)$, $c = \frac{f''(0)}{2}$**. A cubic term would need $\frac{f'''(0)}{6}$. That's where the **factorials** come from.

## Matching a curve, one derivative at a time

A tangent line has the right height and the right slope at one point. That's good for a short way, but the curve bends and the line doesn't. So add an $x^{2}$ term, chosen so that the *bend* (the second derivative) matches too. Now it follows the curve for longer. Add an $x^{3}$ term to match how the bend is changing, and so on.

> [!why] Why are there factorials?
> Differentiate $x^{3}$ three times: $3x^{2}$, $6x$, **$6$**. That $6 = 3!$ gets in the way. You want the third derivative to be f ‴(a), so divide by $3!$ first to cancel it.

> [!key] Taylor polynomial centered at a
> $P(x) = f(a) + f'(a)(x - a) + \left[\frac{f''(a)}{2!}\right](x - a)^{2} + \left[\frac{f'''(a)}{3!}\right](x - a)^{3} + \dots$
> When $a = 0$ it's called a **Maclaurin** polynomial.

**Example 1 (worked).** Degree 3 for $f(x) = \ln x$, centered at 1

| | at $x = 1$ | $\div n!$ |
|---|---|---|
| $f = \ln x$ | 0 | 0 |
| $f' = \frac{1}{x}$ | 1 | 1 |
| $f'' = -\frac{1}{x^{2}}$ | $-1$ | $-\frac{1}{2}$ |
| $f''' = \frac{2}{x^{3}}$ | 2 | $\frac{1}{3}$ |

$P_{3} =$ **$(x - 1) - \frac{(x - 1)^{2}}{2} + \frac{(x - 1)^{3}}{3}$**

> [!question] Example 2
> Find the degree 2 Taylor polynomial for $\sqrt{x}$ centered at 4, and use it to estimate $\sqrt{4.2}$.

> [!answer]- Check
> $f = 2$, $f' = \frac{1}{4}$, $f'' = -\frac{1}{4} \cdot4^{-3/2} = -\frac{1}{32}$.
> $P_{2} =$ **$2 + \frac{1}{4}(x - 4) - \frac{1}{64}(x - 4)^{2}$**. At 4.2: $2 + 0.05 - 0.000625 =$ **$2.049375$** (really 2.049390).

> [!question] Example 3. Backwards
> $P(x) = 5 - 2(x - 3) + 4(x - 3)^{2}$ is the degree 2 Taylor polynomial of $f$ at 3. Find $f(3)$, $f'(3)$ and $f''(3)$. Is there a relative max or min at 3?

> [!answer]- Check
> **$5$**, **$-2$**, and $4 = \frac{f''}{2!}$, so **$8$**. Neither: $f'(3)$ isn't 0.

> [!mistake] The most common error
> "The coefficient of $(x - 3)^{2}$ is 4, so $f''(3) = 4$."

> [!answer]- Check
> The coefficient is $f''(3)$**/$2!$**. Multiply back by the factorial.

## Lagrange error bound

Your polynomial has matched $n$ derivatives. What it's missing begins with the *next* one. So the error looks like the next term. You don't know exactly where that derivative should be taken, so be careful and use the **biggest** it could be. Then the true error can't be more.

> [!key] How far off can $P$ be?
> $|f(x) - P_{n}(x)| \le$ **$M \cdot\frac{|x - a|^{n+1}}{(n + 1)!}$**
> $M$ is at least as big as $|f^{(n+1)}|$ anywhere between a and $x$. It looks just like the *next term*.

**Example 4 (worked).** Estimate $e^{0.1}$ with degree 2 at 0, and bound the error.

- $P_{2}(0.1) = 1 + 0.1 + 0.005 = 1.105$
- The third derivative is $e^{x}$. On [0, 0.1] it's less than 2, so $M = 2$ is safe.
- Error $\le\frac{2(0.1)^{3}}{3!} \approx$ **$0.000333$**

> [!question] Example 5
> $|f^{(4)}(x)| \le6$ for all $x$. How far off can the degree 3 polynomial at 1 be when $x = 1.5$?

> [!answer]- Check
> $\frac{6(0.5)^{4}}{4!} = \frac{6}{16 \cdot24} =$ **$\frac{1}{64}$**

## More practice

> [!question] 1.
> $f(0) = 2$, $f'(0) = -3$, $f''(0) = 4$, $f'''(0) = 12$. Write the third-degree Taylor polynomial at 0.

> [!answer]- Check
> $2 - 3x + \frac{4}{2}x^2 + \frac{12}{6}x^3 =$ **$2 - 3x + 2x^2 + 2x^3$**

> [!question] 2.
> $P(x) = 5 - 2(x - 3)^2 + (x - 3)^3$ is $f$'s Taylor polynomial at 3. $f''(3)$ is
> a) $-4$
> b) $-2$
> c) $-1$
> d) $6$

> [!answer]- Check
> **a) $-4$.** The coefficient is $\frac{f''(3)}{2!}$, so $f'' = 2(-2)$. There's no $(x - 3)$ term, so $f'(3) = 0$: it's a local maximum.

> [!question] 3.
> Use $1 + x + \frac{x^2}{2}$ to estimate $e^{0.2}$, and find the largest the error can be, using $e^{0.2} < 2$.

> [!answer]- Check
> **1.22**. Error $\leq \frac{2(0.2)^3}{3!} \approx$ **0.0027** (really 0.0014).
=== Unit 8 Infinite Series (BC)/Notes 6, Building Series
> [!question] Warm up
> $\sum_{n=0}^{\infty} x^{n} =$ ? For which $x$?

> [!answer]- Check
> **$\frac{1}{1 - x}$**, for $|x| < 1$. It's geometric.

## Four to know by heart

> [!why] Why does $\cos x$ have only even powers?
> Cosine is the same on both sides of 0. So is $x^{2}$, but $x^{3}$ isn't: it's negative on the left. Any odd power would spoil the symmetry. Sine is the opposite: flip the side and it flips its sign, just as odd powers do.

> [!key] Maclaurin series
> $e^{x} = 1 + x + \frac{x^{2}}{2!} + \frac{x^{3}}{3!} + \dots= \sum$ **$\frac{x^{n}}{n!}$** (all $x$)
> $\sin x = x - \frac{x^{3}}{3!} + \frac{x^{5}}{5!} - \dots= \sum$ **$\frac{(-1)^{n}x^{2n+1}}{(2n + 1)!}$** (all $x$)
> $\cos x = 1 - \frac{x^{2}}{2!} + \frac{x^{4}}{4!} - \dots= \sum$ **$\frac{(-1)^{n}x^{2n}}{(2n)!}$** (all $x$)
> $\frac{1}{1 - x} = 1 + x + x^{2} + \dots= \sum$ **$x^{n}$** $(|x| < 1)$

*Remember: sine is odd, so odd powers. Cosine is even, so even powers.*

## Make new ones from old ones

Don't start from derivatives. **Substitute, multiply, differentiate or integrate** a series you know.

**Example 1 (worked).** $e^{-x^{2}}$: put $-x^{2}$ in place of $x$: **$1 - x^{2} + \frac{x^{4}}{2!} - \frac{x^{6}}{3!} + \dots$**

> [!question] Example 2
> Find the first three nonzero terms. (a) $x \cdot\cos(2x)$
> (b) $\frac{1}{1 + x^{2}}$
> (c) $\sin(x^{2})$

> [!answer]- Check
> (a) $x\left[1 - \frac{(2x)^{2}}{2!} + \frac{(2x)^{4}}{4!}\right] =$ **$x - 2x^{3} + \frac{2}{3}x^{5}$**
> (b) Put in $-x^{2}$: **$1 - x^{2} + x^{4}$**
> (c) **$x^{2} - \frac{x^{6}}{3!} + \frac{x^{10}}{5!}$**

> [!question] Example 3
> Use 2(b) to find a series for $\arctan x$.

> [!hint]- What's the connection?
> $\arctan x = \int_{0}^{x} \frac{1}{1 + t^{2}}\,dt$. Integrate term by term.

> [!answer]- Check
> **$x - \frac{x^{3}}{3} + \frac{x^{5}}{5} - \frac{x^{7}}{7} + \dots$** The radius stays the same, $R = 1$. (The endpoints can change.)

> [!question] Example 4
> Differentiate the series for $\frac{1}{1 - x}$. Which function do you get?

> [!answer]- Check
> **$\frac{1}{(1 - x)^{2}} = 1 + 2x + 3x^{2} + 4x^{3} + \dots$** $= \sum_{n=1}^{\infty} n \cdot x^{n-1}$

## What they're good for

> [!question] Example 5. An impossible integral
> Estimate $\int_{0}^{1} e^{-x^{2}}\,dx$ with the first three terms. How far off can it be?

> [!answer]- Check
> $\left[x - \frac{x^{3}}{3} + \frac{x^{5}}{10}\right]_{0}^{1} = 1 - \frac{1}{3} + \frac{1}{10} =$ **$\frac{23}{30} \approx0.767$**. It alternates, so the error is at most the next term, $\frac{\dfrac{1}{7}}{3!} =$ **$\frac{1}{42}$**.

> [!question] Example 6. A limit without L'Hospital
> $\lim_{x\to0} \frac{1 - \cos x}{x^{2}}$

> [!answer]- Check
> $\frac{\dfrac{x^{2}}{2} - \dfrac{x^{4}}{24} + \dots}{x^{2}} = \frac{1}{2} - \frac{x^{2}}{24} + \dots\to$ **$\frac{1}{2}$**

> [!question] Example 7. Recognize it
> (a) $1 + 3 + \frac{9}{2!} + \frac{27}{3!} + \dots$
> (b) $\pi- \frac{\pi^{3}}{3!} + \frac{\pi^{5}}{5!} - \dots$
> (c) $\sum_{n=0}^{\infty} \frac{(-1)^{n}}{4^{n}}$

> [!answer]- Check
> (a) **$e^{3}$**
> (b) $\sin\pi=$ **$0$**
> (c) geometric, $r = -\frac{1}{4}$: **$\frac{4}{5}$**

## More practice

> [!question] 1.
> Write the first three nonzero terms for $x\sin(x^2)$.

> [!answer]- Check
> $\sin u = u - \frac{u^3}{6} + \frac{u^5}{120}$ with $u = x^2$, times $x$: **$x^3 - \frac{x^7}{6} + \frac{x^{11}}{120}$**

> [!question] 2.
> Which function is $1 - x^2 + x^4 - x^6 + \dots$?
> a) $e^{-x^2}$
> b) $\frac{1}{1 - x^2}$
> c) $\cos x$
> d) $\frac{1}{1 + x^2}$

> [!answer]- Check
> **d) $\frac{1}{1 + x^2}$.** Geometric with ratio $-x^2$. Cosine and $e^{-x^2}$ would have factorials.

> [!question] 3.
> Use a series to find $\lim_{x\to0} \frac{1 - \cos x}{x^2}$.

> [!answer]- Check
> $1 - \cos x = \frac{x^2}{2} - \frac{x^4}{24} + \dots$ Divide by $x^2$: **$\frac{1}{2}$**
=== Unit 8 Infinite Series (BC)/Practice
For 1 to 8, decide whether it converges, and **name the test**.

> [!question] 1.
> $\sum\frac{3n^{2} + 1}{5n^{2} - 2}$

> [!answer]- Check
> Terms $\to\frac{3}{5}$. **Diverges**, nth-term test.

> [!question] 2.
> $\sum7 \cdot\left(-\frac{3}{5}\right)^{n}$

> [!answer]- Check
> **Converges**, geometric with $|r| = \frac{3}{5}$

> [!question] 3.
> $\sum\frac{n + 4}{n^{3} + 2n}$

> [!answer]- Check
> **Converges**, limit comparison with $\frac{1}{n^{2}}$ (limit 1)

> [!question] 4.
> $\sum n \cdot e^{-n^{2}}$

> [!answer]- Check
> **Converges**, by the integral test $(u = x^{2})$ or the ratio test

> [!question] 5.
> $\sum\frac{(2n)!}{(n!)^{2}}$

> [!answer]- Check
> Ratio: $\frac{(2n + 2)(2n + 1)}{(n + 1)^{2}} \to4$. **Diverges**, ratio test.

> [!question] 6.
> $\sum_{n=2}^{\infty} \frac{(-1)^{n}}{\ln n}$

> [!answer]- Check
> **Converges** by the alternating series test. It's *conditional*, since $\frac{1}{\ln n} > \frac{1}{n}$.

> [!question] 7.
> $\sum\frac{\sin n}{n^{2}}$

> [!answer]- Check
> $\frac{|\sin n|}{n^{2}} \le\frac{1}{n^{2}}$. **Converges absolutely**, comparison test.

> [!question] 8.
> $\sum\frac{2^{n}}{3^{n} + 1}$

> [!answer]- Check
> $\frac{2^{n}}{3^{n} + 1} < \left(\frac{2}{3}\right)^{n}$. **Converges**, comparison with a geometric series.

> [!question] 9.
> Interval of convergence of $\sum_{n=1}^{\infty} \frac{(x + 1)^{n}}{\sqrt{n} \cdot2^{n}}$

> [!answer]- Check
> $|x + 1| < 2$. At $x = 1$: $\sum\frac{1}{\sqrt{n}}$ diverges. At $x = -3$: alternating, converges. **[$-3$, 1)**

> [!question] 10.
> First four nonzero terms of the Maclaurin series for $x^{2} \cdot e^{x}$

> [!answer]- Check
> **$x^{2} + x^{3} + \frac{x^{4}}{2} + \frac{x^{5}}{6}$**

> [!question] 11.
> $f(0) = 2$, $f'(0) = 0$, $f''(0) = -6$, $f'''(0) = 12$. Write the degree 3 Maclaurin polynomial. Does $f$ have a relative max or min at 0?

> [!answer]- Check
> **$2 - 3x^{2} + 2x^{3}$**. A **relative max**, because $f'(0) = 0$ and $f''(0) < 0$.

> [!question] 12.
> The Maclaurin series of $f$ is $\sum\frac{x^{n}}{n + 1}$. Find $f$ ⁽⁵⁾(0).

> [!answer]- Check
> The coefficient of $x^{5}$ is $\frac{1}{6} = \frac{f^{(5)}(0)}{5!}$, so $\frac{120}{6} =$ **$20$**

> [!question] 13.
> Use the first two nonzero terms of $\sin x$ to estimate $\sin(0.3)$, and bound the error.

> [!answer]- Check
> $0.3 - \frac{0.027}{6} =$ **$0.2955$**. Error at most $\frac{0.3^{5}}{120} \approx$ **$0.00002$**
=== Unit 8 Infinite Series (BC)/Quiz, 18 Points
**30 minutes. No calculator. Notes closed.**

> [!question] 1. (2 points each) Converge or diverge? Justify.
> (a) $\sum\frac{n}{3n + 2}$
> (b) $\sum\frac{n^{3}}{2^{n}}$
> (c) $\sum\frac{1}{n^{2} + n}$

> [!answer]- Solutions
> One point for the answer, one for a *named* test with its work.
> (a) **Diverges**: terms $\to\frac{1}{3}$, not 0 (nth-term test)
> (b) **Converges**: the ratio $\to\frac{1}{2} < 1$ (ratio test)
> (c) **Converges**: $\frac{1}{n^{2} + n} < \frac{1}{n^{2}}$, and $\sum\frac{1}{n^{2}}$ converges, $p = 2$ (comparison). It also telescopes.

> [!question] 2. (5 points)
> Find the interval of convergence of $\sum_{n=1}^{\infty} \frac{(x - 3)^{n}}{n \cdot4^{n}}$.

> [!answer]- Solutions
> 1 point: setting up the ratio. 1 point: limit $\frac{|x - 3|}{4}$.
> 1 point: $-1 < x < 7$
> 1 point: testing $x = 7$ (harmonic, diverges) and $x = -1$ (alternating, converges)
> 1 point: **$-1 \le x < 7$**

> [!question] 3. (7 points)
> $f(x) = \cos(2x)$.
> (a) Write the first three nonzero terms and the general term of its Maclaurin series.
> (b) Use the first two nonzero terms to estimate $f(0.1)$.
> (c) Show that your estimate is within 0.0001 of the true value.
> (d) Write the first three nonzero terms of a series for $\int_{0}^{x} \cos(2t)\,dt$.

> [!answer]- Solutions
> (a) 1 point: **$1 - 2x^{2} + \frac{2}{3}x^{4}$**. 1 point: **$\frac{(-1)^{n}(2x)^{2n}}{(2n)!}$**
> (b) 1 point: $1 - 2(0.01) =$ **$0.98$**
> (c) 1 point: the series alternates with terms decreasing to 0, so the error is at most the first term left out. 1 point: $\frac{2}{3}(0.0001) \approx0.000067$ **$< 0.0001$**
> (d) 1 point for integrating term by term. 1 point: **$x - \frac{2}{3}x^{3} + \frac{2}{15}x^{5}$**

**16 to 18:** on to Unit 9. **12 to 15:** redo what you missed tomorrow. **Under 12:** make a card for each test: what it needs, and what it tells you. This unit is mostly about *choosing*.
=== Unit 8 Infinite Series (BC)/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\sum_{n=0}^\infty3\left(\frac{1}{4}\right)^n =$
   a) $4$
   b) it diverges
   c) $12$
   d) $3$

> [!answer]- Check
> **a) $4$.** $\frac{3}{1 - 1/4}$.

2. Which series diverges?
   a) $\sum\frac{(-1)^n}{n}$
   b) $\sum\frac{1}{n^2}$
   c) $\sum\left(\frac{2}{3}\right)^n$
   d) $\sum\frac{1}{\sqrt{n}}$

> [!answer]- Check
> **d) $\sum\frac{1}{\sqrt{n}}$.** A $p$-series with $p = \frac{1}{2}$.

3. The terms of a series go to 0. The series
   a) converges
   b) adds up to 0
   c) diverges
   d) may converge or diverge

> [!answer]- Check
> **d) may converge or diverge.** $\sum\frac{1}{n}$ is the warning.

4. For $\sum\frac{n}{n + 1}$, the quickest reason that it diverges is
   a) its terms don't go to 0
   b) the integral test
   c) it's a $p$-series
   d) the ratio test

> [!answer]- Check
> **a) its terms don't go to 0.** They go to 1.

5. $\sum\frac{(-1)^n}{\sqrt{n}}$
   a) converges absolutely
   b) converges to 0
   c) diverges
   d) converges conditionally

> [!answer]- Check
> **d) converges conditionally.** It alternates and shrinks to 0, but without the signs it diverges.

6. The ratio test for $\sum\frac{2^n}{n!}$ gives a limit of
   a) $2$, so it diverges
   b) $\infty$, so it diverges
   c) $1$, so it doesn't decide
   d) $0$, so it converges

> [!answer]- Check
> **d) $0$, so it converges.** $\frac{2}{n + 1} \to 0$.

7. The radius of convergence of $\sum\frac{(x - 1)^n}{3^n}$ is
   a) $1$
   b) $\frac{1}{3}$
   c) $3$
   d) $\infty$

> [!answer]- Check
> **c) $3$.** $\left|\frac{x - 1}{3}\right| < 1$.

8. The coefficient of $x^3$ in the Maclaurin series of $e^{2x}$ is
   a) $\frac{2}{3}$
   b) $8$
   c) $\frac{4}{3}$
   d) $\frac{1}{6}$

> [!answer]- Check
> **c) $\frac{4}{3}$.** $\frac{2^3}{3!}$.

9. $f(0) = 1$, $f'(0) = 2$, $f''(0) = 6$. The second-degree Taylor polynomial at 0 is
   a) $6 + 2x + x^2$
   b) $1 + 2x + 6x^2$
   c) $1 + 2x + 3x^2$
   d) $1 + 2x + 12x^2$

> [!answer]- Check
> **c) $1 + 2x + 3x^2$.** $\frac{6}{2!} = 3$.

10. $\sin(0.1)$ is estimated with $0.1 - \frac{0.1^3}{6}$. The error is at most
   a) $\frac{0.1^3}{6}$
   b) $0.1^5$
   c) $\frac{0.1^4}{24}$
   d) $\frac{0.1^5}{120}$

> [!answer]- Check
> **d) $\frac{0.1^5}{120}$.** An alternating series: the first term you left out.

## Free response, 9 points

$f(x) = \sum_{n=1}^\infty\frac{(x - 2)^n}{n4^n}$. (a) Find the interval of convergence. (b) Write the first three nonzero terms of $f'(x)$. (c) $f'(x)$ is a geometric series. Find a simple formula for it.

## Solution

> [!answer]- Free response, scored
> **(a)** Ratio: $\left|\frac{x - 2}{4}\cdot\frac{n}{n + 1}\right|$ **[1]** $\to \frac{|x - 2|}{4} < 1$ **[1]**, so $-2 < x < 6$ **[1]**. At $x = 6$: $\sum\frac{1}{n}$ diverges **[1]**. At $x = -2$: $\sum\frac{(-1)^n}{n}$ converges **[1]**. So **$[-2, 6)$**
> **(b)** $\frac{1}{4} + \frac{x - 2}{16} + \frac{(x - 2)^2}{64}$ **[1]** **[1]**
> **(c)** First term $\frac{1}{4}$, ratio $\frac{x - 2}{4}$ **[1]**: $\frac{1/4}{1 - (x - 2)/4} =$ **$\frac{1}{6 - x}$** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 9 Parametric, Polar, Vectors (BC)/Notes 1, Parametric Curves
> [!question] Warm up
> An ant is at $x = t^{2}$ and $y = 2t$ after $t$ seconds. Where is it at $t = 0$, 1, 2 and 3?

> [!answer]- Check
> $(0,\, 0)$, $(1,\, 2)$, $(4,\, 4)$, $(9,\, 6)$. You're not told $y$ in terms of $x$. You're told *where it is, and when*.

![[path.svg|Each value of t is one point on the path]]

## Slope

Up and across both depend on $t$, so divide their rates.

A bug walks on a sheet of paper. Its $x$ and $y$ each depend on the time. In a tiny moment it moves $dx$ across and $dy$ up. The slope of its path is up over across: **$\frac{dy}{dx}$**, and since both happen in the same $dt$, that's $\frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}$.

> [!key] First derivative
> $\frac{dy}{dx} =$ **$\frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}$**

> [!question] Fill in the gaps
> The tangent is horizontal where ______ $= 0$, and vertical where ______ $= 0$ (if the other one isn't 0 too).

> [!answer]- Check
> **$\frac{dy}{dt}$**; **$\frac{dx}{dt}$**

**Example 1 (worked).** $x = t^{2} + 1$, $y = t^{3} - 3t$. Tangent line at $t = 2$:

- Point: $(5,\, 2)$
- $\frac{dy}{dx} = \frac{3t^{2} - 3}{2t} = \frac{9}{4}$
- **$y - 2 = \frac{9}{4}(x - 5)$**

> [!question] Example 2
> Same curve. Find the points with a horizontal tangent, and with a vertical tangent.

> [!answer]- Check
> Horizontal: $3t^{2} - 3 = 0$, so $t = \pm1$: **$(2,\, -2)$ and $(2,\, 2)$**. Vertical: $2t = 0$, so $t = 0$: **$(1,\, 0)$**

## Second derivative: careful

> [!why] Why divide by $\frac{dx}{dt}$ again?
> The second derivative asks how the slope changes **as you go along $x$**. But your slope is a formula in $t$. So $\frac{d}{dt}$ tells you how it changes per *second*. Divide by how much $x$ changes per second, and you have it per unit of $x$.

> [!key] Second derivative
> $\frac{d^{2}y}{dx^{2}} =$ **[$\frac{d}{dt}$ of $\left(\frac{dy}{dx}\right)$] / $\left(\frac{dx}{dt}\right)$**

You divide by $\frac{dx}{dt}$ *again*. Forgetting that is the classic error.

**Example 3 (worked).** Same curve: $\frac{dy}{dx} = \frac{3}{2}\left(t - \frac{1}{t}\right)$

- $\frac{d}{dt}$ of that: $\frac{3}{2}\left(1 + \frac{1}{t^{2}}\right)$
- Divide by $2t$: $\frac{d^{2}y}{dx^{2}} =$ **$\frac{\dfrac{3}{4}\left(1 + \dfrac{1}{t^{2}}\right)}{t}$**
- At $t = 2$: $\frac{\dfrac{3}{4}\left(\dfrac{5}{4}\right)}{2} = \frac{15}{32} > 0$, so it's concave up there

> [!question] Example 4
> $x = 2t$, $y = t^{2} + 4t$. Find $\frac{dy}{dx}$ and $\frac{d^{2}y}{dx^{2}}$.

> [!answer]- Check
> $\frac{dy}{dx} = \frac{2t + 4}{2} =$ **$t + 2$**. $\frac{d^{2}y}{dx^{2}} = \frac{1}{2}$. *Not 1.*

## Length

> [!key] Arc length
> **$L = \int\sqrt{\left(\frac{dx}{dt}\right)^{2} + \left(\frac{dy}{dt}\right)^{2}}\,dt$**

> [!question] Example 5
> Find the length of $x = 3 \cos t$, $y = 3 \sin t$ from $t = 0$ to $2\pi$. Which shape is it?

> [!answer]- Check
> $\sqrt{9 \sin^{2} t + 9 \cos^{2} t} = 3$, so $L =$ **$6\pi$**: the circumference of a circle of radius 3 ✓

## More practice

> [!question] 1.
> $x = t^2$, $y = t^3 - 3t$. Find $\frac{dy}{dx}$ at $t = 2$.

> [!answer]- Check
> $\frac{3t^2 - 3}{2t} = \frac{9}{4}$: **$\frac{9}{4}$**

> [!question] 2.
> For the same curve, where's the tangent horizontal?

> [!answer]- Check
> $3t^2 - 3 = 0$ at $t = \pm1$, where $\frac{dx}{dt} \neq 0$. The points are **(1, −2) and (1, 2)**.

> [!question] 3.
> $\frac{d^2y}{dx^2}$ for a parametric curve is
> a) $\frac{d^2y/dt^2}{d^2x/dt^2}$
> b) $\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$
> c) $\left(\frac{dy}{dx}\right)^2$
> d) $\frac{d}{dt}\left(\frac{dy}{dx}\right)$

> [!answer]- Check
> **b) $\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$.** You want the change of slope per $x$, so differentiate the slope by $t$, and divide by $\frac{dx}{dt}$ once more.
=== Unit 9 Parametric, Polar, Vectors (BC)/Notes 2, Vectors and Motion in a Plane
> [!question] Warm up
> You walk 3 m east, then 4 m north. How far are you from the start?

> [!answer]- Check
> **5 m**. You'll use that triangle on this whole page.

Everything from motion on a line still works. You just do it twice, once for $x$ and once for $y$.

The two directions don't know about each other. So treat them as two separate one-dimensional problems that share a clock. Only at the end, when you want the **speed**, do they come together, by Pythagoras: $\frac{dx}{dt}$ across and $\frac{dy}{dt}$ up are the legs, and the speed is the hypotenuse.

> [!question] Fill in the gaps
> Position $\langle x(t),\, y(t)\rangle$. Velocity: ______ . Acceleration: ______ .
> Speed $=$ ______ . Total distance $=$ ______ .

> [!answer]- Check
> **$\langle x'(t),\, y'(t)\rangle$**; **$\langle x''(t),\, y''(t)\rangle$**; **$\sqrt{(x')^{2} + (y')^{2}}$**; **$\int$ (speed) $dt$**

> [!warning] Speed is one number
> Velocity is a vector with two parts. Speed is its *length*. "Find the speed" with ⟨3, 4⟩ as the answer earns nothing. It's 5.

**Example 1 (worked).** $x = t^{3} - t$, $y = 4t^{2}$. At $t = 1$:

- Velocity $\langle3t^{2} - 1,\, 8t\rangle=$ **⟨2, 8⟩**
- Speed $\sqrt{4 + 64} =$ **$\sqrt{68}$**
- Acceleration $\langle6t,\, 8\rangle=$ **⟨6, 8⟩**

> [!question] Example 2
> $v(t) = \langle2t,\, 3t^{2} - 3\rangle$, and at $t = 0$ the particle is at $(1,\, 5)$.
> (a) Where is it at $t = 2$? (b) When is it moving straight sideways? (c) Write the distance travelled from $t = 0$ to $t = 2$ as an integral.

> [!answer]- Check
> (a) $x = 1 + \int_{0}^{2} 2t\,dt = 5$. $y = 5 + \int_{0}^{2} (3t^{2} - 3)\,dt = 5 + 2 = 7$. **$(5,\, 7)$**
> (b) $y' = 0$ and $x' \ne0$: **$t = 1$**
> (c) **$\int_{0}^{2} \sqrt{4t^{2} + (3t^{2} - 3)^{2}}\,dt$**

> [!question] Example 3
> For the same particle, find the slope of the path at $t = 2$. Is it moving left or right then?

> [!answer]- Check
> $\frac{y'}{x'} = \frac{9}{4}$. **Right**, because $x'(2) = 4 > 0$.

> [!mistake] What's wrong?
> "Total distance $= \sqrt{(x(2) - x(0))^{2} + (y(2) - y(0))^{2}}$"

> [!answer]- Check
> That's the straight-line distance between the ends. The *path* curves, so you need the integral of the speed.

## More practice

> [!question] 1.
> $\vec{r}(t) = \langle t^2, 4t \rangle$. Find the speed at $t = 1.5$.

> [!answer]- Check
> $\vec{v} = \langle 3, 4 \rangle$, so $\sqrt{9 + 16} =$ **5**

> [!question] 2.
> $\vec{v}(t) = \langle 2t, 3 \rangle$ and the particle's at $(1, 0)$ at $t = 0$. Where is it at $t = 2$?

> [!answer]- Check
> $x = 1 + 4 = 5$, $y = 6$: **(5, 6)**

> [!question] 3.
> The **distance** traveled from $a$ to $b$ is
> a) $\int_a^b (x' + y')\,dt$
> b) $\int_a^b \sqrt{(x')^2 + (y')^2}\,dt$
> c) $\int_a^b \sqrt{x^2 + y^2}\,dt$
> d) $\sqrt{(x(b) - x(a))^2 + (y(b) - y(a))^2}$

> [!answer]- Check
> **b) $\int_a^b \sqrt{(x')^2 + (y')^2}\,dt$.** Add up speed. The straight line between the ends is the size of the *displacement*.
=== Unit 9 Parametric, Polar, Vectors (BC)/Notes 3, Polar Curves
> [!question] Warm up
> A friend says "walk 4 steps, 30° left of straight ahead". How is that different from $(x,\, y)$?

> [!answer]- Check
> It's a **distance and an angle**. That's polar: $(r,\, \theta)$.

![[polar.svg|r changes as the angle goes around]]

> [!question] Fill in the gaps
> $x =$ ______ , $y =$ ______ , and $x^{2} + y^{2} =$ ______ .

> [!answer]- Check
> **$r \cos\theta$**; **$r \sin\theta$**; **$r^{2}$**

> [!question] Example 1
> (a) Change $(r,\, \theta) = \left(4,\, \frac{\pi}{6}\right)$ to $(x,\, y)$. (b) Which curve is $r = 6 \cos\theta$?

> [!hint]- For (b)
> Multiply both sides by $r$.

> [!answer]- Check
> (a) **$\left(2\sqrt{3},\, 2\right)$**.
> (b) $r^{2} = 6r \cos\theta\to x^{2} + y^{2} = 6x \to(x - 3)^{2} + y^{2} = 9$: a **circle** of radius 3 centered at $(3,\, 0)$.

## Slope

$x = r \cos\theta$ and $y = r \sin\theta$ both depend on $\theta$. So it's a parametric curve, with $\theta$ playing the part of $t$.

"Slope" means up over across, so you need $x$ and $y$. You always have them: $x = r \cos\theta$ and $y = r \sin\theta$. Now it's a parametric curve with $\theta$ as the clock.

> [!key] Slope of a polar curve
> $\frac{dy}{dx} =$ **$\frac{\dfrac{dy}{d\theta}}{\dfrac{dx}{d\theta}}$**, using the product rule on $r \sin\theta$ and $r \cos\theta$

**Example 2 (worked).** $r = 1 + \cos\theta$ at $\theta= \frac{\pi}{2}$

- $r = 1$ and $\frac{dr}{d\theta} = -\sin\theta= -1$
- $\frac{dy}{d\theta} = r' \sin\theta+ r \cos\theta= -1 + 0 = -1$
- $\frac{dx}{d\theta} = r' \cos\theta- r \sin\theta= 0 - 1 = -1$
- $\frac{dy}{dx} =$ **$1$**

> [!question] Example 3. What does $\frac{dr}{d\theta}$ tell you?
> For $r = 1 + \cos\theta$, $\frac{dr}{d\theta}$ is negative at $\theta= \frac{\pi}{3}$. Is the curve getting closer to the origin or farther away?

> [!answer]- Check
> $r = 1.5$ is positive and getting smaller, so it's **closer to the origin**.

## Area

A thin slice is a pizza slice, not a rectangle. Its area is $\frac{1}{2}r^{2}$ times the angle.

Here you don't cut into strips but into thin **pizza slices**, because $\theta$ sweeps around like the hand of a clock. A whole pizza has area $\pi r^{2}$ for a full turn, $2\pi$. A slice with angle dθ is the part $\frac{d\theta}{2\pi}$ of it: $\pi r^{2} \times\frac{d\theta}{2\pi} = \frac{1}{2}r^{2}\,d\theta$. That's where the $\frac{1}{2}$ and the square come from.

> [!key] Polar area
> **$A = \frac{1}{2} \int_{\alpha}^{\beta} r^{2}\,d\theta$**

> [!question] Fill in the gap
> Between two curves: $\frac{1}{2} \int$ [______ ² − ______ ²] dθ

> [!answer]- Check
> **outer**; **inner**. As with washers, subtract the *squares*.

**Example 4 (worked).** One petal of $r = 2 \sin3\theta$

- A petal starts and ends where $r = 0$: $\theta= 0$ and $\theta= \frac{\pi}{3}$
- $\frac{1}{2} \int_{0}^{\pi/3} 4 \sin^{2}(3\theta)\,d\theta$
- $\sin^{2} u = \frac{1 - \cos2u}{2}$, so it's $\int_{0}^{\pi/3} (1 - \cos6\theta)\,d\theta=$ **$\frac{\pi}{3}$**

> [!question] Example 5
> The area inside $r = 1 + \cos\theta$

> [!hint]- Expand it
> $(1 + \cos\theta)^{2} = 1 + 2 \cos\theta+ \cos^{2} \theta$, and $\cos^{2} \theta= \frac{1 + \cos2\theta}{2}$.

> [!answer]- Check
> $\frac{1}{2} \int_{0}^{2\pi} \left(\frac{3}{2} + 2 \cos\theta+ \frac{1}{2} \cos2\theta\right)\,d\theta= \frac{1}{2} \cdot3\pi=$ **$\frac{3\pi}{2}$**

> [!question] Example 6. Set up only
> The area inside $r = 3 \sin\theta$ and outside $r = 1 + \sin\theta$

> [!answer]- Check
> They cross where $3 \sin\theta= 1 + \sin\theta$, so $\sin\theta= \frac{1}{2}$: $\theta= \frac{\pi}{6}$ and $\frac{5\pi}{6}$.
> **$\frac{1}{2} \int_{\pi/6}^{5\pi/6} [(3 \sin\theta)^{2} - (1 + \sin\theta)^{2}]\,d\theta$**

## More practice

> [!question] 1.
> Find the area inside $r = 2 + \cos\theta$.

> [!answer]- Check
> $\frac{1}{2}\int_0^{2\pi} (4 + 4\cos\theta + \cos^2\theta)\,d\theta = \frac{1}{2}(8\pi + 0 + \pi) =$ **$\frac{9\pi}{2}$**

> [!question] 2.
> The area of one petal of $r = 3\sin2\theta$ is
> a) $\frac{1}{2}\int_0^{\pi/2} 9\sin^2 2\theta\,d\theta$
> b) $\frac{1}{2}\int_0^{\pi/4} 9\sin^2 2\theta\,d\theta$
> c) $\frac{1}{2}\int_0^{2\pi} 9\sin^2 2\theta\,d\theta$
> d) $\int_0^{\pi/2} 3\sin2\theta\,d\theta$

> [!answer]- Check
> **a) $\frac{1}{2}\int_0^{\pi/2} 9\sin^2 2\theta\,d\theta$.** $r$ is 0 at 0 and again at $\frac{\pi}{2}$, which is one petal. The area's $\frac{9\pi}{8}$.

> [!question] 3.
> $r = \theta$. Find $\frac{dy}{dx}$ at $\theta = \frac{\pi}{2}$.

> [!answer]- Check
> $x = \theta\cos\theta$, $y = \theta\sin\theta$. $\frac{dy}{d\theta} = \sin\theta + \theta\cos\theta = 1$ and $\frac{dx}{d\theta} = \cos\theta - \theta\sin\theta = -\frac{\pi}{2}$. **$-\frac{2}{\pi}$**
=== Unit 9 Parametric, Polar, Vectors (BC)/Practice
> [!question] 1.
> $x = e^{2t}$, $y = t \cdot e^{t}$. Find $\frac{dy}{dx}$ at $t = 0$.

> [!answer]- Check
> $\frac{e^{t} + t \cdot e^{t}}{2e^{2t}} =$ **$\frac{1}{2}$**

> [!question] 2.
> $x = t^{3}$, $y = t^{2}$. Find $\frac{d^{2}y}{dx^{2}}$ in terms of $t$.

> [!answer]- Check
> $\frac{dy}{dx} = \frac{2}{3t}$. $\frac{d}{dt}$ gives $-\frac{2}{3t^{2}}$. Divide by $3t^{2}$: **$-\frac{2}{9t^{4}}$**

> [!question] 3.
> Find the length of $x = t^{2}$, $y = \frac{2}{3}t^{3}$ from $t = 0$ to $\sqrt{3}$.

> [!answer]- Check
> $\sqrt{4t^{2} + 4t^{4}} = 2t\sqrt{1 + t^{2}}$. $\left[\frac{2}{3}(1 + t^{2})^{3/2}\right] = \frac{2}{3}(8 - 1) =$ **$\frac{14}{3}$**

> [!question] 4.
> $v(t) = \langle\cos t,\, 2 \sin t\rangle$, and the particle is at $(0,\, 0)$ when $t = 0$. Where is it at $t = \pi$?

> [!answer]- Check
> $x = \sin\pi= 0$, $y = -2 \cos\pi+ 2 = 4$: **$(0,\, 4)$**

> [!question] 5.
> For the particle in 4, find the speed at $t = \frac{\pi}{2}$ and the acceleration at $t = 0$.

> [!answer]- Check
> Velocity ⟨0, 2⟩: speed **$2$**. Acceleration $\langle-\sin t,\, 2 \cos t\rangle=$ **⟨0, 2⟩**

> [!question] 6.
> Write $r = \frac{4}{\sin\theta}$ with $x$ and $y$.

> [!answer]- Check
> $r \sin\theta= 4$: **$y = 4$**, a horizontal line

> [!question] 7.
> The area inside $r = 4 \cos\theta$. Check it with geometry.

> [!answer]- Check
> $\frac{1}{2} \int_{-\pi/2}^{\pi/2} 16 \cos^{2} \theta\,d\theta=$ **$4\pi$**. It's a circle of radius 2 ✓. *(From 0 to $2\pi$ you'd trace it twice and get $8\pi$.)*

> [!question] 8.
> The area of one petal of $r = \cos2\theta$

> [!answer]- Check
> $\frac{1}{2} \int_{-\pi/4}^{\pi/4} \cos^{2}(2\theta)\,d\theta=$ **$\frac{\pi}{8}$**

> [!question] 9. True or false? Why?
> If $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} = 0$ at the same moment, the path has a vertical tangent there.

> [!answer]- Check
> **False.** $\frac{0}{0}$ doesn't tell you. The particle is stopped for an instant, and you'd need a limit to find the slope.
=== Unit 9 Parametric, Polar, Vectors (BC)/Quiz, 16 Points
**25 minutes. No calculator. Notes closed.**

> [!question] 1. (8 points)
> A particle has $x(t) = t^{2} - 4t$ and $y(t) = t^{3} - 3t$ for $t \ge0$.
> (a) Find its velocity and speed at $t = 3$.
> (b) When is its path vertical?
> (c) Write the tangent line at $t = 3$.
> (d) Set up the distance it travels from $t = 0$ to $t = 3$.

> [!answer]- Solutions
> (a) 1 point: **⟨2, 24⟩**. 1 point: **$\sqrt{4 + 576} = \sqrt{580}$**
> (b) 1 point: $x' = 2t - 4 = 0$, so **$t = 2$**. 1 point: checking that $y'(2) = 9 \ne0$.
> (c) 1 point: the point $(-3,\, 18)$. 1 point: slope $\frac{24}{2} = 12$, so **$y - 18 = 12(x + 3)$**
> (d) 2 points: **$\int_{0}^{3} \sqrt{(2t - 4)^{2} + (3t^{2} - 3)^{2}}\,dt$**. Lose one for wrong or missing limits.

> [!question] 2. (8 points) $r = 2 + 2 \sin\theta$
> (a) Find the area it encloses.
> (b) Find $\frac{dy}{dx}$ at $\theta= 0$.
> (c) Set up the area inside this curve and outside $r = 2$.

> [!answer]- Solutions
> (a) 1 point: $\frac{1}{2} \int_{0}^{2\pi} (2 + 2 \sin\theta)^{2}\,d\theta$. 1 point: expanding to $4 + 8 \sin\theta+ 4 \sin^{2} \theta$. 1 point: **$6\pi$**
> (b) 1 point: $\frac{dy}{d\theta} = r' \sin\theta+ r \cos\theta= 2$. 1 point: $\frac{dx}{d\theta} = r' \cos\theta- r \sin\theta= 2$. 1 point: **$1$**
> (c) 1 point: crossing where $\sin\theta= 0$, so 0 and $\pi$. 1 point: **$\frac{1}{2} \int_{0}^{\pi} [(2 + 2 \sin\theta)^{2} - 4]\,d\theta$**

**14 to 16:** you've finished the course. Go to the exam review. **11 to 13:** redo what you missed tomorrow. **Under 11:** go over the formulas in the three green boxes on each page, then try again.
=== Unit 9 Parametric, Polar, Vectors (BC)/Unit Test, 10 Questions
**10 multiple choice and a free response, 37 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $x = t^2$ and $y = t^3$. $\frac{dy}{dx}$ at $t = 2$ is
   a) $12$
   b) $\frac{1}{3}$
   c) $3$
   d) $4$

> [!answer]- Check
> **c) $3$.** $\frac{3t^2}{2t}$.

2. For the same curve, $\frac{d^2y}{dx^2} =$
   a) $\frac{3}{4t}$
   b) $\frac{6t}{2}$
   c) $\frac{3}{2}$
   d) $\frac{3t}{2}$

> [!answer]- Check
> **a) $\frac{3}{4t}$.** $\frac{d}{dt}\left(\frac{3t}{2}\right)$ divided by $2t$.

3. A particle has $\vec{v} = \langle3, 4t\rangle$. Its speed at $t = 1$ is
   a) $4$
   b) $5$
   c) $7$
   d) $25$

> [!answer]- Check
> **b) $5$.** $\sqrt{9 + 16}$.

4. A curve $x = f(t)$, $y = g(t)$ has a *vertical* tangent where
   a) $\frac{dy}{dt} = 0$ and $\frac{dx}{dt} \ne 0$
   b) both are 0
   c) $t = 0$
   d) $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$

> [!answer]- Check
> **d) $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$.** It's moving only up or down.

5. The length of a parametric curve is
   a) $\int\sqrt{x^2 + y^2}\,dt$
   b) $\int(x' + y')\,dt$
   c) $\int\sqrt{(x')^2 + (y')^2}\,dt$
   d) $\int\sqrt{1 + (y')^2}\,dt$

> [!answer]- Check
> **c) $\int\sqrt{(x')^2 + (y')^2}\,dt$.** It's the speed, added up.

6. The area inside $r = 4$ (polar) from $\theta = 0$ to $\theta = \pi$ is
   a) $2\pi$
   b) $4\pi$
   c) $8\pi$
   d) $16\pi$

> [!answer]- Check
> **c) $8\pi$.** $\frac{1}{2}\int_0^\pi16\,d\theta$: half a circle.

7. $r = 2\cos\theta$ is
   a) a rose with 2 petals
   b) a circle through the origin
   c) a circle around the origin
   d) a line

> [!answer]- Check
> **b) a circle through the origin.** $x^2 + y^2 = 2x$.

8. The polar point $\left(2, \frac{\pi}{3}\right)$ has $x$ and $y$ of
   a) $1$ and $2$
   b) $2$ and $\frac{\pi}{3}$
   c) $\sqrt{3}$ and $1$
   d) $1$ and $\sqrt{3}$

> [!answer]- Check
> **d) $1$ and $\sqrt{3}$.** $2\cos\frac{\pi}{3}$ and $2\sin\frac{\pi}{3}$.

9. The area between $r = 3$ (outer) and $r = 1 + \cos\theta$ (inner), all the way around, is
   a) $\int_0^{2\pi}(2 - \cos\theta)\,d\theta$
   b) $\pi\int_0^{2\pi}(9 - \cos^2\theta)\,d\theta$
   c) $\frac{1}{2}\int_0^{2\pi}(2 - \cos\theta)^2d\theta$
   d) $\frac{1}{2}\int_0^{2\pi}\left[9 - (1 + \cos\theta)^2\right]d\theta$

> [!answer]- Check
> **d) $\frac{1}{2}\int_0^{2\pi}\left[9 - (1 + \cos\theta)^2\right]d\theta$.** Square each one, and then subtract.

10. A particle starts at $(1, 2)$ with $x'(t) = 2t$. Its $x$ at $t = 3$ is
   a) $6$
   b) $7$
   c) $9$
   d) $10$

> [!answer]- Check
> **d) $10$.** $1 + \int_0^32t\,dt$. Don't forget the start.

## Free response, 9 points

A particle moves with $x'(t) = 2t - 4$ and $y'(t) = 3t^2$, and is at $(5, 1)$ when $t = 0$. (a) Find its speed and acceleration vector at $t = 1$. (b) Find its position at $t = 2$. (c) When is the tangent to its path vertical? (d) Write, but don't evaluate, the distance it travels from $t = 0$ to $t = 3$. (e) Find the slope of the path at $t = 3$.

## Solution

> [!answer]- Free response, scored
> **(a)** $\sqrt{(-2)^2 + 3^2} =$ **$\sqrt{13}$** **[1]**; $\langle2, 6t\rangle =$ **$\langle2, 6\rangle$** **[1]**
> **(b)** $x = 5 + [t^2 - 4t]_0^2$ **[1]** $=$ **1** **[1]**, $y = 1 + 8 =$ **9** **[1]**
> **(c)** $x' = 0$ at **$t = 2$**, where $y' = 12 \ne 0$ **[1]**
> **(d)** $\int_0^3\sqrt{(2t - 4)^2 + 9t^4}\,dt$ **[1]** **[1]**
> **(e)** $\frac{27}{2}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== References/Best Places to Study
Nobody learns from ten sources at once. Pick **one to explain** and **one to practice**, and use the rest when you're stuck.

| Source | Best for | Use it when |
|---|---|---|
| [3Blue1Brown, Essence of Calculus](https://www.youtube.com/results?search_query=3Blue1Brown+essence+of+calculus) | *Seeing* why it's true, in moving pictures | before you start a unit |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+calculus) | Dozens of worked examples of one kind | you get the idea but not the problems |
| [Khan Academy, AP Calculus](https://www.youtube.com/results?search_query=Khan+Academy+AP+Calculus+AB) | Every topic in small steps, with exercises on its site | you missed a lesson |
| [Professor Leonard](https://www.youtube.com/results?search_query=Professor+Leonard+calculus+1) | Full, patient lectures ([series and integration](https://www.youtube.com/results?search_query=Professor+Leonard+calculus+2) for BC) | nothing else has worked |
| [Krista King](https://www.youtube.com/results?search_query=Krista+King+calculus) | Short answers to one question | you're stuck on one step |
| [Flipped Math](https://calculus.flippedmath.com) | Notes to fill in, a video and practice for each AP topic | you want a second class |
| [Paul's Online Math Notes](https://tutorial.math.lamar.edu) | Clear written notes with full solutions | you'd rather read than watch |
| [AP Daily](https://www.youtube.com/results?search_query=AP+Daily+Calculus+AB+review+session) | Free-response practice with AP teachers | April and May |
| [Desmos](https://www.desmos.com/calculator) | Graphing anything | always |
| [OpenStax Calculus](https://openstax.org/details/books/calculus-volume-1) | A free textbook | you need more exercises |

**The best source of all** is free: [real AB questions](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions) with the graders' own scoring sheets. BC has [its own page](https://apcentral.collegeboard.org/courses/ap-calculus-bc/exam).

> [!why] Why does watching feel like learning, when it isn't?
> When someone else does the work, every step looks obvious. The test is a blank page. So **pause before each step and do it yourself**. Ten minutes like that beats an hour of nodding.

## A week that works

Monday to Thursday: one topic a day, one video if you need it, ten problems. Friday: one free response, timed. Weekend: score it with the real sheet, and redo only what you missed.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [College Board: the course](https://apcentral.collegeboard.org/courses/ap-calculus-ab) | The list of units and topics, in their order |
| [College Board: the exam](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam) | Times, number of questions, weights, and the kinds of free response |
| [Chief Reader Report, 2025](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-calculus-ab-bc.pdf) | What real students lost points on. "What Loses Points" and the tips on writing answers lean on it. |

## Who wrote the rest

An AI assistant wrote these notes for the game. The sources above set the facts about the exam. The explanations, the examples and the practice problems came from the AI's own general knowledge, in its own words. None of it is copied from a textbook.

> [!key] So check it
> An AI can sound sure and still be wrong. If a note disagrees with your teacher or textbook, **trust them**, and fix the note: press Edit, and the change is yours to keep.

## Using these in your own work

Cite the *original* source, not this game. Open the link, read the part you need, and name that page.
