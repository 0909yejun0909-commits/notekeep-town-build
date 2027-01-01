=== The Exam/How the Exam Works
Checked against the College Board's page for the **May 2027** exam (Wednesday, May 5). The number of multiple-choice questions and the times are new.

| Section | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 42 | **85 min** | 50% |
| Free response | 4 | **95 min** | 50% |

Calculators are allowed throughout, and there's an equation sheet. You handwrite the free response.

## The four free-response questions, always these

| | Type | What you do |
|---|---|---|
| 1 | **Mathematical routines** | Derive with symbols, calculate, explain |
| 2 | **Translation between representations** | Draw a diagram or bar chart, derive, sketch a graph, and check they agree |
| 3 | **Experimental design** | Plan an experiment, then graph and analyze data |
| 4 | **Qualitative/quantitative translation** | Predict in words, derive, then connect the two |

## Deriving

1. **Start with a law from the equation sheet**, written plainly: "$\sum F = ma$". This earns a point by itself.
2. Put in *this* problem's letters
3. Algebra, one step on each line
4. Box the answer **using only the letters they allowed**

## Explaining without equations

Claim, evidence, reason. Use words like *because* and *therefore*, and compare both cases.

> "Block $B$ goes farther **because** both have the same kinetic energy at the bottom, but friction on $B$ is smaller **since** its normal force is smaller, **so** it takes more distance to do the same work."
=== The Exam/How to Answer the Free Response
There are always the same four kinds of question. If you know what each one *wants*, half the work is done.

## 1. Mathematical routines: derive

Start with a law from the sheet, put in this problem's letters, and stop when only the allowed letters are left.

> A block slides from rest down a smooth ramp of height $h$, then across a rough floor ($\mu$). Derive how far it slides on the floor, in terms of $h$ and $\mu$.

> [!answer]- The answer, with its points
> $E_1 + W = E_2$ **[1: starts from a law]**
> $mgh - \mu mg d = 0$ **[1: right terms]**
> $d = \frac{h}{\mu}$ **[1: allowed letters only]**

> [!why] Why write the law first, if it's obvious?
> Because it's a point by itself. And if your algebra goes wrong after that, the grader can see that your *physics* was right.

## 2. Translation: pictures, equations and graphs that agree

You draw a diagram or bars, derive something, sketch a graph, and then say how two of them fit together.

- Forces: arrows that **start on the dot**, touch nothing else, and are longer when the force is bigger
- "Is your graph consistent with your equation?" Answer with the *shape*: "my equation says that $v^2$ grows with $h$, so the graph of $v$ against $h$ rises but flattens, as I drew it."

## 3. Experimental design

What to measure, **with what tool**; what to change; what to keep the same; several values and several tries. Then a graph, a best-fit line, and its slope. See [[The Lab Question]].

## 4. Qualitative and quantitative

First words, then algebra, then the link between them.

> Two carts, $m$ and $2m$, are pushed from rest by equal forces for equal **times**. (a) Without equations, which has more kinetic energy? (b) Derive $K$ in terms of $F$, $t$ and the mass. (c) How does (b) support (a)?

> [!answer]- The answer, with its points
> **(a)** The **light one**. Both get the same momentum, but the light one moves faster, so it travels **farther** while being pushed, and more work is done on it **[2]**
> **(b)** $p = Ft$, and $K = \frac{p^2}{2m} = \frac{F^2t^2}{2m}$ **[2]**
> **(c)** The mass is in the **bottom** of the fraction, so a smaller mass gives a larger $K$, as I said **[1]**

> [!mistake] The same question, 1 point
> "(a) They're the same because the forces are equal. (b) $K = \frac{1}{2}mv^2$. (c) It supports it."

> [!answer]- Where did the points go?
> (a) Equal force and time give equal *momentum*, not energy. (b) Never uses $F$ and $t$. (c) Must point at a *part of the equation* and say what it means.

## Words that earn points

"**Because** the net force is zero...", "**since** the system has no outside force...", "**therefore** the final speed is less". And name the system: *the two carts*, *the block and the Earth*.

**Time:** about 24 minutes each. Read all four first, and do your best kind first. If (a) beats you, make up an answer, write "using $v = 5$ m/s", and go on. You can still earn the rest.
=== The Exam/Formula Sheet
Everything here is printed on the sheet you get in the exam, checked against the [official one](https://apcentral.collegeboard.org/media/pdf/ap-physics-1-equations-sheet.pdf). The right column is ours: what each line *means*, and when to reach for it.

> [!why] Why study a sheet you're given?
> Because it has no labels saying which formula solves your problem. If you already know the sheet, you glance at it for a detail. If you don't, you lose ten minutes hunting. **Print it, and do every practice problem with it beside you.**

## Motion and forces

| Formula | What it says |
|---|---|
| $v_x = v_{x0} + a_xt$ | Speed after a time. Only for constant $a$. |
| $x = x_0 + v_{x0}t + \frac{1}{2}a_xt^2$ | Place after a time. Only for constant $a$. |
| $v_x^2 = v_{x0}^2 + 2a_x(x - x_0)$ | When nobody mentions time |
| $\vec{x}_{cm} = \frac{\sum m_i\vec{x}_i}{\sum m_i}$ | The balance point |
| $\vec{a}_{sys} = \frac{\sum\vec{F}}{m_{sys}}$ | Newton's second law. Start most force problems here. |

## Motion and forces, continued

| Formula | What it says |
|---|---|
| $|\vec{F}_g| = G\frac{m_1m_2}{r^2}$ | Gravity between two bodies, center to center |
| $|\vec{F}_f| \le |\mu\vec{F}_N|$ | Friction. **Equal** only when sliding, or just about to. |
| $\vec{F}_s = -k\Delta\vec{x}$ | A spring pulls back toward rest |
| $a_c = \frac{v^2}{r}$ | Toward the center, for anything on a circle |

## Energy and momentum

| Formula | What it says |
|---|---|
| $K = \frac{1}{2}mv^2$ | Energy of motion |
| $W = F_{\parallel}d = Fd\cos\theta$ | Only the part of the force *along* the motion counts |
| $\Delta K = \sum W_i$ | Work changes the kinetic energy. For speeds when there's no time. |
| $U_s = \frac{1}{2}k(\Delta x)^2$, $\Delta U_g = mg\Delta y$ | Spring, and gravity near the ground |
| $U_G = -\frac{Gm_1m_2}{r}$ | Gravity in space. Zero far away, negative closer in. |
| $P_{avg} = \frac{\Delta E}{\Delta t}$, $P_{inst} = Fv\cos\theta$ | Power over a while, and at one moment |
| $\vec{p} = m\vec{v}$, $\vec{J} = \vec{F}_{avg}\Delta t = \Delta\vec{p}$ | Impulse changes momentum. For hits and pushes over time. |
| $\vec{v}_{cm} = \frac{\sum\vec{p}_i}{\sum m_i}$ | It can't change without an outside force |

## Turning

| Formula | What it says |
|---|---|
| $\omega = \omega_0 + \alpha t$ | The same three again, for turning |
| $\theta = \theta_0 + \omega_0t + \frac{1}{2}\alpha t^2$ | Angle after a time |
| $\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$ | When nobody mentions time |
| $v = r\omega$, $a_T = r\alpha$, $\Delta x_{cm} = r\Delta\theta$ | From turning to moving. The last one only when it rolls *without slipping*. |
| $\tau = r_{\perp}F = rF\sin\theta$ | Torque: how far out, and how square on |

## Turning, continued

| Formula | What it says |
|---|---|
| $I = \sum m_ir_i^2$, $I' = I_{cm} + Md^2$ | Points added up, and the parallel axis |
| $\alpha_{sys} = \frac{\sum\tau}{I_{sys}}$ | The second law, for turning |
| $K = \frac{1}{2}I\omega^2$, $W = \tau\Delta\theta$ | Spinning energy, and the work of a torque |
| $L = I\omega$, $L = rmv\sin\theta$ | Angular momentum: spinning, and passing by a point |
| $\Delta L = \tau\Delta t$ | No outside torque: $L$ stays |

## Swinging and fluids

| Formula | What it says |
|---|---|
| $T = \frac{1}{f}$ | Period and frequency |
| $T_s = 2\pi\sqrt{\frac{m}{k}}$, $T_p = 2\pi\sqrt{\frac{\ell}{g}}$ | No amplitude in either, and no mass in the second |
| $x = A\cos(2\pi ft)$ or $A\sin(2\pi ft)$ | Cosine if it starts at the end, sine if it starts in the middle |
| $\rho = \frac{m}{V}$, $P = \frac{F_{\perp}}{A}$ | Density and pressure |
| $P = P_0 + \rho gh$, $P_{gauge} = \rho gh$ | With the air on top, and without |
| $F_b = \rho Vg$ | $\rho$ of the **fluid**, $V$ of the part **under** it |
| $A_1v_1 = A_2v_2$ | What flows in flows out |
| $P_1 + \rho gy_1 + \frac{1}{2}\rho v_1^2 = P_2 + \rho gy_2 + \frac{1}{2}\rho v_2^2$ | Bernoulli: energy for each cubic meter |

## Angles you can use without a calculator

| | $30^\circ$ | $37^\circ$ | $45^\circ$ | $53^\circ$ | $60^\circ$ |
|---|---|---|---|---|---|
| $\sin$ | $\frac{1}{2}$ | $\frac{3}{5}$ | $\frac{\sqrt{2}}{2}$ | $\frac{4}{5}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos$ | $\frac{\sqrt{3}}{2}$ | $\frac{4}{5}$ | $\frac{\sqrt{2}}{2}$ | $\frac{3}{5}$ | $\frac{1}{2}$ |
| $\tan$ | $\frac{\sqrt{3}}{3}$ | $\frac{3}{4}$ | 1 | $\frac{4}{3}$ | $\sqrt{3}$ |

## Not on the sheet, so learn it

- $F_c = \frac{mv^2}{r}$ is $\vec{a}_{sys}$ and $a_c$ put together
- On a ramp: $mg\sin\theta$ along it, $mg\cos\theta$ into it
- Area under $v$ against $t$, $F$ against $t$, $F$ against $x$: displacement, impulse, work
- Which laws hold: momentum in *every* collision, kinetic energy only in elastic ones
- Orbit: $v = \sqrt{\frac{GM}{r}}$. Hole in a tank: $v = \sqrt{2gh}$.
- Inertia of a disk, ball or rod is **given** in the question when you need it
- The sheet uses $g = 9.8$ m/s², and you may use 10
=== The Exam/The Lab Question
## Design an experiment

Write it so a stranger could do it:

1. **What to measure and with what:** "Measure the length $L$ with a meterstick"
2. **What to change**, with at least five values
3. **What stays the same**
4. **Repeat** each and average
5. For short times: time **10 swings** and divide by 10

## Make it a straight line

The most tested skill. Rearrange until it looks like **$y =$ (slope)$x + b$**.

> **Find $g$ from a pendulum:** $T = 2\pi\sqrt{\frac{L}{g}} \to T^{2} = \left(\frac{4\pi^{2}}{g}\right) \cdot L$
> Plot **$T^{2}$ (vertical) against $L$ (horizontal)**. Slope $= \frac{4\pi^{2}}{g}$, so **$g = 4\pi^{2}$/slope**

| Relation | Plot | Slope |
|---|---|---|
| $x = \frac{1}{2}at^{2}$ | $x$ against $t^{2}$ | $\frac{1}{2}a$ |
| $v^{2} = 2a\Delta x$ | $v^{2}$ against Δx | $2a$ |
| $F = kx$ | $F$ against $x$ | $k$ |
| $P = P_{0} + \rho gh$ | $P$ against $h$ | ρg |
| $T^{2} = \left(\frac{4\pi^{2}}{k}\right) \cdot m$ | $T^{2}$ against m | $\frac{4\pi^{2}}{k}$ |

## Drawing the graph

- [ ] Axes labeled with quantity **and unit**
- [ ] Even scale, using more than half the grid
- [ ] Points plotted carefully
- [ ] **One straight line**, as many points above as below. **Never connect the dots.**

## Slope

Use **two points on your line**, far apart, not data points. Show the subtraction. Then use the slope to get what they asked for.

## Common errors to name

Friction, air resistance, reaction time, the string's stretch. Say **which way** it changes the answer.
=== The Exam/What Loses Points
## From the 2025 report

- Drew momentum changing during a collision. For the system it's **constant**.
- Used energy to find the speed after a **sticky** collision
- Put $K$ in the equation where the block's **at rest**
- Thought touching a spring means slowing down right away
- Said the buoyant force is the **only** force under water
- Called pressure a force
- Started with Bernoulli when the question said "**starting with Newton's second law**"
- Drew "connect the dots" instead of a best-fit line
- $(4D)^{2}$ written as $4D^{2}$ instead of $16D^{2}$

## Multiple choice

- Get used to **"times what?"** Put in 1, then 2.
- Check units and extreme cases: what if the angle were 0? If the mass were huge?
- Draw a quick diagram every time

## Six weeks

| Week | Do |
|---|---|
| 1 | Units 1 and 2, a free-body diagram a day |
| 2 | Units 3 and 4, energy bars and collisions |
| 3 | Units 5 and 6. Most people's weakest. |
| 4 | Units 7 and 8 |
| 5 | One free response of each type a day, graded |
| 6 | Two full practice exams |

[Past questions](https://apcentral.collegeboard.org/courses/ap-physics-1/exam/past-exam-questions). Those from 2025 on match today's format.
=== The Exam/Quick Cards
Say the answer before you look. These work at your study desk too.

- **Slope of a velocity-time graph:** acceleration
- **Area under a velocity-time graph:** displacement
- **Area under a force-time graph:** impulse, the change in momentum
- **Area under a force-position graph:** work
- **Acceleration at the top of a throw:** 9.8 m/s² downward
- **Force keeping a car on a flat curve:** static friction
- **Kept in every collision with no outside force:** momentum
- **Kept only in elastic collisions:** kinetic energy
- **When static friction equals μN:** only just before it slips
- **Component of weight along a ramp:** $mg \sin\theta$
- **Period of a spring depends on:** mass and $k$, not amplitude
- **Period of a pendulum depends on:** length and $g$, not mass
- **Buoyant force depends on:** fluid density and submerged volume
- **Rotational inertia grows when:** mass moves farther from the axis
- **Angular momentum is constant when:** no outside torque acts
- **Double the speed, kinetic energy is:** four times as much
- **Speed of an orbiting satellite farther out:** slower
- **Work done by the normal force on a sliding block:** zero
=== The Exam/Mixed Practice Test
Twelve questions, 24 minutes. Use $g = 10$ m/s². Open each **Check** when you've done them all.

1. A ball is thrown straight up. At the top
   a) $v = 10$ m/s down
   b) $v = 0$ and $a = 10$ m/s² down
   c) $v = 0$ and $a = 0$
   d) $v$ is up and a is down

> [!answer]- Check
> **b) $v = 0$ and $a = 10$ m/s² down.**

2. A car brakes from speed $v$ and stops in distance $d$. From $3v$, with the same brakes, it stops in
   a) $d\sqrt{3}$
   b) $3d$
   c) $9d$
   d) $6d$

> [!answer]- Check
> **c) $9d$.** $d$ depends on $v^{2}$.

3. A ball rolls off a table at 4 m/s from a height of 1.25 m. It lands how far from the table?
   a) 2 m
   b) 1 m
   c) 4 m
   d) 5 m

> [!answer]- Check
> **a) 2 m.** $1.25 = 5t^{2} \to0.5$ s. $4 \times0.5$.

4. A 50 N box doesn't move while you push it with 15 N on a level floor $(\mu_{s} = 0.4)$. Friction is
   a) 15 N
   b) 20 N
   c) 0
   d) 5 N

> [!answer]- Check
> **a) 15 N.** Static friction matches the push. 20 N is only its limit.

5. A 2 kg and a 3 kg block touch on a smooth floor. You push the 2 kg one with 10 N toward the other. The force between them is
   a) 6 N
   b) 5 N
   c) 10 N
   d) 4 N

> [!answer]- Check
> **a) 6 N.** $a = \frac{10}{5} = 2$ m/s². The 3 kg block needs $3 \times2$.

6. A satellite moves to an orbit with 4 times the radius. Its speed becomes
   a) 4 times
   b) 2 times
   c) $\frac{1}{4}$
   d) $\frac{1}{2}$

> [!answer]- Check
> **d) $\frac{1}{2}$.** $v = \sqrt{\frac{GM}{r}}$.

7. A 1 kg block slides from rest down a smooth 0.8 m high ramp and squashes a spring with $k = 400$ N/m. The greatest squash is
   a) 0.04 m
   b) 0.20 m
   c) 0.40 m
   d) 2.0 m

> [!answer]- Check
> **b) 0.20 m.** $mgh = 8$ J $= \frac{1}{2}(400)x^{2} \to x^{2} = 0.04$.

8. A 3 kg cart at 4 m/s sticks to a 1 kg cart at rest. How much kinetic energy is lost?
   a) 12 J
   b) 18 J
   c) 6 J
   d) 0

> [!answer]- Check
> **c) 6 J.** Before: 24 J. $v = 3$ m/s. After: $\frac{1}{2}(4)(9) = 18$ J.

9. A uniform 4 m board of weight 100 N rests on supports at its two ends. A 200 N child stands 1 m from the left end. The *left* support pushes with
   a) 100 N
   b) 200 N
   c) 250 N
   d) 150 N

> [!answer]- Check
> **b) 200 N.** Around the right end: $F(4) = 100(2) + 200(3) = 800$.

10. A hoop and a solid disk with the same mass and radius roll from rest down a ramp. At the bottom
    a) same speed, since the mass is the same
    b) the hoop is faster
    c) the hoop has more total energy
    d) the disk is faster

> [!answer]- Check
> **d) the disk is faster.** Less of its energy goes into spinning. Total energies are equal.

11. A block on a spring has period $T$. Double the mass *and* double the amplitude. The new period is
    a) $2\sqrt{2}$ T
    b) $T$
    c) $2T$
    d) $\sqrt{2}$ T

> [!answer]- Check
> **d) $\sqrt{2}$ T.** Amplitude doesn't matter.

12. A block floats with $\frac{3}{4}$ of its volume under water. Its density is
    a) 250 kg/m³
    b) 1000 kg/m³
    c) 750 kg/m³
    d) 1333 kg/m³

> [!answer]- Check
> **c) 750 kg/m³.** $\frac{3}{4}$ of water's 1000.
=== Unit 1 Motion/Notes 1, Describing Motion
**How to use these notes.** Fill in each gap on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours. We use $g = 10$ m/s² to keep the numbers simple.

> [!question] Warm up
> You walk 30 m east, then 10 m back west. How far did you walk? How far are you from where you started?

> [!answer]- Check
> You walked **40 m** (distance). You're **20 m east** of the start (displacement). Distance only adds up. Displacement has a direction.

> [!question] Fill in the gaps
> Velocity is how fast ______ changes. Acceleration is how fast ______ changes.
> An object can have zero velocity and still have ______ .

> [!answer]- Check
> **position**; **velocity**; **acceleration**. Think of a ball at the very top of its path.

## Three questions about any motion

**Where is it?** That's position. **How fast is that changing?** That's velocity: how many meters its position changes each second. **How fast is the *velocity* changing?** That's acceleration: how many meters per second it gains or loses each second.

They're really different things. At the top of a throw, a ball's velocity is 0, but gravity hasn't stopped pulling. A moment before, it was going up. A moment after, it goes down. So its velocity is *changing*, and its acceleration is still 10 m/s², downward.

> [!why] Can something slow down with a positive acceleration?
> **Yes.** The sign only shows the *direction*. If it's moving to the left $(-)$ and accelerating to the right $(+)$, it slows down. Same signs: speeding up. Opposite signs: slowing down.

## Reading graphs

![[motion-graphs.svg|The same trip, drawn three ways]]

| Graph | Its slope is | The area under it is |
|---|---|---|
| Position | velocity | |
| Velocity | acceleration | displacement |
| Acceleration | | change in velocity |

> [!why] Why is the area under a velocity graph the distance?
> At a steady 5 m/s for 4 s you go 20 m. On the graph that's a rectangle, 5 tall and 4 wide: its **area**. If the speed changes, cut the graph into thin slices, each nearly steady. Every slice is a thin rectangle, and together they make the whole area.

**Example 1 (worked).** A velocity graph is a straight line from 6 m/s at $t = 0$ to $-6$ m/s at $t = 4$ s.

- Acceleration $=$ slope $= \frac{-6 - 6}{4} =$ **$-3$ m/s²**
- It turns around when $v = 0$, at **$t = 2$ s**
- Area: a triangle of $+6$ and one of $-6$, so the displacement is **$0$**, though it moved **12 m** in all

> [!question] Example 2
> A position graph is a curve that gets steeper and steeper. What's the object doing? What would the velocity graph look like?

> [!answer]- Check
> **Speeding up.** The velocity graph goes up from left to right (a straight line, if the acceleration is steady).

> [!question] Example 3. Two objects
> On a position graph, lines A and $B$ cross at $t = 5$ s, and A is steeper. What's the same at that moment? What's different?

> [!answer]- Check
> They're at the **same place**. **A is faster**, because its slope is bigger.

> [!mistake] What's wrong?
> "Its acceleration is negative, so it's slowing down."

> [!answer]- Check
> Only if its velocity is *positive*. If both are negative, it's speeding up, backward. Compare the **signs**: same means faster, opposite means slower.

## More practice

> [!question] 1.
> You walk 60 m east in 40 s, then 20 m west in 10 s. Find your average speed and average velocity.

> [!answer]- Check
> Speed: $\frac{80}{50} =$ **1.6 m/s**. Velocity: $\frac{40}{50} =$ **0.80 m/s east**.

> [!question] 2.
> On a velocity–time graph, the area under the line is
> a) acceleration
> b) displacement
> c) distance from home
> d) speed

> [!answer]- Check
> **b) displacement.** Velocity times time is how far you've moved. The *slope* is the acceleration.

> [!question] 3.
> A car's velocity is −8 m/s and its acceleration is +2 m/s². Is it speeding up? When does it stop?

> [!answer]- Check
> Opposite signs: it's **slowing down**, and stops after **4 s**. After that it goes the other way, speeding up.
=== Unit 1 Motion/Notes 2, The Three Equations
> [!question] Warm up
> A car goes from 0 to 20 m/s in 5 s. What's its acceleration? Its average speed?

> [!answer]- Check
> **4 m/s²** and **10 m/s** (halfway between 0 and 20, because it's steady).

## Where the equations come from

They're nothing but the velocity graph. With a steady acceleration, that's a straight line from $v_{0}$ to $v$.

- Each second adds $a$ to the velocity. After $t$ seconds: **$v = v_0 + at$**.
- The distance is the area under the line: a rectangle $(v_{0}t)$ with a triangle on top ($\frac{1}{2}\times t\times at$). That's **$x = v_{0}t + \frac{1}{2}at^{2}$**.
- Get rid of $t$ between those two, and you have **$v^{2} = v_{0}^{2} + 2ax$**.

> [!why] Why does a falling ball go 5 m in the first second, but 15 m in the next?
> It's already moving at 10 m/s when the second one starts. Its *average* speed is 5 m/s in the first second, 15 in the next, then 25. After 1, 2, 3 seconds it has fallen 5, 20, 45 m. That's $t^{2}$ at work.

> [!key] Only when the acceleration is constant
> $v = v_{0}$ + at
> $x = x_{0} + v_{0}t + \frac{1}{2}at^{2}$
> $v^{2} = v_{0}^{2} + 2a(x - x_{0})$

> [!question] Fill in the gap
> The letters are $x$, $v_{0}$, $v$, a and $t$. You know three and want one. Pick the equation that ______ the fifth.

> [!answer]- Check
> **leaves out**

**Example 1 (worked).** A car at 20 m/s brakes at 5.0 m/s². How far until it stops?

- Know: $v_{0} = 20$, $v = 0$, $a = -5$. Want $x$. No $t$, so use the third.
- $0 = 400 + 2(-5)x \to x =$ **40 m**

> [!question] Example 2
> How far would it take from 40 m/s? Answer without a new calculation.

> [!answer]- Check
> The distance goes with $v_{0}^{2}$: twice the speed is **four times** the distance, **160 m**. The exam loves this kind of question.

> [!question] Example 3
> A ball is thrown up at 15 m/s. Find how long it goes up, how high it gets, and its speed when you catch it.

> [!hint]- Hidden numbers
> At the top, $v = 0$. The acceleration is $-10$ the whole time.

> [!answer]- Check
> $t = \frac{15}{10} =$ **1.5 s**. $h = \frac{15^{2}}{20} =$ **11.25 m**. It comes back at **15 m/s**, downward.

> [!question] Example 4
> Two stones are dropped from a bridge, one second apart. Does the gap between them stay the same, grow or shrink as they fall?

> [!answer]- Check
> **It grows.** The first is always 10 m/s faster than the second, so it keeps pulling away.

## More practice

> [!question] 1.
> A bike going 12 m/s brakes at 3.0 m/s². How far does it go before it stops?

> [!answer]- Check
> $0 = 12^2 - 2(3.0)d$, so $d =$ **24 m**

> [!question] 2.
> Twice the starting speed, with the same brakes, makes the stopping distance
> a) the same
> b) 4 times as long
> c) 8 times as long
> d) twice as long

> [!answer]- Check
> **b) 4 times as long.** It's $\frac{v^2}{2a}$. That's why a little speeding matters so much.

> [!question] 3.
> A stone falls from a bridge and hits the water after 2.5 s. How high is the bridge, and how fast does the stone hit?

> [!answer]- Check
> $\frac{1}{2}(10)(2.5)^2 =$ **31 m**, at $10(2.5) =$ **25 m/s**
=== Unit 1 Motion/Notes 3, Projectiles
> [!question] Warm up
> A bullet is fired level, and another is dropped from the same height at the same moment. Which lands first?

> [!answer]- Check
> **Together**, with no air. Moving sideways doesn't change the fall.

## Why the two directions ignore each other

Gravity pulls straight **down**. A downward force can change only how fast you move up or down. Nothing pushes the ball sideways, so its sideways speed has no reason to change.

So really you have two separate problems happening at the same time: a car driving at a steady speed (sideways), and a dropped ball (up and down). What connects them is the clock. The flight ends when the *falling* problem says so, and until then the sideways motion simply carries on.

![[projectile.svg|Same sideways speed the whole way, changing speed up and down]]

> [!question] Fill in the gaps
> Sideways: the acceleration is ______ , so $x =$ ______ . Up and down: the acceleration is ______ .
> The two motions share only the ______ .

> [!answer]- Check
> **$0$**; **$v_{x}t$**; **$g$, down**; **time**

> [!key] The method
> 1. Split $v_{0}$: $v_{0x} = v_{0} \cos\theta$ and $v_{0y} = v_{0} \sin\theta$
> 2. Make two lists, one for $x$ and one for $y$
> 3. Find the **time** from whichever side has enough
> 4. Use that time on the other side

**Example 1 (worked).** A marble rolls off a 0.80 m table at 3.0 m/s. Where does it land?

- $y$: $0.80 = \frac{1}{2}(10)t^{2}$, so $t = 0.40$ s
- $x$: $3.0(0.40) =$ **1.2 m** from the table

> [!question] Example 2
> A ball is kicked at 25 m/s with $\sin\theta= 0.6$ and $\cos\theta= 0.8$. Find its time in the air, and how far it goes.

> [!answer]- Check
> $v_{0y} = 15$, so $t = \frac{2(15)}{10} =$ **3.0 s**. $v_{0x} = 20$, so $x =$ **60 m**.

> [!question] Example 3. In words
> Two balls are kicked at the same speed, one at $30^{\circ}$ and one at $60^{\circ}$. Which goes higher? Which stays up longer? Which goes farther?

> [!answer]- Check
> The $60^{\circ}$ one goes **higher** and stays up **longer**, because it has more upward speed. They go **equally far**: $30^{\circ}$ and $60^{\circ}$ add up to $90^{\circ}$.

> [!mistake] What's wrong?
> "At the top of its path, the ball's velocity is zero."

> [!answer]- Check
> Only the *upward part* is zero. It's still moving **sideways** at $v_{0} \cos\theta$.

## More practice

> [!question] 1.
> A ball rolls off a 1.25 m table at 3.0 m/s. How far from the table does it land?

> [!answer]- Check
> Falling 1.25 m takes $\sqrt{\frac{2(1.25)}{10}} = 0.50$ s. $3.0(0.50) =$ **1.5 m**

> [!question] 2.
> At the top of its path, a thrown ball's acceleration is
> a) forward
> b) 10 m/s² down
> c) 0
> d) 10 m/s² up

> [!answer]- Check
> **b) 10 m/s² down.** Only its *vertical velocity* is 0 there. If the acceleration were 0, it'd never come down.

> [!question] 3.
> A ball is kicked at 20 m/s, 30° above level ground. Find its time in the air and its range.

> [!answer]- Check
> $v_y = 10$ m/s, so up for 1.0 s and down for 1.0 s: **2.0 s**. $17.3(2.0) =$ **35 m**
=== Unit 1 Motion/Examples, Step by Step
Every one of these goes the same way: **what do I know, what do I want, which equation has only those?** Cover the lines below each problem, and uncover them one at a time.

## Pick the equation by what's *missing*

| You don't know and don't need | Use |
|---|---|
| $a$ | $\Delta x = \frac{v_0 + v}{2}t$ |
| $\Delta x$ | $v = v_0 + at$ |
| $v$ | $\Delta x = v_0t + \frac{1}{2}at^2$ |
| $v_0$ | $\Delta x = vt - \frac{1}{2}at^2$ |
| $t$ | $v^2 = v_0^2 + 2a\Delta x$ |

## 1. A bus speeds up

> A bus goes from 8.0 to 20 m/s in 6.0 s. How far does it go meanwhile?

- **Know:** $v_0 = 8.0$, $v = 20$, $t = 6.0$. **Want:** $\Delta x$. Nobody mentions $a$, so take the first.
- $\Delta x = \frac{8.0 + 20}{2}(6.0) =$ **84 m**
- **Check:** at 8 m/s it'd go 48 m, at 20 m/s it'd go 120 m. 84 is in between.

## 2. Up, over and down

![[jl-throw.jpg|The same height means the same speed, only the other way]]

> You throw a ball up at 15 m/s from the edge of a roof 50 m high. It misses the roof on the way down. When does it reach the ground, and how fast?

- Take **up as positive**: $v_0 = +15$, $a = -10$, and $\Delta y = -50$, because it ends *below* where it began
- $-50 = 15t - 5t^2 \to t^2 - 3t - 10 = 0 \to (t - 5)(t + 2) = 0$, so **$t = 5.0$ s**
- $v = 15 - 10(5.0) = -35$: **35 m/s, downward**

> [!why] Why not do the way up and the way down separately?
> You can, but you don't need to. The acceleration is $-10$ the *whole* time, so one equation covers the whole flight. Displacement doesn't care that the ball went up first.

> [!mistake] The usual slip
> Writing $\Delta y = +50$ because "the roof is 50 m high". The *signs* are the physics here. Draw an arrow for up, and stick to it.

## 3. Read a velocity graph

![[jl-velocity-graph.jpg|Seven moments of one trip]]

> [!question] Try it with the labels covered
> At which numbers is the object (a) standing still for an instant (b) moving backward (c) moving backward *and* slowing down (d) without acceleration?

> [!answer]- Check
> (a) **4**, where the line crosses the axis. (b) **5, 6, 7**, below the axis. (c) **7**: heading back toward the axis. (d) **2**, where it's flat. A flat line on a *velocity* graph isn't "at rest".

## 4. Off a cliff, at an angle

> A stone is thrown from a cliff 32 m high at 20 m/s, with $\sin\theta = 0.60$ and $\cos\theta = 0.80$ above the horizontal. Where does it land?

- Split it: $v_{0y} = 12$, $v_{0x} = 16$ m/s
- **Up and down first**, for the time: $-32 = 12t - 5t^2 \to 5t^2 - 12t - 32 = 0 \to t = \frac{12 + 28}{10} = 4.0$ s
- **Sideways:** $16(4.0) =$ **64 m** from the cliff
- Speed at the end: $v_y = 12 - 40 = -28$, so $\sqrt{16^2 + 28^2} =$ **32 m/s**

![[jl-projectile.png|Sideways speed never changes. Up-and-down speed always does.]]

## 5. Two motions at once

![[jl-river.jpg|Ted paddles at 4.0 m/s in water that moves at 3.0 m/s]]

> Ted wants to land *exactly opposite* where he starts. Which way must he point, and how long does it take?

- The river carries him 3.0 m/s east, so part of his paddling must cancel that: $4.0 \sin\theta = 3.0 \to$ **$\theta = 49^\circ$ upstream**
- What's left goes across: $\sqrt{4.0^2 - 3.0^2} = 2.65$ m/s
- $t = \frac{80}{2.65} =$ **30 s**

> [!question] Your turn
> If he points straight across instead, how long does it take, and where does he land?

> [!answer]- Check
> All 4.0 m/s goes across: $\frac{80}{4.0} =$ **20 s**. Meanwhile the river takes him $3.0(20) =$ **60 m** downstream. Faster, but in the wrong place.
=== Unit 1 Motion/Practice
> [!question] 1.
> A bike goes from rest at 3.0 m/s² for 4.0 s. How far, and how fast?

> [!answer]- Check
> $x = \frac{1}{2}(3)(16) =$ **24 m**, $v =$ **12 m/s**

> [!question] 2.
> A stone falls for 2.0 s down a well. How deep is it?

> [!answer]- Check
> $\frac{1}{2}(10)(4) =$ **20 m**

> [!question] 3.
> A runner moving at 5 m/s passes a friend at rest, who starts right then at 2 m/s². When does the friend catch up?

> [!answer]- Check
> $5t = \frac{1}{2}(2)t^{2} \to$ **$t = 5$ s**

> [!question] 4.
> A ball is thrown sideways at 10 m/s from a 45 m roof. How far out does it land, and how fast is it going?

> [!answer]- Check
> $t = 3.0$ s, $x =$ **30 m**. $v_{y} = 30$, so the speed is $\sqrt{100 + 900} \approx$ **32 m/s**

> [!question] 5.
> On the Moon, $g$ is $\frac{1}{6}$ as big. You throw a ball up at the same speed. How much higher does it go?

> [!answer]- Check
> $h = \frac{v_{0}^{2}}{2g}$: **6 times**

> [!question] 6. Explain
> A car's velocity graph is below the axis and heading toward it. Describe the motion.

> [!answer]- Check
> It's moving **backward and slowing down**.

> [!question] 7.
> You walk at 1.5 m/s along a moving walkway that goes at 1.0 m/s. How long does 50 m take? And if you walk the wrong way?

> [!answer]- Check
> $\frac{50}{2.5} =$ **20 s**. The wrong way: $\frac{50}{0.5} =$ **100 s**.
=== Unit 1 Motion/Quiz, 11 Points
**20 minutes. Notes closed.** Only count points for what's on your paper.

> [!question] 1. (4 points)
> A train at 30 m/s slows evenly to 10 m/s over 200 m. Find its acceleration, and the time it takes.

> [!answer]- Solutions
> 1 point: $100 = 900 + 2a(200)$. 1 point: **$-2.0$ m/s²**. 1 point: a correct equation for $t$. 1 point: **10 s**

> [!question] 2. (4 points)
> A ball is thrown at an angle from the ground, with $v_{0x} = 12$ m/s and $v_{0y} = 20$ m/s. Find its greatest height, and how far it goes.

> [!answer]- Solutions
> 1 point: $v_{y} = 0$ at the top. 1 point: **20 m**. 1 point: 4.0 s in the air. 1 point: **48 m**

> [!question] 3. (3 points)
> Ball A is dropped. Ball $B$ is thrown down from the same height at the same moment. Compare their accelerations while falling, and their speeds at the ground. Explain.

> [!answer]- Solutions
> 1 point: **the same acceleration, $g$**. 1 point: **$B$ is faster at the ground**. 1 point: because both gain the same $v^{2}$ from the same drop, and $B$ started with more

**10 or 11:** go on. **7 to 9:** redo what you missed tomorrow. **Under 7:** do the examples again with the answers covered.
=== Unit 1 Motion/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A runner goes 60 m east in 10 s, then 20 m west in 10 s. What's the average *velocity*?
   a) 8 m/s east
   b) 2 m/s east
   c) 2 m/s west
   d) 4 m/s east

> [!answer]- Check
> **b) 2 m/s east.** Displacement is 40 m east in 20 s. The 80 m of distance would give the average speed.

2. A position graph is a straight line that slopes down. The object is
   a) moving backward and speeding up
   b) at rest
   c) moving backward at a steady speed
   d) slowing down

> [!answer]- Check
> **c) moving backward at a steady speed.** The slope is the velocity: negative, and the same everywhere.

3. A ball is thrown straight up. Which is true at the very top?
   a) Its acceleration points up
   b) Its velocity is zero and its acceleration is $g$ downward
   c) Its velocity and acceleration are both zero
   d) Its acceleration is zero

> [!answer]- Check
> **b) Its velocity is zero and its acceleration is $g$ downward.** Gravity never stops. If the acceleration were zero too, the ball would hang there.

4. A car goes from 10 to 30 m/s in 5.0 s, evenly. How far does it go?
   a) 50 m
   b) 75 m
   c) 100 m
   d) 150 m

> [!answer]- Check
> **c) 100 m.** Average speed 20 m/s for 5 s.

5. A car stops in 25 m from 20 m/s. From 40 m/s, with the same brakes, it stops in
   a) 35 m
   b) 50 m
   c) 75 m
   d) 100 m

> [!answer]- Check
> **d) 100 m.** The distance goes with $v^2$: twice the speed, four times the distance.

6. A stone is dropped and falls for 3.0 s. How far does it fall during the *third* second?
   a) 15 m
   b) 25 m
   c) 30 m
   d) 45 m

> [!answer]- Check
> **b) 25 m.** It has fallen 20 m after 2 s and 45 m after 3 s.

7. On a velocity graph, a line is below the axis and heading *away* from it. The object is
   a) moving backward and slowing down
   b) at rest
   c) moving forward and slowing down
   d) moving backward and speeding up

> [!answer]- Check
> **d) moving backward and speeding up.** Velocity and acceleration are both negative: same signs, so faster.

8. Ball A is dropped. Ball B is thrown sideways from the same height at the same moment. Which lands first?
   a) They land together
   b) B
   c) It depends on their masses
   d) A

> [!answer]- Check
> **a) They land together.** Sideways motion doesn't change the fall.

9. A ball is kicked from the ground with $v_x = 15$ m/s and $v_y = 20$ m/s. How far away does it land?
   a) 30 m
   b) 40 m
   c) 60 m
   d) 80 m

> [!answer]- Check
> **c) 60 m.** In the air for $\frac{2(20)}{10} = 4.0$ s, at 15 m/s sideways.

10. A boat that does 4 m/s in still water points straight across a river flowing at 3 m/s. The river is 40 m wide. How long does the crossing take?
   a) 5.7 s
   b) 8.0 s
   c) 10 s
   d) 13 s

> [!answer]- Check
> **c) 10 s.** Only the 4 m/s goes *across*. The river carries it along, but can't slow it.

## Free response, 7 points

A ball is thrown at 25 m/s from the edge of a 30 m roof, at an angle with $\sin\theta = 0.80$ and $\cos\theta = 0.60$ above the horizontal. (a) How high above the *ground* does it get? (b) When does it reach the ground? (c) How far from the building? (d) A second ball is thrown straight up from the same place at 20 m/s, at the same moment. Which lands first? Explain without a calculation.

## Solution

> [!answer]- Free response, scored
> **(a)** $v_{0y} = 20$ **[1]**. $h = \frac{20^2}{20} = 20$ m above the roof, so **50 m** **[1]**
> **(b)** $-30 = 20t - 5t^2 \to t^2 - 4t - 6 = 0$ **[1]** $\to$ **$t = 5.2$ s** **[1]**
> **(c)** $15(5.16) =$ **77 m** **[1]**
> **(d)** **Together** **[1]**, because both start with the same *upward* velocity, 20 m/s, and sideways motion doesn't affect the vertical one **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 2 Forces/Notes 1, Newton's Laws
> [!question] Warm up
> A spaceship far from everything turns its engine off. What happens?

> [!answer]- Check
> It keeps going, straight and at the same speed, **forever**. Forces *change* motion. They don't keep it going.

## What Newton noticed

Push a book across a table and let go: it stops. So it seems that moving things need a push. But what stopped the book was another push, **friction**. On ice it slides much farther. Take away *all* the friction, and it would never stop.

- **First law.** Left alone, a thing keeps the velocity it has. Moving in a straight line needs no explanation. *Changing* does.
- **Second law.** What changes a velocity is a force. A bigger force changes it faster. A bigger mass resists more, so it changes more slowly: $a = \frac{F_{\text{net}}}{m}$.
- **Third law.** A push is always between *two* things. Push a wall, and your hand gets squashed, because the wall pushes you just as hard.

> [!why] If the pushes are equal, why does anything move?
> Because the two pushes act on **different objects**. A horse pulls a cart, and the cart pulls the horse back equally. But to find what the *cart* does, add up only the forces *on the cart*: the horse's pull, minus friction. The other force of the pair acts on the horse, and matters only for the horse.

> [!question] Fill in the gaps
> 1. No net force: the velocity ______ .
> 2. Net force: $a =$ ______ , pointing the same way as the ______ .
> 3. If A pushes on $B$, $B$ pushes on A just as ______ , the ______ way.

> [!answer]- Check
> **doesn't change**; **$\sum\frac{F}{m}$**; **net force**; **hard**; **opposite**

## Free-body diagrams

> [!key] Rules
> 1. The object is a **dot**
> 2. Draw only forces **on** it, each starting at the dot and pointing away
> 3. Every force needs something doing the pushing: the Earth, the floor, a rope...
> 4. Don't draw *parts* of forces, and don't draw "$ma$"

**Example 1 (worked).** A 60 kg student rides an elevator that's speeding up, going up, at 2.0 m/s². What does a scale under them read?

- Up: $N$. Down: $mg = 600$ N.
- $N - 600 = 60(2.0) \to N =$ **720 N**

> [!why] Why does the scale read more?
> To speed you *up*, the floor has to push harder than gravity pulls. What you feel as your "weight" is that push. At a steady speed, even a fast one, the two are equal again, and you feel normal.

> [!question] Example 2
> What does it read (a) going up at a steady speed (b) going down and speeding up at 2.0 m/s²?

> [!answer]- Check
> (a) $a = 0$: **600 N** (b) a is down: $600 - N = 120 \to$ **480 N**

> [!question] Example 3
> A truck hits a mosquito. Which feels the bigger force? Which has the bigger acceleration?

> [!answer]- Check
> The forces are **equal** (third law). The **mosquito's** acceleration is enormous, because its mass is tiny.

> [!mistake] Is this a third-law pair?
> "A book rests on a table. Its weight and the normal force are equal and opposite, so they're a pair."

> [!answer]- Check
> **No.** Both act on the *book*. A pair is always "A on $B$" and "$B$ on A". The weight's partner is the book pulling up on the Earth.

## More practice

> [!question] 1.
> A 1200 kg car speeds up at 2.5 m/s² while drag is 500 N. What force do the tires get from the road?

> [!answer]- Check
> $F - 500 = 1200(2.5)$, so **3500 N**

> [!question] 2.
> A truck hits a fly. The force on the fly is
> a) there's no force on the truck
> b) smaller
> c) equal to the force on the truck
> d) larger

> [!answer]- Check
> **c) equal to the force on the truck.** Same size, always. The *effect* differs because the fly has so little mass.

> [!question] 3.
> You stand on a scale in an elevator, and it reads less than your weight. What can you say about the motion?

> [!answer]- Check
> The acceleration is **down**. You could be moving down faster and faster, or *up* and slowing.
=== Unit 2 Forces/Notes 2, Friction, Ramps and Connected Objects
> [!question] Warm up
> You push a heavy box with 100 N, and it doesn't move. How big is the friction?

> [!answer]- Check
> **100 N**, exactly what you push with. Static friction adjusts, up to a limit.

## Where friction comes from

Even polished surfaces are rough up close, like two mountain ranges, one upside down on the other. They touch only at the tips, and there the atoms stick together a little. To slide, you have to keep tearing those contacts loose.

- **Press harder**, and the tips flatten, so more atoms touch. That's why friction grows with $N$.
- **A bigger area** doesn't matter. There are more tips, but each carries less weight. The real contact stays the same.
- **Standing still** gives the contacts time to settle in. That's why it takes more to *start* sliding than to keep sliding: $\mu_{s}$ is bigger than $\mu_{k}$.

> [!key] Friction
> Not sliding: **$f \le\mu_{s}N$**. Sliding: **$f = \mu_{k}N$**. It doesn't depend on the area or the speed.

## Ramps

Gravity still points straight down, but on a ramp the block can't move straight down. So split gravity into two parts: one **along** the ramp, which makes it slide, and one **into** the ramp, which only presses it on.

> [!why] How do you remember which part has the sine?
> Try a flat ramp, $\theta= 0$. Nothing pulls it along, and $\sin0 = 0$. So "along" has the **sine**. All of gravity presses it down, and $\cos0 = 1$. Checking an easy case beats memorizing.

![[ramp.svg|Tilt your axes along the ramp]]

> [!question] Fill in the gaps
> Down the ramp, gravity pulls with ______ . The normal force is ______ .
> On a steeper ramp, the first gets ______ and the normal force gets ______ .

> [!answer]- Check
> **$mg \sin\theta$**; **$mg \cos\theta$**; **bigger**; **smaller**

**Example 1 (worked).** A block slides down a ramp with $\sin\theta= 0.6$, $\cos\theta= 0.8$ and $\mu_{k} = 0.25$.

$mg \sin\theta- \mu_{k}mg \cos\theta= ma \to a = 10(0.6 - 0.25(0.8)) =$ **4.0 m/s²**

> [!question] Example 2
> A block twice as heavy slides down the same ramp. Is its acceleration bigger, smaller or the same? Explain without numbers.

> [!answer]- Check
> **The same.** Gravity pulls twice as hard, friction is twice as big, and there's twice as much mass to move. It all cancels.

## Connected objects

Two blocks joined by a string that doesn't stretch **move together**: same speed, same acceleration. So you may treat them as one object. The only thing pulling that whole train is the hanging weight, and it has to get *both* masses moving.

**Example 3 (worked).** A 3.0 kg block on a smooth table is tied over a pulley to a hanging 2.0 kg block.

- Together: the only outside force along the motion is the hanging weight, 20 N
- $a = \frac{20}{3 + 2} =$ **4.0 m/s²**
- The rope pulls only the 3 kg block: $T = 3(4.0) =$ **12 N**

> [!question] Example 4
> Why is the tension *less* than the 20 N weight?

> [!answer]- Check
> If they were equal, the hanging block's net force would be zero, and it **wouldn't speed up**. It falls, so gravity must win.

> [!question] Example 5
> Three 1 kg blocks in a row are pulled by a rope with 12 N on a smooth floor. Find the tension in each rope between them.

> [!answer]- Check
> $a = \frac{12}{3} = 4$. The rope pulling two blocks: **8 N**. The rope pulling one: **4 N**.

## More practice

> [!question] 1.
> A 5.0 kg box is pulled at constant speed across a floor with 15 N. Find $\mu_k$.

> [!answer]- Check
> Constant speed: friction is 15 N too. $\frac{15}{50} =$ **0.30**

> [!question] 2.
> A block just starts to slide when the ramp reaches 35°. $\mu_s$ is
> a) 0.35
> b) 0.57
> c) 0.70
> d) 0.82

> [!answer]- Check
> **c) 0.70.** $\tan35°$. The mass cancels, so any block of that material slides at the same angle.

> [!question] 3.
> A 3.0 kg block on a smooth table is tied over a pulley to a 2.0 kg block that hangs. Find the acceleration and the tension.

> [!answer]- Check
> $a = \frac{2.0(10)}{5.0} =$ **4.0 m/s²**. The string pulls only the 3.0 kg: $T = 3.0(4.0) =$ **12 N**. (Less than 20 N, or it wouldn't fall.)
=== Unit 2 Forces/Notes 3, Circles and Gravity
> [!question] Warm up
> You swing a ball on a string in a circle, and let go. Which way does it fly?

> [!answer]- Check
> **Straight ahead, along the tangent.** Not outward. Nothing was ever pushing it outward.

## Why turning needs a force

Velocity is speed *and direction*. A car going around a curve at a steady 50 km/h has a changing velocity, because the direction keeps changing. Changing velocity is acceleration, and that needs a force.

Which way? Without a force the car would go straight on. To bend its path toward the middle of the curve, something must keep pulling it **toward the middle**, all the time.

How big? Going twice as fast, you turn through twice as big a change of velocity, *and* you do it in half the time. Two times two: that's why it's $v^{2}$. And a tighter circle (smaller $r$) turns you around sooner. Together: $\frac{v^{2}}{r}$.

> [!why] Then what throws you outward in a turning car?
> **Nothing.** Your body is going straight, as the first law says. The *car* turns, and its door comes toward you and pushes you inward. From inside the car, it feels as if you were thrown at the door.

> [!key] Moving in a circle
> $a = \frac{v^{2}}{r}$, toward the **center**. So the forces must add up to **$\frac{mv^{2}}{r}$** toward the center.
> "Centripetal force" is never drawn on a diagram. It's the *total* of the real forces.

> [!question] Fill in the gaps. What's pulling toward the center?
> A car on a flat curve: ______ . A satellite: ______ . A ball on a string: ______ .

> [!answer]- Check
> **static friction**; **gravity**; **tension**

**Example 1 (worked).** A 1000 kg car rounds a flat curve of radius 50 m. With $\mu_{s} = 0.80$, what's its top speed?

$\mu_{s}mg = \frac{mv^{2}}{r} \to v = \sqrt{0.8(10)(50)} =$ **20 m/s**

> [!question] Example 2
> A roller coaster is at the *bottom* of a dip. Is the normal force bigger than, smaller than or equal to $mg$? And at the top of a hill?

> [!answer]- Check
> Bottom: the center is *above*, so the net force is up: **bigger**. Top: the center is *below*: **smaller**.

> [!question] Example 3
> How fast must a bucket of water go at the top of a vertical circle, $r = 0.90$ m, so the water stays in?

> [!answer]- Check
> Gravity alone does the turning: $mg = \frac{mv^{2}}{r} \to v = \sqrt{9} =$ **3.0 m/s**

## Gravity

## Why gravity weakens with $r^{2}$

Imagine the pull spreading out evenly in all directions, like light from a bulb. At distance $r$ it's spread over a sphere of area $4\pi r^{2}$. Go twice as far, and the same total is spread over four times the area. So it's a quarter as strong. Three times as far, a ninth.

> [!why] Why do heavy and light things fall equally fast?
> The Earth pulls a 10 kg ball ten times as hard as a 1 kg ball. But the 10 kg ball is also ten times as hard to get moving. The two effects cancel *exactly*: $a = \frac{mg}{m} = g$.

> [!why] Why do astronauts float?
> Not because there's no gravity. At the space station it's still about 90% as strong as here. They're **falling**, together with the station, all the time. They also move sideways so fast (7.7 km/$s$) that the Earth curves away under them as quickly as they fall. That's what an orbit is.

> [!key] Everything pulls on everything
> $F = \frac{Gm_{1}m_{2}}{r^{2}}$, and **$g = \frac{GM}{r^{2}}$**. $r$ is measured from the *center*.

> [!question] Example 4
> A planet has twice the Earth's mass and twice its radius. What's $g$ there?

> [!answer]- Check
> $\frac{2}{2^{2}} =$ **half** of Earth's

> [!question] Example 5
> Astronauts in orbit float. Is there no gravity up there?

> [!answer]- Check
> There's nearly as much as here. They float because they and the station are **falling together** around the Earth.

> [!question] Example 6
> A satellite moves to an orbit 4 times as big. What happens to its speed?

> [!answer]- Check
> $\frac{GMm}{r^{2}} = \frac{mv^{2}}{r} \to v = \sqrt{\frac{GM}{r}}$: **half** as fast

## More practice

> [!question] 1.
> A 1000 kg car goes around a flat curve, $r = 50$ m, at 15 m/s. What friction does it need?

> [!answer]- Check
> $\frac{1000(15)^2}{50} =$ **4500 N**, toward the center

> [!question] 2.
> At the top of a loop, the normal force on a rider can be 0 when
> a) there's no gravity
> b) the car is moving very fast
> c) the car has stopped
> d) gravity alone supplies the centripetal force

> [!answer]- Check
> **d) gravity alone supplies the centripetal force.** $mg = \frac{mv^2}{r}$, so $v = \sqrt{gr}$. Any slower and the car leaves the track.

> [!question] 3.
> A planet has twice Earth's mass and twice its radius. Find $g$ there.

> [!answer]- Check
> $\frac{2}{2^2} = \frac{1}{2}$: **5 m/s²**
=== Unit 2 Forces/Examples, Step by Step
The recipe never changes: **1.** dot and arrows **2.** choose axes, with one along the acceleration **3.** $\sum F = ma$ for each direction **4.** solve. We use $g = 10$ m/s².

## 1. Friction, from a graph

![[jl-friction-graph.png|Friction on a 20 kg box, as you push harder and harder]]

> (a) Find $\mu_s$ and $\mu_k$. (b) What's the friction when you push with 100 N? (c) What's the acceleration when you push with 150 N?

- The box weighs 200 N, so $N = 200$ N
- (a) The peak is 120 N: $\mu_s = \frac{120}{200} =$ **0.60**. Sliding, it's 72 N: $\mu_k =$ **0.36**
- (b) It isn't moving yet, so friction *matches* the push: **100 N**
- (c) It slides: $a = \frac{150 - 72}{20} =$ **3.9 m/s²**

> [!why] Why does the graph drop at the top?
> Once it breaks loose, the surfaces have no time to settle into each other. It's harder to *start* a box than to keep it going.

## 2. The elevator

![[jl-elevator.jpg|The longer arrow shows which way it accelerates]]

> A 50 kg person stands on a scale. What does it read when the elevator accelerates (a) up at 3.0 m/s² (b) down at 3.0 m/s² (c) when the cable's cut?

- Up is positive: $N - 500 = 50a$
- (a) $N =$ **650 N**. (b) $a = -3.0$: **350 N**. (c) $a = -10$: **0**. The scale falls along with you.

## 3. Pressed against a wall

> You hold a 2.0 kg book against a wall by pushing it straight in. $\mu_s = 0.50$. What's the smallest push?

- **Sideways:** your push and the wall's normal force cancel: $N = F$
- **Up and down:** friction must hold the weight: $\mu_sN = mg \to F = \frac{20}{0.50} =$ **40 N**

> [!why] Isn't the normal force always $mg$?
> No, only on a flat floor with nothing else pushing. Here gravity doesn't press the book onto the wall at all. *You* do. Always find $N$ from the diagram.

## 4. Pulling at an angle

> A 10 kg box is pulled with 50 N along a rope with $\sin\theta = 0.60$, $\cos\theta = 0.80$ above the floor. $\mu_k = 0.25$. Find $a$.

- Up and down: $N + 50(0.60) = 100 \to N = 70$ N. The rope lifts a little.
- Friction: $0.25(70) = 17.5$ N
- Along: $50(0.80) - 17.5 = 10a \to$ **2.3 m/s²**

## 5. Ramp and pulley

![[jl-ramp-pulley.jpg|Which way will it go? Compare M's weight with the pull down the ramp.]]

> $m = 4.0$ kg on a ramp with $\sin\theta = 0.60$, $\cos\theta = 0.80$ and $\mu_k = 0.25$. $M = 5.0$ kg hangs, and falls. Find $a$ and the tension.

- For $M$: $50 - T = 5.0a$
- For $m$, up the ramp: $T - 24 - 0.25(32) = 4.0a$. Friction points *down* the ramp, since $m$ slides up.
- **Add them, and $T$ disappears:** $50 - 24 - 8 = 9.0a \to$ **$a = 2.0$ m/s²**
- $T = 50 - 10 =$ **40 N**. Check with the other one: $24 + 8 + 8.0 = 40$.

## 6. Upside down

![[jl-loop.jpg|The normal force always points to the middle. Gravity always points down.]]

> A rider and bike (200 kg) go around the inside of a loop with $r = 5.0$ m, at 10 m/s at the top. How hard does the track push?

- Toward the center is *down* at the top, and both forces point that way: $N + mg = \frac{mv^2}{r}$
- $N = \frac{200(100)}{5.0} - 2000 =$ **2000 N**

> [!question] Your turn
> (a) What's the slowest they may go at the top? (b) At the bottom they're at 15 m/s. How hard does the track push there?

> [!answer]- Check
> (a) Just touching means $N = 0$: $v = \sqrt{gr} =$ **7.1 m/s**. (b) Now gravity points *away* from the center: $N = \frac{200(225)}{5.0} + 2000 =$ **11,000 N**
=== Unit 2 Forces/Practice
> [!question] 1.
> A 4.0 kg box is pushed with 30 N along a floor with $\mu_{k} = 0.50$. Find a.

> [!answer]- Check
> $\frac{30 - 20}{4} =$ **2.5 m/s²**

> [!question] 2.
> A 5.0 kg and a 3.0 kg block hang on either side of a pulley. Find a and $T$.

> [!answer]- Check
> $a = \frac{20}{8} =$ **2.5 m/s²**. $T = 3(10 + 2.5) =$ **37.5 N**

> [!question] 3.
> A picture hangs from two strings straight up. Then the strings are spread apart into a $V$. Does the tension change?

> [!answer]- Check
> **It gets bigger.** Now part of each tension pulls sideways, and the upward parts must still add up to $mg$.

> [!question] 4.
> A box rides on the back of a truck that speeds up. Which force makes the box speed up?

> [!answer]- Check
> **Static friction**, pointing *forward*. Friction doesn't always fight motion. It fights *slipping*.

> [!question] 5.
> A car takes a curve at twice the speed. How much more friction does it need?

> [!answer]- Check
> $\frac{mv^{2}}{r}$: **4 times**

> [!question] 6.
> You move twice as far from the *center* of the Earth. What happens to your mass and your weight?

> [!answer]- Check
> Mass: **the same**. Weight: **a quarter**.

> [!question] 7. Explain
> Why is it easier to *pull* a suitcase with a strap angled up than to push it at an angle down?

> [!answer]- Check
> Pulling up takes some weight off the floor, so $N$ is smaller, and so is **friction**. Pushing down makes $N$ bigger.
=== Unit 2 Forces/Quiz, 13 Points
**25 minutes. Notes closed.**

> [!question] 1. (5 points)
> A 10 kg crate is pulled up a ramp $(\sin\theta= 0.6,\, \cos\theta= 0.8)$ by a rope along the ramp, with $\mu_{k} = 0.25$. It moves at a *steady* speed.
> (a) Draw the free-body diagram. (b) Find the rope's tension.

> [!answer]- Solutions
> (a) 2 points: weight down, normal straight out of the ramp, tension up the ramp, friction *down* the ramp. Lose one for each missing or extra force.
> (b) 1 point: $a = 0$. 1 point: $T = mg \sin\theta+ \mu_{k}mg \cos\theta$. 1 point: $60 + 20 =$ **80 N**

> [!question] 2. (4 points)
> A 0.50 kg ball on a string moves in a vertical circle of radius 1.0 m. It's at 6.0 m/s at the bottom. Find the tension there.

> [!answer]- Solutions
> 1 point: the net force points up. 1 point: $T - mg = \frac{mv^{2}}{r}$. 1 point: $5 + 18$. 1 point: **23 N**

> [!question] 3. (4 points)
> Blocks A (heavy) and $B$ (light) touch on a smooth floor. You push A, then in a second try you push $B$ with the same force. Compare the accelerations, and the forces *between* the blocks.

> [!answer]- Solutions
> 1 point: **the same acceleration**. 1 point: same total force, same total mass.
> 1 point: **the force between them is bigger when you push $B$**. 1 point: because then it has to move the heavy one

**12 or 13:** go on. **9 to 11:** redo what you missed tomorrow. **Under 9:** draw ten free-body diagrams and nothing else.
=== Unit 2 Forces/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A hockey puck slides on ice without friction. Which forces act on it?
   a) Gravity, the normal force and the force of motion
   b) Gravity only
   c) Gravity and the normal force
   d) Only the force of motion

> [!answer]- Check
> **c) Gravity and the normal force.** Nothing is needed to *keep* it moving. There's no such thing as a "force of motion".

2. A 5.0 kg box is pulled with 30 N, and friction is 10 N. Its acceleration is
   a) 2.0 m/s²
   b) 4.0 m/s²
   c) 6.0 m/s²
   d) 8.0 m/s²

> [!answer]- Check
> **b) 4.0 m/s².** Net force 20 N, divided by 5.0 kg.

3. A truck pulls a trailer and they speed up. Compare the truck's pull on the trailer with the trailer's pull on the truck.
   a) It depends on the road
   b) The truck's pull is bigger
   c) The trailer's pull is bigger
   d) They're equal

> [!answer]- Check
> **d) They're equal.** Third law, always. The truck speeds up because the *road* pushes it harder than the trailer holds it back.

4. A 60 kg person in an elevator that's going *down* and slowing at 2.0 m/s². The scale reads
   a) 120 N
   b) 480 N
   c) 600 N
   d) 720 N

> [!answer]- Check
> **d) 720 N.** Going down and slowing means the acceleration is *up*: $N = 60(10 + 2.0)$.

5. A 10 kg box rests on the floor $(\mu_s = 0.50)$. You push with 30 N. The friction is
   a) 30 N
   b) 20 N
   c) 50 N
   d) 0

> [!answer]- Check
> **a) 30 N.** It isn't moving, so friction matches the push. 50 N is only the most it could be.

6. A block slides down a ramp at a *steady* speed. If the ramp makes an angle $\theta$, then $\mu_k$ is
   a) $\tan\theta$
   b) $\sin\theta$
   c) $\frac{1}{\tan\theta}$
   d) $\cos\theta$

> [!answer]- Check
> **a) $\tan\theta$.** $mg\sin\theta = \mu mg\cos\theta$.

7. Blocks of 2 kg and 6 kg hang on either side of a light pulley. Their acceleration is
   a) 2.5 m/s²
   b) 5.0 m/s²
   c) 6.7 m/s²
   d) 10 m/s²

> [!answer]- Check
> **b) 5.0 m/s².** The difference in weight, 40 N, moves *both* masses, 8 kg.

8. A car turns on a flat road at a steady speed. Which force turns it?
   a) Centrifugal force, outward
   b) Static friction, toward the center
   c) Kinetic friction, backward
   d) The engine's force, forward

> [!answer]- Check
> **b) Static friction, toward the center.** The tires don't slide on the road, so it's static.

9. A car goes around a curve twice as fast. The force needed toward the center is
   a) 2 times as big
   b) half as big
   c) the same
   d) 4 times as big

> [!answer]- Check
> **d) 4 times as big.** It goes with $v^2$.

10. A satellite moves to an orbit with 3 times the radius. Gravity on it becomes
   a) $\frac{1}{3}$ as strong
   b) $\frac{1}{9}$ as strong
   c) 9 times as strong
   d) 3 times as strong

> [!answer]- Check
> **b) $\frac{1}{9}$ as strong.** $\frac{1}{r^2}$, with $r$ from the planet's center.

## Free response, 8 points

A 3.0 kg block sits on a rough table $(\mu_k = 0.20)$, tied over a light pulley to a hanging 2.0 kg block. They're let go. (a) Draw a free-body diagram for each. (b) Derive the acceleration in symbols: $m$ on the table, $M$ hanging. (c) Put in the numbers, and find the tension. (d) Is the tension bigger than, smaller than or equal to the hanging block's weight? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** On the table: $mg$ down, $N$ up, $T$ toward the pulley, friction away from it **[1]**. Hanging: $T$ up, $Mg$ down, with the longer arrow down **[1]**
> **(b)** $Mg - T = Ma$ **[1]**, $T - \mu mg = ma$ **[1]**, so $a = \frac{(M - \mu m)g}{M + m}$ **[1]**
> **(c)** $a = \frac{(2.0 - 0.60)(10)}{5.0} =$ **2.8 m/s²** **[1]**. $T = 2.0(10 - 2.8) =$ **14 N** **[1]**
> **(d)** **Smaller**, because the block speeds up *downward*, so gravity must be winning **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 3 Energy/Notes 1, Work and Kinetic Energy
> [!question] Warm up
> You carry a box across a level room at a steady speed. How much work does your upward force do on it?

> [!answer]- Check
> **None.** Your force is up, and the box moves sideways.

## Why "force times distance"

Hold a heavy bag still, and you get tired, but the bag gains nothing. Lift it, and it gains the ability to fall and do damage. So what counts is a force that acts *while something moves*. Lift it twice as high, and you've given it twice as much. Lift something twice as heavy, twice as much again. That's $Fd$.

**Where $\frac{1}{2}mv^{2}$ comes from.** Push a mass $m$ from rest with a steady force. From $v^2 = 2ad$ you get $d = \frac{v^{2}}{2a}$. The work is $Fd = (ma) \times\frac{v^{2}}{2a} =$ **$\frac{1}{2}mv^{2}$**. So kinetic energy is simply *the work it took to get it going*, and also the work you'll have to do to stop it.

> [!why] Why does twice the speed need four times the stopping distance?
> The brakes can push only so hard. Twice the speed means four times the energy to get rid of, and with the same force that takes **four times the distance**. In that extra distance, you're also going faster.

> [!key] Work
> **$W = Fd \cos\theta$**. On a force-position graph, it's the **area**.
> **$W_{\text{net}} = \Delta K$**, with $K = \frac{1}{2}mv^{2}$

> [!question] Fill in the gaps
> A force along the motion does ______ work. Against the motion: ______ . At a right angle: ______ .

> [!answer]- Check
> **positive**; **negative**; **zero**

**Example 1 (worked).** A 1000 kg car at 20 m/s brakes to a stop in 40 m. Find the braking force.

$-F(40) = 0 - \frac{1}{2}(1000)(400) \to F =$ **5000 N**

> [!question] Example 2
> A force graph is a triangle: 0 N at $x = 0$, up to 10 N at $x = 2$ m, back to 0 at $x = 4$ m. How much work is done? A 5.0 kg cart starts from rest. How fast does it end up?

> [!answer]- Check
> Area: $\frac{1}{2}(4)(10) =$ **20 J**. $\frac{1}{2}(5)v^{2} = 20 \to$ **2.8 m/s**

> [!question] Example 3. In words
> A light cart and a heavy cart are pushed by the same force over the same *distance*. Which has more kinetic energy? Which is faster?

> [!answer]- Check
> **The same** kinetic energy: the same work. The **light** one is faster.

## More practice

> [!question] 1.
> You pull a sled 20 m with 50 N, at 60° above the ground. How much work do you do?

> [!answer]- Check
> $50(20)\cos60° =$ **500 J**

> [!question] 2.
> A net force does 300 J of work on a 6.0 kg box at rest. Its speed becomes
> a) 7.1 m/s
> b) 10 m/s
> c) 50 m/s
> d) 100 m/s

> [!answer]- Check
> **b) 10 m/s.** $\frac{1}{2}(6.0)v^2 = 300$, so $v^2 = 100$.

> [!question] 3.
> A force on a cart goes from 0 to 12 N, in a straight line, over 4.0 m. Find the work.

> [!answer]- Check
> The area of the triangle: $\frac{1}{2}(4.0)(12) =$ **24 J**
=== Unit 3 Energy/Notes 2, Conservation and Power
> [!question] Warm up
> A roller coaster starts from rest on a 20 m hill. Can it get over a 25 m hill later on, without a motor?

> [!answer]- Check
> **No.** It would need more energy than it started with.

## Why energy is worth tracking

Drop a ball, and gravity does work on it: $mgh$. It gains exactly that much kinetic energy. Throw it up, and gravity takes the same amount back. So it's useful to say that energy was never lost, only **stored**: high up, it's *potential* energy, and when falling, kinetic.

That gives you a shortcut. With forces, you'd have to follow the motion through every bump of a roller coaster. With energy, you compare only the **start and the end**. What happened between doesn't matter, as long as friction didn't take a share.

> [!why] Where does energy go when there's friction?
> Into the atoms. The surfaces rub, and their atoms shake faster: they get warm. The energy still exists, but it's spread over billions of billions of atoms, all shaking in different directions. You can't get them to agree to push the same way again. That's why nobody calls it *stored*.

> [!key] Three kinds to know
> $K = \frac{1}{2}mv^{2}$
> gravity $U = mgy$
> spring $U = \frac{1}{2}k(\Delta x)^{2}$

> [!key] The equation
> **$E_{1} + W = E_{2}$**, where $W$ is the work done from *outside* the system (friction's is −fd)

![[energy-bars.svg|Bar charts: the total height must match]]

> [!question] Choose your system
> A ball falls. Is its energy conserved if the system is (a) the ball alone (b) the ball and the Earth?

> [!answer]- Check
> (a) **No.** The Earth does work on it from outside. (b) **Yes.** Potential energy belongs to the *pair*.

**Example 1 (worked).** A skater drops 5.0 m down a smooth ramp from rest.

$mgh = \frac{1}{2}mv^{2} \to v = \sqrt{2(10)(5)} =$ **10 m/s**, whatever their mass

> [!question] Example 2
> The same skater then crosses rough ground with $\mu= 0.25$. How far until they stop?

> [!answer]- Check
> $mgh = \mu mgd \to d = \frac{5}{0.25} =$ **20 m**

> [!question] Example 3
> A 0.50 kg ball sits on a spring ($k = 400$ N/m) pressed down 0.10 m. It's let go. How high does it go, from the lowest point?

> [!answer]- Check
> $\frac{1}{2}(400)(0.01) = 2$ J $= mgh \to h =$ **0.40 m**

> [!question] Example 4
> The spring is pressed twice as far. How does the height change?

> [!answer]- Check
> Energy goes with $(\Delta x)^{2}$: **4 times** as high

## Power

Climb the stairs slowly or run up: you gain the same $mgh$. But running leaves you out of breath, because you delivered the energy *faster*. How fast energy is delivered is **power**.

> [!question] Fill in the gaps
> Power is energy per ______ : $P =$ ______ , or $P =$ ______ at a steady speed. 1 watt $= 1$ ______ .

> [!answer]- Check
> **second**; **$\frac{W}{t}$**; **$Fv$**; **$\frac{J}{s}$**

> [!question] Example 5
> A 60 kg student runs up 3.0 m of stairs in 4.0 s. Find their power.

> [!answer]- Check
> $\frac{60(10)(3)}{4} =$ **450 W**

> [!mistake] What's wrong?
> "Walking up takes less energy than running up."

> [!answer]- Check
> The work against gravity is **the same**, mgh. Running takes more *power*, because it's quicker.

## More practice

> [!question] 1.
> A 0.50 kg ball on a spring ($k = 800$ N/m) squeezed 0.10 m is shot straight up. How high does it go?

> [!answer]- Check
> $\frac{1}{2}(800)(0.10)^2 = 4.0$ J $= 0.50(10)h$: **0.80 m**

> [!question] 2.
> A 2.0 kg block slides from a height of 5.0 m and reaches the bottom at 8.0 m/s. How much energy went to friction?

> [!answer]- Check
> $100 - 64 =$ **36 J**

> [!question] 3.
> A 60 kg student runs up 4.0 m of stairs in 3.0 s. Their power is
> a) 80 W
> b) 800 W
> c) 2400 W
> d) 7200 W

> [!answer]- Check
> **b) 800 W.** $\frac{60(10)(4.0)}{3.0}$. That's about one horsepower.
=== Unit 3 Energy/Examples, Step by Step
First ask: **does the problem care about time?** If it only asks for speeds, heights and distances, use energy. Write *start = end*, and add the work done by friction or a push.

## 1. A pendulum

![[jl-pendulum-height.jpg|The trick is the height: L minus L cos θ]]

> A 2.0 kg ball on a 1.25 m string is let go at $60^\circ$ from the vertical. Find its speed at the bottom, and the tension there.

- Height it drops: $L - L\cos60^\circ = 1.25 - 0.625 = 0.625$ m
- $mgh = \frac{1}{2}mv^2 \to v = \sqrt{2(10)(0.625)} =$ **3.5 m/s**
- At the bottom it moves in a circle: $T - mg = \frac{mv^2}{L} \to T = 20 + \frac{2.0(12.5)}{1.25} =$ **40 N**

> [!why] Why is the tension twice the weight?
> The string has two jobs at the bottom. It holds the ball up, and it also has to bend its path into a circle. And that second job needs the most force just where the ball is fastest.

## 2. A rough ramp

> A 5.0 kg crate slides 4.0 m down a ramp from rest, with $\sin\theta = 0.60$, $\cos\theta = 0.80$ and $\mu_k = 0.25$. How fast is it at the bottom?

- Height: $4.0(0.60) = 2.4$ m. Energy at the start: $5.0(10)(2.4) = 120$ J
- Friction: $0.25(50)(0.80) = 10$ N, over 4.0 m: it takes away 40 J
- Left as motion: 80 J $= \frac{1}{2}(5.0)v^2 \to$ **$v = 5.7$ m/s**

> [!mistake] Height or length?
> Gravity's work uses the **height** (2.4 m). Friction's uses the **distance slid** (4.0 m). Mixing them up is the most common slip on ramps.

## 3. A spring that shoots straight up

> A spring ($k = 800$ N/m) is pressed in 0.10 m, with a 0.050 kg ball on top. How high does the ball go, measured from where it starts?

- Everything in the spring turns into height: $\frac{1}{2}(800)(0.10)^2 = 4.0$ J
- $4.0 = 0.050(10)h \to$ **$h = 8.0$ m**
- We never needed the speed in between. That's the beauty of it.

## 4. Power

> A 60 kg student runs up stairs 3.0 m high in 4.0 s. What's the power?

- Work against gravity: $600(3.0) = 1800$ J, so $P = \frac{1800}{4.0} =$ **450 W**

> [!question] Your turn
> A force on a 5.0 kg cart grows evenly from 0 to 20 N over the first 4.0 m. The cart starts at rest. How fast is it then?

> [!hint]- What's the area?
> Work is the area under the force-distance graph, and here that's a triangle.

> [!answer]- Check
> $W = \frac{1}{2}(4.0)(20) = 40$ J $= \frac{1}{2}(5.0)v^2 \to$ **4.0 m/s**
=== Unit 3 Energy/Practice
> [!question] 1.
> A pendulum 1.25 m long is let go from horizontal. How fast is it at the bottom?

> [!answer]- Check
> $\sqrt{2(10)(1.25)} =$ **5.0 m/s**

> [!question] 2.
> A 2.0 kg block slides at 6.0 m/s into a spring with $k = 200$ N/m. How far does it press it?

> [!answer]- Check
> $36 = \frac{1}{2}(200)x^{2} \to$ **0.60 m**

> [!question] 3.
> A 3.0 kg block slides from 4.0 m up and reaches the bottom at 8.0 m/s. How much energy did friction take?

> [!answer]- Check
> $120 - 96 =$ **24 J**

> [!question] 4.
> A car's speed doubles. How much farther does it take to stop with the same brakes?

> [!answer]- Check
> **4 times**: four times the kinetic energy, the same force

> [!question] 5.
> A crane lifts 500 kg at a steady 2.0 m/s. Find its power.

> [!answer]- Check
> $5000(2) = 10{,}000$ W $=$ **10 kW**

> [!question] 6. Explain
> A ball is thrown up, and air pushes back. Is it slower or faster when it returns? Why?

> [!answer]- Check
> **Slower.** The air did negative work both ways, so the ball-Earth system has less energy.

> [!question] 7.
> Which takes more work: speeding a car from 0 to 10 m/s, or from 10 to 20 m/s?

> [!answer]- Check
> **From 10 to 20**: $400 - 100 = 300$, against 100. Three times as much.
=== Unit 3 Energy/Quiz, 11 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> A 2.0 kg block is let go from rest at the top of a smooth 1.8 m ramp. At the bottom it crosses a rough patch 2.0 m long with $\mu= 0.40$.
> (a) Find its speed at the bottom of the ramp. (b) Find its speed after the patch.

> [!answer]- Solutions
> (a) 1 point: $mgh = \frac{1}{2}mv^{2}$. 1 point: **6.0 m/s**
> (b) 1 point: friction takes $\mu mgd = 16$ J. 1 point: $36 - 16 = 20$ J left. 1 point: **4.5 m/s**

> [!question] 2. (3 points)
> Draw energy bar charts for a ball thrown up: at the bottom, halfway, and at the top.

> [!answer]- Solutions
> 1 point: all $K$ at the bottom. 1 point: half $K$ and half $U$ halfway. 1 point: all $U$ at the top, with the **same total each time**

> [!question] 3. (3 points)
> Two slides of the same height, one steep and one gentle, are equally rough. On which is a child faster at the bottom? Explain.

> [!answer]- Solutions
> 1 point: **the steep one**. 1 point: friction is smaller there (smaller $N$). 1 point: and it acts over a shorter distance, so it takes less energy

**10 or 11:** go on. **7 to 9:** redo what you missed tomorrow. **Under 7:** draw the bar chart *first* for every problem. It writes the equation for you.
=== Unit 3 Energy/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. You carry a 50 N bag 10 m across a level floor at a steady speed. The work you do on it is
   a) 0
   b) 50 J
   c) 500 J
   d) 5 J

> [!answer]- Check
> **a) 0.** Your force is up, and the motion is sideways.

2. A car's speed triples. Its kinetic energy becomes
   a) $\sqrt{3}$ times as big
   b) 9 times as big
   c) 6 times as big
   d) 3 times as big

> [!answer]- Check
> **b) 9 times as big.** $v^2$.

3. A 2.0 kg ball falls 5.0 m without air resistance. Its speed is
   a) 5.0 m/s
   b) 10 m/s
   c) 14 m/s
   d) 50 m/s

> [!answer]- Check
> **b) 10 m/s.** $v = \sqrt{2gh} = \sqrt{100}$. The mass cancels.

4. Two children slide down smooth slides of the same height, one steep and one gentle. At the bottom they have
   a) the gentle one is faster
   b) the steep one is faster
   c) it depends on their masses
   d) the same speed

> [!answer]- Check
> **d) the same speed.** Only the height counts. The steep one arrives *sooner*, not faster.

5. A spring is pressed in twice as far. The energy stored is
   a) 8 times as much
   b) 4 times as much
   c) 2 times as much
   d) the same

> [!answer]- Check
> **b) 4 times as much.** $\frac{1}{2}kx^2$.

6. A 4.0 kg box moving at 5.0 m/s slides to a stop over 10 m. The friction force is
   a) 5.0 N
   b) 10 N
   c) 20 N
   d) 50 N

> [!answer]- Check
> **a) 5.0 N.** It loses $\frac{1}{2}(4.0)(25) = 50$ J in 10 m.

7. A roller coaster starts from rest at 45 m. Without friction, how high is it when it moves at 20 m/s?
   a) 5 m
   b) 20 m
   c) 25 m
   d) 35 m

> [!answer]- Check
> **c) 25 m.** $\frac{v^2}{2g} = 20$ m of height has turned into speed.

8. A motor lifts 200 kg by 6.0 m in 10 s. Its power is
   a) 120 W
   b) 1200 W
   c) 2000 W
   d) 12,000 W

> [!answer]- Check
> **b) 1200 W.** $\frac{2000(6.0)}{10}$.

9. The area under a force-position graph is
   a) the work done
   b) the impulse
   c) the potential energy at the end
   d) the power

> [!answer]- Check
> **a) the work done.** Force times distance. Force times *time* would be impulse.

10. A block slides down a ramp with friction. For the block, the ramp and the Earth together, the *mechanical* energy
   a) stays the same
   b) increases
   c) becomes zero
   d) decreases

> [!answer]- Check
> **d) decreases.** Some turns into thermal energy. The *total* energy stays.

## Free response, 7 points

A 0.50 kg block is pressed 0.20 m against a spring with $k = 400$ N/m and let go. It crosses a smooth floor, then a rough patch 2.0 m long with $\mu_k = 0.40$, then goes up a smooth ramp. (a) Find its speed as it leaves the spring. (b) How high up the ramp does it go? (c) The spring is pressed in twice as far. A student says, "it'll go twice as high". Is that right? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** $\frac{1}{2}(400)(0.20)^2 = 8.0$ J **[1]** $= \frac{1}{2}(0.50)v^2$, so **5.7 m/s** **[1]**
> **(b)** Friction takes $0.40(5.0)(2.0) = 4.0$ J **[1]**. $4.0 = 5.0h$ **[1]**, so **0.80 m** **[1]**
> **(c)** **No** **[1]**. The spring now gives 4 times as much, 32 J, and friction still takes 4.0 J, which leaves 28 J: **7 times** as high **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 4 Momentum/Notes 1, Impulse
> [!question] Warm up
> Would you rather catch an egg with stiff hands or with hands that move back? Why?

> [!answer]- Check
> Moving back. The egg must lose the same momentum either way, but over a **longer time**, so the force is smaller.

## Two ways to ask "how hard is it to stop?"

A slow truck and a fast ball can both be hard to stop. If you ask **how long** you must push on it, the answer is momentum, $mv$. If you ask **over what distance**, the answer is kinetic energy, $\frac{1}{2}mv^{2}$. Same force, different questions. So: force × *time* changes momentum, and force × *distance* changes energy.

> [!key] Momentum and impulse
> **$p = mv$** (it has a direction)
> **$J = F\Delta t = \Delta p$**
> The area under a force-*time* graph is the impulse.

> [!question] Fill in the gaps
> Force × time gives a change in ______ . Force × distance gives a change in ______ .

> [!answer]- Check
> **momentum**; **kinetic energy**. Mixing these up is one of the most common errors.

**Example 1 (worked).** A 0.15 kg ball comes in at 40 m/s and leaves at 50 m/s the other way. The bat touches it for 0.0010 s.

- Take "in" as +: $\Delta p = 0.15(-50 - 40) = -13.5$
- $F = \frac{13.5}{0.0010} =$ **13,500 N**

> [!question] Example 2
> A ball of clay and a rubber ball, with the same mass and speed, hit a door. Which is more likely to push it shut?

> [!answer]- Check
> **The rubber one.** It bounces back, so its momentum changes by more, and so does the door's.

> [!question] Example 3
> A light cart and a heavy cart are pushed with the same force for the same *time*. Which has more momentum? Which has more kinetic energy?

> [!answer]- Check
> **The same** momentum. The **light** one has more kinetic energy: it's faster, so it went farther while being pushed. ($K = \frac{p^{2}}{2m}$.)

## More practice

> [!question] 1.
> A 0.15 kg baseball arrives at 40 m/s and leaves at 50 m/s the other way. The bat touches it for 1.0 ms. Find the average force.

> [!answer]- Check
> $\Delta p = 0.15(50 - (-40)) = 13.5$ kg·m/s. $\frac{13.5}{0.0010} =$ **13,500 N**

> [!question] 2.
> You bend your knees when you land from a jump. This
> a) makes the impulse smaller
> b) makes your momentum change less
> c) makes you lighter
> d) makes the stop last longer, so the force is smaller

> [!answer]- Check
> **d) makes the stop last longer, so the force is smaller.** The change in momentum is fixed: you were moving, and now you aren't.

> [!question] 3.
> A force–time graph is a triangle, 0.20 s wide and 600 N high. What speed does it give a 3.0 kg ball at rest?

> [!answer]- Check
> Impulse = area = $\frac{1}{2}(0.20)(600) = 60$ N·s. $\frac{60}{3.0} =$ **20 m/s**
=== Unit 4 Momentum/Notes 2, Collisions
> [!question] Warm up
> Two skaters at rest push off each other. The heavier one is twice the lighter one's mass. Compare their speeds.

> [!answer]- Check
> The total momentum stays 0, so the **lighter one is twice as fast**, the other way.

## Why momentum is kept

Take Newton's second law and look at it over a short time: $F\Delta t = m\Delta v$. So a push for a while changes the quantity **$mv$**. Call it momentum.

Now two skaters push off each other. By the third law, the forces are equal and opposite. And they last **equally long**, since one can't touch the other without being touched. So one's momentum changes by $+F\Delta t$ and the other's by $-F\Delta t$. Add them, and the total hasn't changed.

That works for *any* collision, however messy. You needn't know the forces at all. It only fails if something *outside* the two is pushing too.

> [!why] Why does an airbag save you, if your momentum change is the same?
> You have to lose all your momentum either way: $F\Delta t$ is fixed. The airbag makes $\Delta t$ about **twenty times longer**, so $F$ is twenty times smaller. Bending your knees when you land does the same.

> [!why] Why isn't kinetic energy kept too?
> Kinetic energy can hide. When cars crumple, it becomes heat, sound and bent metal. Momentum can't: it has a **direction**, and shaking atoms point every way at once, so they add up to nothing.

> [!key] Conservation of momentum
> With no outside push, **total $p$ before $=$ total $p$ after**. Always. In every kind of collision.

![[collisions.svg|Momentum is kept in both. Kinetic energy only in the elastic one.]]

> [!question] Fill in the gaps
> Elastic: kinetic energy is ______ . Inelastic: some is ______ . Sticking together loses the ______ .

> [!answer]- Check
> **kept**; **lost** (to heat, sound and dents); **most**

**Example 1 (worked).** A 1000 kg car at 20 m/s hits a parked 1500 kg car, and they stick.

$20{,}000 = 2500v \to v =$ **8.0 m/s**

> [!question] Example 2
> How much kinetic energy was lost there?

> [!answer]- Check
> $200{,}000 - \frac{1}{2}(2500)(64) = 200{,}000 - 80{,}000 =$ **120,000 J**

> [!question] Example 3
> A 2.0 kg cart going right at 3.0 m/s hits a 1.0 kg cart going left at 3.0 m/s. Afterward the 2.0 kg cart goes left at 1.0 m/s. Find the other's velocity. Was it elastic?

> [!answer]- Check
> $6 - 3 = -2 + v \to$ **5.0 m/s to the right**. $K$ before: $9 + 4.5 = 13.5$ J. After: $1 + 12.5 = 13.5$ J. **Elastic.**

## Center of mass

The center of mass is the average position, with heavier parts counting more. Forces *inside* a group come in equal and opposite pairs, so they can't move it. A firework bursts into a hundred pieces, and the middle of them all follows the same curve as if nothing had happened.

> [!question] Fill in the gap
> $x_{\text{cm}} = \frac{m_{1}x_{1} + m_{2}x_{2}}{m_{1} + m_{2}}$. With no outside force, its velocity ______ , whatever happens inside.

> [!answer]- Check
> **never changes**

> [!question] Example 4
> A 60 kg person walks 2.0 m along a 120 kg raft on still water. How far does the raft move?

> [!answer]- Check
> The center of mass stays put. The raft goes back $d$ while the person goes forward $2 - d$: $60(2 - d) = 120d \to$ **0.67 m**

> [!question] Example 5. Two stages
> A 0.010 kg bullet at 400 m/s sticks in a 1.99 kg block hanging on strings. How high does it swing?

> [!hint]- Which law for which stage?
> The crash: momentum. The swing: energy.

> [!answer]- Check
> $4.0 = 2.0V \to V = 2.0$ m/s. Then $h = \frac{V^{2}}{2g} =$ **0.20 m**

## More practice

> [!question] 1.
> A 2.0 kg cart at 6.0 m/s hits a 1.0 kg cart at rest, and they stick. Find the speed, and the energy lost.

> [!answer]- Check
> $\frac{12}{3.0} =$ **4.0 m/s**. $36 - 24 =$ **12 J**

> [!question] 2.
> In an inelastic collision with no outside forces, what's conserved?
> a) momentum
> b) both
> c) kinetic energy
> d) neither

> [!answer]- Check
> **a) momentum.** Some kinetic energy goes into heat, sound and bending. Momentum has nowhere to go.

> [!question] 3.
> A 50 kg skater and a 75 kg skater push off from rest. The first moves at 3.0 m/s. Find the other's speed.

> [!answer]- Check
> $50(3.0) = 75v$: **2.0 m/s**, the other way. The total is still zero.
=== Unit 4 Momentum/Examples, Step by Step
Two questions decide everything: **is there a net outside force?** (No: momentum is kept.) **Do they bounce perfectly?** (Only then is kinetic energy kept as well.)

## 1. A force that changes

![[jl-impulse-area.jpg|Impulse is the area. Cut it into shapes you know.]]

> This force acts on a 2.0 kg cart that's first moving *backward* at 4.0 m/s. How fast is it going at 5 s?

- Area: rectangle 12, triangle $\frac{1}{2}(3)(6) = 9$. Together **21 N·s**
- $\Delta v = \frac{21}{2.0} = 10.5$ m/s, so $v = -4.0 + 10.5 =$ **+6.5 m/s**

## 2. Why an airbag helps

![[jl-airbag.jpg|The same change of momentum, spread over more time]]

> In a crash your 5.0 kg head goes from 15 m/s to 0. Find the force if it takes (a) 0.005 s, on the dashboard (b) 0.15 s, in an airbag.

- Both times the change is $5.0(15) = 75$ N·s. It *has* to happen.
- (a) $\frac{75}{0.005} =$ **15,000 N**. (b) $\frac{75}{0.15} =$ **500 N**

> [!why] Why doesn't the airbag make the impulse smaller?
> You were moving, and then you're not. Nothing can change that. The only thing we can choose is how *long* it takes, and thirty times longer means a thirtieth of the force.

## 3. A bullet in a hanging block

![[jl-ballistic.jpg|Two different steps, with two different laws]]

> A 0.020 kg bullet at 300 m/s sticks in a 1.98 kg block hanging from a string. How high does it swing?

- **Step 1, the hit.** Sticky, so only momentum is kept: $0.020(300) = 2.00v \to v = 3.0$ m/s
- **Step 2, the swing.** No more friction, so energy is kept: $\frac{1}{2}v^2 = gh \to h = \frac{9.0}{20} =$ **0.45 m**

> [!mistake] One step doesn't work
> "$\frac{1}{2}(0.020)(300)^2 = 2.00(10)h$" gives 45 meters! The bullet had 900 J, and only **9 J** is left after the hit. The rest went into heat and splinters.

## 4. Walking in a canoe

![[jl-canoe.jpg|The person goes one way, the canoe goes the other]]

> A 60 kg person walks from one end of a 4.0 m, 240 kg canoe to the other. How far does the canoe move?

- Nothing outside pushes sideways, so the **center of mass stays put**
- Say the canoe goes back $d$. The person then goes forward $4.0 - d$ over the water.
- $60(4.0 - d) = 240d \to 240 = 300d \to$ **$d = 0.80$ m**, a fifth of its length

## 5. In two directions

> A 2.0 kg puck going east at 3.0 m/s hits a 1.0 kg puck going north at 8.0 m/s, and they stick. Find their velocity.

- East: $6.0 = 3.0v_x \to 2.0$ m/s. North: $8.0 = 3.0v_y \to 2.7$ m/s
- $v = \sqrt{2.0^2 + 2.67^2} =$ **3.3 m/s**, at $\tan^{-1}\left(\frac{8.0}{6.0}\right) =$ **$53^\circ$ north of east**

> [!question] Your turn
> A 50 kg skater at rest throws a 2.0 kg ball at 10 m/s. How fast does the skater move, and which way?

> [!answer]- Check
> The total stays 0: $50v = -2.0(10) \to$ **0.40 m/s, backward**
=== Unit 4 Momentum/Practice
> [!question] 1.
> A 0.50 kg ball hits the floor at 6.0 m/s and leaves at 4.0 m/s. It touches for 0.020 s. Find the average net force.

> [!answer]- Check
> $\frac{0.5(10)}{0.02} =$ **250 N**, upward

> [!question] 2.
> A 70 kg astronaut throws a 2.0 kg wrench at 7.0 m/s. What happens to the astronaut?

> [!answer]- Check
> They drift the other way at $\frac{14}{70} =$ **0.20 m/s**

> [!question] 3.
> A 3.0 kg cart at 4.0 m/s catches and sticks to a 1.0 kg cart going the same way at 2.0 m/s. Find the final speed.

> [!answer]- Check
> $\frac{14}{4} =$ **3.5 m/s**

> [!question] 4.
> Two cars with equal and opposite momentum crash and stop. Where did the momentum go? The energy?

> [!answer]- Check
> The momentum was **zero** all along (it has direction). The energy became **heat, sound and bent metal**.

> [!question] 5.
> Snow falls straight down into a rolling open wagon. What happens to its speed?

> [!answer]- Check
> **It slows.** The mass grows, and the sideways momentum stays the same.

> [!question] 6.
> A force graph is a triangle, 0.10 s wide and 200 N high. What impulse does it give?

> [!answer]- Check
> $\frac{1}{2}(0.1)(200) =$ **10 N·s**

> [!question] 7. Explain
> An airbag doesn't change how much your momentum changes. So how does it help?

> [!answer]- Check
> It makes the change take **longer**, and spreads the force out, so the force on any part of you is smaller.
=== Unit 4 Momentum/Quiz, 11 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> A 2.0 kg block at 5.0 m/s hits a 3.0 kg block at rest. They stick, then slide across a floor with $\mu= 0.20$.
> (a) Find their speed right after. (b) How far do they slide?

> [!answer]- Solutions
> (a) 1 point: momentum is kept. 1 point: **2.0 m/s**
> (b) 1 point: energy or force after the crash. 1 point: $\frac{1}{2}v^{2} = \mu gd$. 1 point: **1.0 m**

> [!question] 2. (3 points)
> A cart hits a wall and bounces back at half its speed. Compare the impulse with what it would be if the cart had just stopped.

> [!answer]- Solutions
> 1 point: stopping needs $mv$. 1 point: bouncing needs $mv + \frac{1}{2}mv$. 1 point: **1.5 times as much**

> [!question] 3. (3 points)
> "In the crash of question 1, momentum was conserved, so kinetic energy was too." Is that right? Explain, with numbers.

> [!answer]- Solutions
> 1 point: **no**. 1 point: 25 J before and 10 J after. 1 point: sticking together is inelastic: 15 J became heat and dents

**10 or 11:** go on. **7 to 9:** redo what you missed tomorrow. **Under 7:** always write a + direction first, and give every velocity its sign.
=== Unit 4 Momentum/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Which has the most momentum?
   a) A 70 kg runner at 8 m/s
   b) A 20,000 kg truck at rest
   c) A 0.010 kg bullet at 400 m/s
   d) A 1000 kg car at 5 m/s

> [!answer]- Check
> **d) A 1000 kg car at 5 m/s.** 5000 kg·m/s, against 4, 560 and 0.

2. A 0.20 kg ball hits a wall at 10 m/s and bounces back at 8 m/s. The size of its change of momentum is
   a) 0.40 N·s
   b) 1.6 N·s
   c) 2.0 N·s
   d) 3.6 N·s

> [!answer]- Check
> **d) 3.6 N·s.** The directions are opposite, so the change of velocity is 18 m/s.

3. An egg dropped on a pillow doesn't break, but on the floor it does. On the pillow
   a) the same impulse takes longer, so the force is smaller
   b) the egg lands more slowly
   c) the impulse is smaller
   d) the change of momentum is smaller

> [!answer]- Check
> **a) the same impulse takes longer, so the force is smaller.** $\Delta p$ is the same both times. Only the time differs.

4. In which collision is kinetic energy kept?
   a) Only when they stick together
   b) Only when one starts at rest
   c) Only in an elastic one
   d) In every collision

> [!answer]- Check
> **c) Only in an elastic one.** Momentum is kept in all of them.

5. A 3.0 kg cart at 4.0 m/s hits a 1.0 kg cart at rest, and they stick. Their speed is
   a) 1.0 m/s
   b) 2.0 m/s
   c) 3.0 m/s
   d) 4.0 m/s

> [!answer]- Check
> **c) 3.0 m/s.** $12 = 4.0v$.

6. How much kinetic energy is lost there?
   a) 24 J
   b) 6.0 J
   c) 0
   d) 18 J

> [!answer]- Check
> **b) 6.0 J.** 24 J before and $\frac{1}{2}(4.0)(9.0) = 18$ J after.

7. A 60 kg and a 40 kg skater push apart from rest. The 40 kg one moves at 3.0 m/s. The other moves at
   a) 1.2 m/s
   b) 2.0 m/s
   c) 3.0 m/s
   d) 4.5 m/s

> [!answer]- Check
> **b) 2.0 m/s.** The momenta must be equal: $40(3.0) = 60v$.

8. A shell flying through the air explodes. Its pieces' center of mass
   a) keeps following the same path
   b) stops
   c) moves in the direction of the biggest piece
   d) falls straight down

> [!answer]- Check
> **a) keeps following the same path.** Only gravity acts from outside. The explosion's forces are inside.

9. Which *must* be true for a system's momentum to stay the same?
   a) The net outside force is zero
   b) The collision is elastic
   c) All the masses are equal
   d) There's no friction inside the system

> [!answer]- Check
> **a) The net outside force is zero.** Inside forces come in pairs that cancel.

10. Two carts of the same mass move toward each other at the same speed and stick. Afterward
   a) the energy is unchanged
   b) they're at rest
   c) they move at half the speed
   d) they move at the same speed

> [!answer]- Check
> **b) they're at rest.** The total momentum was zero.

## Free response, 7 points

Cart A (2.0 kg) moves at 6.0 m/s toward cart B (4.0 kg), which is at rest on a smooth track. Afterward A moves *backward* at 2.0 m/s. (a) Find B's velocity. (b) Is the collision elastic? Show it. (c) It lasted 0.050 s. Find the average force on B. (d) How does the force on A compare with the force on B? And their *changes of velocity*?

## Solution

> [!answer]- Free response, scored
> **(a)** $2.0(6.0) = 2.0(-2.0) + 4.0v$ **[1]** $\to$ **4.0 m/s forward** **[1]**
> **(b)** Before: 36 J. After: $4.0 + 32 = 36$ J **[1]**: **yes** **[1]**
> **(c)** $F = \frac{4.0(4.0)}{0.050} =$ **320 N** **[1]**
> **(d)** The forces are **equal and opposite** **[1]**. A's velocity changes by 8.0 m/s and B's by 4.0, because A has half the mass **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 5 Torque/Notes 1, Rotational Motion
> [!question] Warm up
> Two children ride a merry-go-round, one near the middle, one at the edge. Who goes around more often? Who moves faster?

> [!answer]- Check
> They go around **equally** often, the same $\omega$. The one at the **edge** moves faster.

On a turning wheel, every point goes through the same **angle** in the same time, but the points farther out travel a longer *way*. So describe the turning by its angle, and you get one number for the whole wheel. Everything you learned about straight motion works again, with angles in place of distances.

> [!key] Each straight-line idea has a twin

| Straight | Turning | Link |
|---|---|---|
| $x$ | $\theta$ (radians) | $x = r\theta$ |
| $v$ | $\omega$ | $v = r\omega$ |
| a | $\alpha$ | $a = r\alpha$ |
| m | I | |
| $F$ | $\tau$ | $\tau= rF \sin\theta$ |
| $\sum F = ma$ | $\sum\tau= I\alpha$ | |
| $p = mv$ | $L = I\omega$ | |
| $\frac{1}{2}mv^{2}$ | $\frac{1}{2}I\omega^{2}$ | |

So the same equations work: $\omega= \omega_{0} + \alpha t$, $\theta= \omega_{0}t + \frac{1}{2}\alpha t^{2}$, $\omega^{2} = \omega_{0}^{2} + 2\alpha\theta$

**Example 1 (worked).** A fan goes from rest to 30 rad/s in 5.0 s.

- $\alpha= \frac{30}{5} =$ **6.0 rad/s²**
- $\theta= \frac{1}{2}(6)(25) = 75$ rad, and $\frac{75}{2\pi} =$ **12 turns**

> [!question] Example 2
> A wheel at 20 rad/s stops after turning 50 rad. Find $\alpha$, and how long it took.

> [!answer]- Check
> $0 = 400 + 2\alpha(50) \to$ **$-4.0$ rad/s²**. $t =$ **5.0 s**

## Rotational inertia

## Why it matters *where* the mass is

When something turns, its parts don't all move equally fast. A bit of mass at the rim goes around a big circle, one near the axis a tiny one. The bit twice as far out moves **twice as fast**, so it has **four times** the kinetic energy. Add up $\frac{1}{2}mv^{2}$ for all the bits, with $v = r\omega$, and you get $\frac{1}{2}\left(\sum mr^{2}\right)\omega^{2}$. The part in the bracket is the **rotational inertia**, I.

So I asks: how much mass, and how *far out*? That's why the distance is squared.

> [!question] Feel it
> Hold a broom in the middle and twist it back and forth. Then hold it near one end and do it again.

> [!answer]- Check
> The second is much harder, though it's the same broom. More of its mass is **far from your hand**.

> [!question] Fill in the gap
> I tells you how hard it is to change an object's spin. It depends on the mass and on how far the mass is from the ______ . $I = \sum mr^{2}$.

> [!answer]- Check
> **axis**

> [!question] Example 3
> A hoop and a disk have the same mass and radius. Which is harder to spin up?

> [!answer]- Check
> **The hoop.** All of its mass is at the edge.

> [!question] Example 4
> Two 1.0 kg balls sit at the ends of a light 2.0 m rod. Find I about the middle, and about one end.

> [!answer]- Check
> Middle: $1 + 1 =$ **2.0 kg·m²**. End: $1(2^{2}) =$ **4.0 kg·m²**

## More practice

> [!question] 1.
> A wheel goes from rest to 12 rad/s in 4.0 s. Find its angular acceleration, and how many times it turns.

> [!answer]- Check
> $\frac{12}{4.0} =$ **3.0 rad/s²**. $\frac{1}{2}(3.0)(4.0)^2 = 24$ rad $=$ **3.8 turns**

> [!question] 2.
> Two children sit on a merry-go-round, one twice as far out as the other. The outer one has
> a) twice the speed and the same angular speed
> b) the same speed
> c) twice the angular speed
> d) half the speed

> [!answer]- Check
> **a) twice the speed and the same angular speed.** They go round together, but the outer one has twice as far to go: $v = r\omega$.

> [!question] 3.
> A point 0.20 m from the center moves at 3.0 m/s. Find $\omega$ and its centripetal acceleration.

> [!answer]- Check
> $\frac{3.0}{0.20} =$ **15 rad/s**. $\frac{3.0^2}{0.20} =$ **45 m/s²**
=== Unit 5 Torque/Notes 2, Torque and Balance
> [!question] Warm up
> A bolt won't turn. Why does a longer wrench help?

> [!answer]- Check
> The same push acts farther from the bolt, so it makes a bigger **torque**.

## Why a long wrench is easier

Push a door near the hinge, and it hardly moves. Push at the handle, and it swings easily. The work tells you why. To turn the door by the same angle, your hand at the handle travels farther. The same work with more distance needs **less force**. So the farther out you push, the more turning you get from each newton.

And only the part of your push that points *along the circle* does anything. Push straight toward the hinge, and you'd only bend the door. That's the $\sin\theta$.

![[torque.svg|Only the part of the force at a right angle to the arm turns it]]

> [!question] Fill in the gaps
> Torque is biggest when the force is ______ to the arm. A force pointing straight at the axis gives ______ torque.

> [!answer]- Check
> **at a right angle**; **no**

> [!key] Balance
> $\sum\tau= 0$ around **any** point you like, and $\sum F = 0$
> Choose the point where a force you *don't* know acts. It drops out.

> [!why] Why may you choose any point as the pivot?
> If something isn't turning, it isn't turning around *any* point. So the torques add up to zero wherever you measure from. Pick a point where an unknown force acts: its arm is 0, so it drops out of the equation.

**Example 1 (worked).** A 30 kg child sits 2.0 m from a seesaw's middle. Where should a 40 kg child sit?

$300(2.0) = 400d \to d =$ **1.5 m**, on the other side

> [!question] Example 2
> A 4.0 m, 100 N plank rests on supports at both ends. A 600 N person stands 1.0 m from the left. Find both supports' forces.

> [!answer]- Check
> Around the left end: $4F_{\text{R}} = 100(2) + 600(1) \to F_{\text{R}} =$ **200 N**. Then $F_{\text{L}} = 700 - 200 =$ **500 N**

## When it isn't balanced

> [!question] Example 3
> A bucket hangs from a rope around a heavy wheel. It's let go. Is the tension equal to, more than or less than the bucket's weight?

> [!answer]- Check
> **Less.** The bucket speeds up downward. And the tension isn't zero, because it's making the wheel turn.

> [!question] Example 4
> A 2.0 kg bucket hangs from a disk wheel ($M = 4.0$ kg, $I = \frac{1}{2}MR^{2}$). Find its acceleration.

> [!hint]- Two equations
> Bucket: $mg - T = ma$. Wheel: $TR = \frac{1}{2}MR^{2}\left(\frac{a}{R}\right)$, so $T = \frac{1}{2}Ma$.

> [!answer]- Check
> $a = \frac{mg}{m + \dfrac{1}{2}M} = \frac{20}{4} =$ **5.0 m/s²**

> [!mistake] What's wrong?
> "The net force on the plank is zero, so it can't be turning faster and faster."

> [!answer]- Check
> Two equal and opposite forces at *different places* add up to zero, but still turn it. You need **$\sum\tau= 0$ as well**.

## More practice

> [!question] 1.
> You push on a door with 20 N, 0.80 m from the hinge, at a right angle. Find the torque. And at 30° to the door?

> [!answer]- Check
> **16 N·m**. $16\sin30° =$ **8.0 N·m**

> [!question] 2.
> A 30 kg child sits 2.0 m from the middle of a seesaw. Where does a 40 kg child have to sit?
> a) 2.0 m
> b) 1.0 m
> c) 1.5 m from the middle
> d) 2.7 m

> [!answer]- Check
> **c) 1.5 m from the middle.** $30(2.0) = 40x$. The $g$ cancels.

> [!question] 3.
> A torque of 6.0 N·m acts on a disk with $I = 0.50$ kg·m². Find its angular speed after 2.0 s, from rest.

> [!answer]- Check
> $\alpha = \frac{6.0}{0.50} = 12$ rad/s²: **24 rad/s**
=== Unit 5 Torque/Examples, Step by Step
For anything that turns, first mark the **pivot**. Then for each force ask: *how far, and at what angle?*

## 1. Where to push

![[jl-door.jpg|The same push, three different results]]

> You push a door 0.90 m wide with 12 N at its edge, at a right angle. The door's mass is 20 kg. What's its angular acceleration? ($I = \frac{1}{3}ML^2$)

- Torque: $12(0.90) = 10.8$ N·m
- $I = \frac{1}{3}(20)(0.90)^2 = 5.4$ kg·m²
- $\alpha = \frac{10.8}{5.4} =$ **2.0 rad/s²**

> [!why] Why does pushing at the hinge do nothing?
> At the hinge your push only presses on the pin, and the pin presses back. To turn the door, your hand has to *travel*. The further out you push, the longer the path your hand takes for the same swing, so the easier it is.

## 2. Not at a right angle

> A force of 40 N acts at the end of a 0.25 m wrench, $30^\circ$ away from the line of the handle. Find the torque.

- Only the part *across* the handle turns it: $40 \sin30^\circ = 20$ N
- $20(0.25) =$ **5.0 N·m**. Pulling straight along the handle would give nothing.

## 3. A sign on a strut

![[jl-strut.png|A strut held by a cable. The triangle is 3-4-5.]]

> The strut is even, 4.0 m long and weighs 60 N. A 300 N load hangs at its end. Find the cable's tension, and the wall's push.

- **Pivot at the wall**, so that the wall's unknown forces have no torque
- The cable pulls up with $\frac{3}{5}T$ at 4.0 m: $\frac{3}{5}T(4.0) = 300(4.0) + 60(2.0)$
- $2.4T = 1320 \to$ **$T = 550$ N**
- Sideways: the wall pushes out with $\frac{4}{5}(550) =$ **440 N**
- Up and down: $\frac{3}{5}(550) = 330$, and the loads are 360, so the wall adds **30 N upward**

> [!why] Why is the tension bigger than the weight it holds?
> Only three fifths of it pulls *up*. The rest pulls the strut into the wall. The flatter the cable, the more is wasted, and the harder it has to pull.

## 4. Speeding up a wheel

> A wheel goes from 10 to 30 rad/s in 4.0 s. How many turns does it make?

- It's the bus problem again, with new letters: $\Delta\theta = \frac{10 + 30}{2}(4.0) = 80$ rad
- $\frac{80}{2\pi} =$ **13 turns**

## 5. The same mass, different shapes

![[jl-inertia.png|How far out the mass sits decides everything]]

> [!question] Your turn
> A ring, a solid disk and a solid ball have the same mass and radius, and you give each the same torque. Rank their angular accelerations. Why?

> [!answer]- Check
> **Ball, disk, ring.** $I$ is $\frac{2}{5}$, $\frac{1}{2}$ and 1 times $mr^2$. The ball keeps most of its mass near the axis. The ring has all of it at the edge, where it must move fastest, so it's the hardest to get going.
=== Unit 5 Torque/Practice
> [!question] 1.
> A wheel of radius 0.30 m turns at 10 rad/s. How fast is a point on its rim?

> [!answer]- Check
> **3.0 m/s**

> [!question] 2.
> You push a door 0.80 m from the hinge with 20 N, at $30^{\circ}$ to the door. Find the torque.

> [!answer]- Check
> $0.8(20)\left(\frac{1}{2}\right) =$ **8.0 N·m**

> [!question] 3.
> A torque of 6.0 N·m acts on a wheel with $I = 2.0$ kg·m², from rest. How fast is it turning after 4.0 s?

> [!answer]- Check
> $\alpha= 3$, so **12 rad/s**

> [!question] 4.
> A meter stick balances at the 40 cm mark with a 0.10 kg mass at the 10 cm mark. Find the stick's mass.

> [!answer]- Check
> $0.10(30) = m(10) \to$ **0.30 kg**

> [!question] 5.
> A tightrope walker carries a long pole. How does it help?

> [!answer]- Check
> It has a big **I**, so any torque gives a small $\alpha$. They tip slowly, and have time to correct it.

> [!question] 6.
> Same force, same place, but on a wheel with twice the mass and twice the radius (both hoops, pushed at the rim). How does $\alpha$ compare?

> [!answer]- Check
> $\tau$ is 2 times, I is $2(2^{2}) = 8$ times: $\alpha$ is **a quarter**

> [!question] 7. Explain
> Why do you lean forward to stand up from a chair?

> [!answer]- Check
> Your center of mass has to be **over your feet**. Otherwise gravity's torque tips you back.
=== Unit 5 Torque/Quiz, 11 Points
**20 minutes. Notes closed.**

> [!question] 1. (4 points)
> A 3.0 m, 60 N beam sticks out from a wall on a hinge. A vertical rope holds its far end. A 90 N lamp hangs 2.0 m from the wall. Find the tension.

> [!answer]- Solutions
> 1 point: torques around the hinge. 1 point: 60(1.5) and 90(2). 1 point: $T(3) = 270$. 1 point: **90 N**

> [!question] 2. (4 points)
> A disk ($M = 2.0$ kg, $R = 0.50$ m, $I = \frac{1}{2}MR^{2}$) is pulled by a string at its rim with 5.0 N, from rest. Find $\alpha$, and $\omega$ after 3.0 s.

> [!answer]- Solutions
> 1 point: $\tau= 2.5$ N·m. 1 point: $I = 0.25$ kg·m². 1 point: **10 rad/s²**. 1 point: **30 rad/s**

> [!question] 3. (3 points)
> The string in question 2 is replaced by a hanging 5.0 N weight. Is $\alpha$ bigger, smaller or the same? Explain.

> [!answer]- Solutions
> 1 point: **smaller**. 1 point: the weight speeds up downward. 1 point: so the string's tension is less than 5.0 N

**10 or 11:** go on. **7 to 9:** redo what you missed tomorrow. **Under 7:** for every problem, mark the axis first, then draw each arm.
=== Unit 5 Torque/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A wheel turns at 20 rad/s. A point 0.30 m from the center moves at
   a) 0.60 m/s
   b) 6.0 m/s
   c) 20 m/s
   d) 67 m/s

> [!answer]- Check
> **b) 6.0 m/s.** $v = r\omega$.

2. Two children sit on a merry-go-round, one twice as far out. Compare them.
   a) The same $v$
   b) The same $\omega$, and the outer one has twice the $v$
   c) The inner one has twice the $v$
   d) The outer one has twice the $\omega$

> [!answer]- Check
> **b) The same $\omega$, and the outer one has twice the $v$.** They turn together, but the outer one travels a bigger circle.

3. A wheel speeds up from rest at 2.0 rad/s² for 5.0 s. Through what angle does it turn?
   a) 10 rad
   b) 20 rad
   c) 25 rad
   d) 50 rad

> [!answer]- Check
> **c) 25 rad.** $\frac{1}{2}(2.0)(25)$.

4. The same force acts on a door. Where does it make the biggest torque?
   a) At the hinge, at a right angle
   b) In the middle, at a right angle
   c) At the edge, at a right angle
   d) At the edge, pointing at the hinge

> [!answer]- Check
> **c) At the edge, at a right angle.** Far out *and* square on.

5. A 30 kg child sits 2.0 m from the middle of a seesaw. Where must a 40 kg child sit?
   a) 2.7 m
   b) 1.5 m from the middle
   c) 1.0 m
   d) 2.0 m

> [!answer]- Check
> **b) 1.5 m from the middle.** $30(2.0) = 40x$.

6. Which has the biggest rotational inertia, for the same mass and radius?
   a) A solid ball
   b) A hoop
   c) A solid disk
   d) They're all equal

> [!answer]- Check
> **b) A hoop.** All of its mass is at the edge.

7. A net torque of 12 N·m acts on a wheel with $I = 4.0$ kg·m². Its angular acceleration is
   a) 0.33 rad/s²
   b) 3.0 rad/s²
   c) 8.0 rad/s²
   d) 48 rad/s²

> [!answer]- Check
> **b) 3.0 rad/s².** $\alpha = \frac{\tau}{I}$.

8. An object is balanced and at rest. Which must be zero?
   a) Both the net force and the net torque
   b) All the forces on it
   c) Only the net torque
   d) Only the net force

> [!answer]- Check
> **a) Both the net force and the net torque.** Otherwise it would start to move, or to turn.

9. You add a 2.0 kg lump 0.50 m from the axis of a wheel. $I$ grows by
   a) 0.25 kg·m²
   b) 0.50 kg·m²
   c) 1.0 kg·m²
   d) 2.0 kg·m²

> [!answer]- Check
> **b) 0.50 kg·m².** $mr^2 = 2.0(0.25)$.

10. A bucket hangs from a string around a heavy wheel, and falls. The tension is
   a) equal to the bucket's weight
   b) less than the bucket's weight
   c) zero
   d) more than the bucket's weight

> [!answer]- Check
> **b) less than the bucket's weight.** The bucket speeds up downward, so its weight must win.

## Free response, 7 points

A uniform beam, 6.0 m long and 200 N, rests on supports at its left end and 4.0 m from the left end. (a) Find the force of each support. (b) A 100 N child walks toward the free right end. How far from the left end can the child go before the beam tips? (c) Which support's force becomes zero then? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** Around the left end: $F_R(4.0) = 200(3.0)$ **[1]** $\to$ **150 N** **[1]**, so the left one gives **50 N** **[1]**
> **(b)** Tipping happens around the right support: $200(1.0) = 100d$ **[1]** $\to d = 2.0$ m past it, which is **6.0 m**, the very end **[1]**
> **(c)** The **left** one **[1]**, because the beam is just about to lift off it, so it no longer presses there **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 6 Rotating Energy and Momentum/Notes 1, Rolling
> [!question] Warm up
> A ball rolls down a hill, and an identical ball slides down an icy one. Same height. Which is faster at the bottom?

> [!answer]- Check
> **The sliding one.** The rolling ball spends some energy on spinning.

> [!key] Rolling without slipping
> **$v = R\omega$**, and $K = \frac{1}{2}mv^{2} + \frac{1}{2}I\omega^{2}$

## Why the ball beats the hoop

At the top, both have the same energy: $mgh$. At the bottom it has been split in two: moving forward, and spinning. A hoop has all its mass at the rim, so spinning costs it a lot, and less is left for moving forward. A solid ball has much of its mass near the middle, so spinning is cheap.

Notice that size and mass don't come into it. A marble and a bowling ball tie.

![[rolling.svg|Same height, same mass: the shape decides who wins]]

> [!question] Fill in the gap
> In a rolling race, neither mass nor size matters. The winner has its mass closest to the ______ .

> [!answer]- Check
> **middle**. Solid ball, then disk, then hoop.

**Example 1 (worked).** A solid disk $\left(I = \frac{1}{2}MR^{2}\right)$ rolls from rest down 1.2 m.

- $Mgh = \frac{1}{2}Mv^{2} + \frac{1}{2}\left(\frac{1}{2}MR^{2}\right)\left(\frac{v}{R}\right)^{2} = \frac{3}{4}Mv^{2}$
- $v = \sqrt{\frac{4gh}{3}} = \sqrt{16} =$ **4.0 m/s**

> [!question] Example 2
> Friction acts on a ball rolling without slipping. Does it take energy away? What does it do?

> [!answer]- Check
> **It takes none.** The touching point isn't sliding. It gives the **torque** that makes the ball spin.

> [!question] Example 3
> A hoop and a ball roll *up* a hill, starting at the same speed. Which goes higher?

> [!answer]- Check
> **The hoop.** At the same speed it has more energy, because more of its mass is spinning fast.

## More practice

> [!question] 1.
> A solid ball ($I = \frac{2}{5}mr^2$) rolls from a height of 0.70 m. Find its speed at the bottom.

> [!answer]- Check
> $mgh = \frac{1}{2}mv^2 + \frac{1}{5}mv^2 = \frac{7}{10}mv^2$. $v = \sqrt{\frac{10(10)(0.70)}{7}} =$ **3.2 m/s**

> [!question] 2.
> A hoop and a disk with the same mass and radius roll down a ramp. First to arrive is
> a) both together
> b) the hoop
> c) the disk
> d) it depends on the mass

> [!answer]- Check
> **c) the disk.** The hoop has all its mass at the edge, so more of its energy goes into spinning, and less into moving.

> [!question] 3.
> Would a *sliding* block (no friction) beat both?

> [!answer]- Check
> **Yes.** It puts nothing into spinning: all of $mgh$ goes into moving.
=== Unit 6 Rotating Energy and Momentum/Notes 2, Angular Momentum
> [!question] Warm up
> You sit on a spinning stool with weights in your outstretched hands, and pull them in. What happens?

> [!answer]- Check
> You spin **faster**.

![[skater.jpg|Arms in: smaller I, bigger ω]]

## Why the skater speeds up

Pulling in your arms, you don't touch anything outside. So there's no torque, and $L = I\omega$ can't change. I gets smaller, because your arms' mass is now closer to the axis. So $\omega$ must grow.

If that feels like a trick, look at one hand. It's moving around at some speed, and you pull it *inward*. A pull toward the middle, on something that's spiraling in, points partly **along its motion**, so it speeds the hand up. That's work done by your muscles. It's why $K$ goes up while $L$ stays the same.

> [!key] Angular momentum
> A spinning object: **$L = I\omega$**. A moving object: **$L = mvr$** ($r$ is the closest distance to the axis).
> It's kept when there's no outside **torque**.

**Example 1 (worked).** A skater pulls in and halves their I.

- $I\omega$ stays the same, so $\omega$ **doubles**
- $K = \frac{1}{2}I\omega^{2}$: half of I, times 4: $K$ **doubles** too

> [!question] Think
> Where does the extra kinetic energy come from?

> [!answer]- Check
> From the skater's **muscles**, doing work to pull their arms in.

> [!question] Example 2
> A 100 kg disk ($R = 2.0$ m, $I = \frac{1}{2}MR^{2}$) turns at 3.0 rad/s. A 50 kg child drops onto its rim. Find the new $\omega$.

> [!answer]- Check
> $200(3) = (200 + 50(4))\omega\to$ **1.5 rad/s**

> [!question] Example 3
> A comet passes the Sun. Where is it fastest, and why?

> [!answer]- Check
> **At its closest.** Gravity points at the Sun, so it makes no torque, and mvr stays the same. Small $r$, big $v$.

> [!question] Example 4
> A child runs at a merry-go-round at rest and jumps onto its edge. Is *linear* momentum kept? Angular?

> [!answer]- Check
> Not linear: the axle pushes on it. **Angular, yes**: the axle's push has no torque about itself. $L$ before is the child's mvr.

## More practice

> [!question] 1.
> A skater spins at 2.0 rev/s with $I = 4.0$ kg·m², and pulls in to 1.6. Find the new rate.

> [!answer]- Check
> $\frac{4.0(2.0)}{1.6} =$ **5.0 rev/s**

> [!question] 2.
> In doing so, the skater's rotational kinetic energy
> a) goes down
> b) becomes zero
> c) stays the same
> d) goes up

> [!answer]- Check
> **d) goes up.** It's $\frac{L^2}{2I}$, with the same $L$ and a smaller $I$. The extra comes from the muscles pulling in.

> [!question] 3.
> A 20 kg child runs at 3.0 m/s and jumps onto the edge of a still merry-go-round, $r = 2.0$ m, $I = 160$ kg·m². Find $\omega$.

> [!answer]- Check
> $L = 20(3.0)(2.0) = 120$. $I_{total} = 160 + 20(2.0)^2 = 240$. **0.50 rad/s**
=== Unit 6 Rotating Energy and Momentum/Examples, Step by Step
Rolling things have **two** kinds of motion energy. Spinning things with no outside torque keep their **angular momentum**.

## 1. Pulling your arms in

![[jl-skater.jpg|The same skater, with the mass nearer the axis]]

> A skater turns at 2.0 rad/s with $I = 4.0$ kg·m². Then the arms come in, and $I = 1.6$. (a) How fast now? (b) What happened to the kinetic energy?

- (a) $4.0(2.0) = 1.6\omega \to$ **5.0 rad/s**
- (b) Before: $\frac{1}{2}(4.0)(2.0)^2 = 8.0$ J. After: $\frac{1}{2}(1.6)(5.0)^2 =$ **20 J**

> [!why] Where did the extra 12 J come from?
> From the skater's **muscles**. Hands moving in a circle want to go straight, so you have to *pull* them in. That's a force through a distance: work.

## 2. Down a hill

> A solid ball rolls from rest down a hill 1.4 m high. How fast is it at the bottom? ($I = \frac{2}{5}mr^2$)

- $mgh = \frac{1}{2}mv^2 + \frac{1}{2}\left(\frac{2}{5}mr^2\right)\left(\frac{v}{r}\right)^2 = \frac{7}{10}mv^2$
- The mass and radius cancel: $v = \sqrt{\frac{10gh}{7}} = \sqrt{20} =$ **4.5 m/s**
- A sliding block without friction would reach 5.3 m/s. The ball had to share.

## 3. A yo-yo

> A yo-yo is a disk ($I = \frac{1}{2}mr^2$) with string around it. You hold the end and let it drop. Find its acceleration.

- Down: $mg - T = ma$. Turning: $Tr = \frac{1}{2}mr^2\left(\frac{a}{r}\right) \to T = \frac{1}{2}ma$
- Put one into the other: $mg = \frac{3}{2}ma \to a = \frac{2}{3}g =$ **6.7 m/s²**, and $T = \frac{1}{3}mg$

## 4. Clay on a door

> A 0.50 kg lump of clay at 12 m/s hits a door ($I = 5.4$ kg·m²) and sticks, 0.90 m from the hinge. How fast does the door swing?

- Even something moving *straight* has angular momentum around the hinge: $mvr = 0.50(12)(0.90) = 5.4$
- Together: $I = 5.4 + 0.50(0.90)^2 = 5.8$
- $\omega = \frac{5.4}{5.8} =$ **0.93 rad/s**

> [!mistake] Why not ordinary momentum?
> The hinge pushes on the door during the hit, so linear momentum isn't kept. But the hinge is *at the pivot*, so it has no torque.

## 5. Around the Sun

![[jl-orbit-areas.jpg|Near the Sun: short radius, high speed. The two shaded areas are equal.]]

> [!question] Your turn
> A comet moves at 40 km/s when it's 1.0 AU from the Sun. How fast is it at its farthest, 8.0 AU?

> [!answer]- Check
> Gravity points at the Sun, so it has no torque about it: $r_1v_1 = r_2v_2$. $\frac{40(1.0)}{8.0} =$ **5.0 km/s**
=== Unit 6 Rotating Energy and Momentum/Practice
> [!question] 1.
> A wheel with $I = 0.40$ kg·m² is turned from rest by a steady 5.0 N·m through 10 rad. Find $\omega$.

> [!answer]- Check
> $50 = \frac{1}{2}(0.4)\omega^{2} \to$ **15.8 rad/s**

> [!question] 2.
> A star shrinks to $\frac{1}{10}$ of its radius. How does its spin change?

> [!answer]- Check
> I $\propto R^{2}$, so I is 100 times smaller: **100 times faster**

> [!question] 3.
> A torque of 4.0 N·m acts for 3.0 s. How much does $L$ change?

> [!answer]- Check
> **12 kg·m²/$s$**

> [!question] 4.
> Two cans roll down a ramp: one of solid beans, one of thin soup that hardly turns with the can. Which wins?

> [!answer]- Check
> **The soup.** The liquid just slides along without spinning, so less energy goes into rotation.

> [!question] 5.
> You stand on a still, free-turning platform, holding a spinning wheel upright. You flip it over. What happens?

> [!answer]- Check
> You start to **turn**, the way the wheel was spinning at first, so that the total $L$ stays the same.

> [!question] 6.
> A 2.0 kg ball moves at 3.0 m/s and passes 0.50 m from a post. Find its angular momentum about the post.

> [!answer]- Check
> $2(3)(0.5) =$ **3.0 kg·m²/$s$**

> [!question] 7. Explain
> Why does a diver tuck into a ball?

> [!answer]- Check
> Tucking makes I smaller, so $\omega$ gets bigger and they turn more times before the water. They open up again to **slow the spin**.
=== Unit 6 Rotating Energy and Momentum/Quiz, 11 Points
**20 minutes. Notes closed.**

> [!question] 1. (4 points)
> A hoop $(I = MR^{2})$ rolls from rest down a height $h$. Find its speed, and compare it with a block sliding down without friction.

> [!answer]- Solutions
> 1 point: $Mgh = \frac{1}{2}Mv^{2} + \frac{1}{2}I\omega^{2}$. 1 point: $v = R\omega$. 1 point: **$v = \sqrt{gh}$**. 1 point: the block gets $\sqrt{2gh}$, so the hoop is **slower**, by $\sqrt{2}$

> [!question] 2. (4 points)
> A 40 kg child runs at 3.0 m/s along the edge of a still merry-go-round ($I = 320$ kg·m², $R = 2.0$ m) and jumps on. Find $\omega$.

> [!answer]- Solutions
> 1 point: $L$ before $= 40(3)(2) = 240$. 1 point: I after $= 320 + 40(4) = 480$. 1 point: setting them equal. 1 point: **0.50 rad/s**

> [!question] 3. (3 points)
> The child now walks to the middle. What happens to $\omega$, $L$ and $K$?

> [!answer]- Solutions
> 1 point: **$L$ stays**. 1 point: I gets smaller, so **$\omega$ grows**. 1 point: **$K$ grows**, from the child's work

**10 or 11:** go on. **7 to 9:** redo what you missed tomorrow. **Under 7:** for each question ask "is there an outside torque?" If not, $I\omega$ is the same before and after.
=== Unit 6 Rotating Energy and Momentum/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A ball rolls without slipping. Its total kinetic energy is
   a) $mv^2 - I\omega^2$
   b) $\frac{1}{2}mv^2 + \frac{1}{2}I\omega^2$
   c) $\frac{1}{2}I\omega^2$ only
   d) $\frac{1}{2}mv^2$ only

> [!answer]- Check
> **b) $\frac{1}{2}mv^2 + \frac{1}{2}I\omega^2$.** It moves *and* spins.

2. A hoop and a solid ball roll from rest down the same hill. Which reaches the bottom first?
   a) The hoop
   b) The ball
   c) They tie
   d) The heavier one

> [!answer]- Check
> **b) The ball.** Less of its energy goes into spinning. Mass doesn't matter.

3. A skater pulls in both arms, and $I$ becomes a third. The spin becomes
   a) 9 times as fast
   b) 3 times as fast
   c) the same
   d) $\frac{1}{3}$ as fast

> [!answer]- Check
> **b) 3 times as fast.** $I\omega$ stays the same.

4. And the skater's kinetic energy becomes
   a) 3 times as big
   b) $\frac{1}{3}$ as big
   c) the same
   d) 9 times as big

> [!answer]- Check
> **a) 3 times as big.** $\frac{1}{2}(I\omega)\omega$, and only $\omega$ grew. The muscles did the work.

5. A wheel with $I = 0.50$ kg·m² at 8.0 rad/s has angular momentum
   a) 2.0 kg·m²/s
   b) 4.0 kg·m²/s
   c) 16 kg·m²/s
   d) 32 kg·m²/s

> [!answer]- Check
> **b) 4.0 kg·m²/s.** $I\omega$.

6. A torque of 6.0 N·m acts for 2.0 s on a wheel at rest with $I = 3.0$ kg·m². Then $\omega$ is
   a) 1.0 rad/s
   b) 4.0 rad/s
   c) 12 rad/s
   d) 36 rad/s

> [!answer]- Check
> **b) 4.0 rad/s.** $\tau\Delta t = 12 = I\omega$.

7. A planet in an oval orbit is fastest
   a) when it's farthest from the Sun
   b) halfway between
   c) nowhere, its speed is steady
   d) when it's closest to the Sun

> [!answer]- Check
> **d) when it's closest to the Sun.** $rv$ stays the same there, since gravity has no torque about the Sun.

8. A ball rolls *without slipping* down a ramp. Static friction
   a) does no work, but makes it spin
   b) points down the ramp
   c) takes away mechanical energy
   d) is zero

> [!answer]- Check
> **a) does no work, but makes it spin.** The point that touches isn't sliding.

9. Clay is dropped straight down onto a turning platform, and sticks. The platform
   a) speeds up
   b) stops
   c) slows down
   d) keeps its speed

> [!answer]- Check
> **c) slows down.** $I$ grows, so $\omega$ shrinks.

10. In that case, the kinetic energy of the system
   a) stays the same
   b) decreases
   c) becomes zero
   d) increases

> [!answer]- Check
> **b) decreases.** It's a sticky collision, only turning.

## Free response, 7 points

A solid ball $(I = \frac{2}{5}MR^2)$ and a small block both start from rest at the top of a ramp of height $H$. The ball rolls without slipping, and the block slides without friction. (a) Derive the ball's speed at the bottom in terms of $g$ and $H$. (b) Which is faster at the bottom? Explain without equations. (c) Both then go up a perfectly smooth hill. Which goes higher? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** $MgH = \frac{1}{2}Mv^2 + \frac{1}{2}I\omega^2$ **[1]**, with $\omega = \frac{v}{R}$ **[1]**: $v = \sqrt{\frac{10gH}{7}}$ **[1]**
> **(b)** **The block** **[1]**. Both lose the same potential energy for each kilogram, but the ball must share it between moving and spinning **[1]**
> **(c)** **The block** **[1]**. On a smooth hill nothing can stop the ball's spin, so that energy stays locked in, and only its $\frac{1}{2}Mv^2$ turns into height **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 7 Oscillations/Notes 1, Springs and Pendulums
> [!question] Warm up
> You pull a swing back twice as far. Does each swing take longer?

> [!answer]- Check
> **No** (for small swings). It goes farther, but faster.

## Why springs give a wave

Pull a mass to the side and let go. The spring pulls it back, hardest when it's farthest out. It speeds up toward the middle. In the middle the spring pulls with nothing at all, but by now the mass is moving fast, so it **overshoots**. On the other side the spring slows it down, stops it and sends it back.

- **Bigger $k$:** a stronger pull at each point, so everything happens sooner. The period gets *shorter*.
- **Bigger m:** harder to turn around. The period gets *longer*.

> [!why] Why doesn't the period depend on how far you pull it?
> Pull twice as far, and it has twice as far to go. But the spring also pulls **twice as hard**, so it's twice as fast at every point. Twice the way at twice the speed takes the same time. That's what made pendulum clocks possible.

> [!why] Why doesn't a pendulum's mass matter?
> A heavier bob is pulled harder by gravity, and is also harder to move, by the same factor. It's the same cancelling as in free fall. A spring isn't like that: its pull doesn't grow with the mass, so there the mass matters.

> [!key] Simple harmonic motion
> It happens when the force pulls back toward the middle, **in proportion to the distance**: $F = -kx$
> Spring: **$T = 2\pi\sqrt{\frac{m}{k}}$**
> Pendulum: **$T = 2\pi\sqrt{\frac{L}{g}}$**

> [!question] Fill in the gaps
> A spring's period depends on ______ and ______ , not on gravity. A pendulum's depends on ______ and ______ , not on mass. Neither depends on the ______ .

> [!answer]- Check
> **m**, **$k$**; **$L$**, **$g$**; **amplitude**

![[shm.svg|Where it's fast, and where it's pushed hardest]]

| | In the middle | At the ends |
|---|---|---|
| Speed | greatest | 0 |
| Force and acceleration | 0 | greatest |
| Energy | all kinetic | all potential |

**Example 1 (worked).** A 0.50 kg mass on a spring with $k = 200$ N/m, pulled 0.10 m.

- $T = 2\pi\sqrt{\frac{0.5}{200}} =$ **0.31 s**
- $\frac{1}{2}kA^{2} = \frac{1}{2}mv^{2}$: 1.0 J, so $v_{\text{max}} =$ **2.0 m/s**

> [!question] Example 2
> The mass is made 4 times bigger. What happens to $T$? And if the *amplitude* doubles?

> [!answer]- Check
> **$T$ doubles.** With twice the amplitude, $T$ is **the same**, but the energy is 4 times and the top speed 2 times.

> [!question] Example 3
> Where is the mass when half its energy is kinetic: halfway, closer to the middle or closer to the end?

> [!answer]- Check
> $U = \frac{1}{2}kx^{2}$ must be half of $\frac{1}{2}kA^{2} \to x = \frac{A}{\sqrt{2}} \approx0.71A$, **closer to the end**

> [!question] Example 4
> A pendulum clock runs slow. Should you make the pendulum longer or shorter?

> [!answer]- Check
> **Shorter.** It needs a shorter period.

> [!mistake] What's wrong?
> "At the end of the swing it stops, so the net force is zero."

> [!answer]- Check
> That's where the force is **greatest**. It's only stopped for an instant, and the force is turning it around.

## More practice

> [!question] 1.
> A 0.40 kg mass on a spring with $k = 10$ N/m. Find the period.

> [!answer]- Check
> $2\pi\sqrt{\frac{0.40}{10}} =$ **1.3 s**

> [!question] 2.
> You take a pendulum to the Moon, where $g$ is $\frac{1}{6}$ of Earth's. Its period
> a) gets longer, by about 2.4 times
> b) gets 6 times longer
> c) gets shorter
> d) stays the same

> [!answer]- Check
> **a) gets longer, by about 2.4 times.** $T = 2\pi\sqrt{\frac{L}{g}}$, and $\sqrt{6} = 2.4$. A mass on a *spring* wouldn't change.

> [!question] 3.
> How long is a pendulum with a period of 2.0 s?

> [!answer]- Check
> $L = \frac{gT^2}{4\pi^2} = \frac{10(4.0)}{39.5} =$ **1.0 m**
=== Unit 7 Oscillations/Notes 2, Graphs and Equations
> [!question] Warm up
> On a graph of position against time for a swing, what's the time from one peak to the next?

> [!answer]- Check
> The **period**, $T$.

> [!why] Why does a cosine describe a spring?
> Watch a point going around a circle from the *side*, and you see it move back and forth: fast in the middle, slow at the ends. That's exactly how a mass on a spring moves. Cosine is the sideways position of a point on a circle, so it fits both.

> [!key] The equation
> **$x = A \cos(2\pi ft)$**, if it starts at the far end. (Use sine if it starts in the middle.) $f = \frac{1}{T}$

**Example 1 (worked).** $x = 0.20 \cos(4\pi t)$, in meters and seconds.

- $A =$ **0.20 m**
- $2\pi f = 4\pi$, so $f =$ **2.0 Hz** and $T =$ **0.50 s**

> [!question] Example 2
> Sketch $x$, $v$ and a for a mass let go from $x = A$. When $x$ is at its peak, what are $v$ and a?

> [!answer]- Check
> $v =$ **$0$** and a is at its **most negative**. The graph of a is the graph of $x$, upside down.

> [!question] Example 3
> The energy-position graph of a spring is a $U$ shape, with $E$ as a flat line across it. What does each part mean?

> [!answer]- Check
> The curve is $U$. The gap up to the line is **$K$**. Where they cross is the **amplitude**, where it turns around.

> [!question] Example 4. Design it
> You have a spring, masses, a stopwatch and a ruler. Find $k$ in two different ways.

> [!answer]- Check
> 1. Hang masses and measure the stretch: plot $mg$ against Δx, slope **$k$**
> 2. Time the bouncing: $T^{2} = \left(\frac{4\pi^{2}}{k}\right)m$, so plot $T^{2}$ against m, slope **$\frac{4\pi^{2}}{k}$**. Time 10 bounces and divide by 10.

## More practice

> [!question] 1.
> $x = 0.30\cos(4\pi t)$ m. Find the amplitude, the period and the greatest speed.

> [!answer]- Check
> **0.30 m**. $4\pi = \frac{2\pi}{T}$: **0.50 s**. $A\omega = 0.30(4\pi) =$ **3.8 m/s**

> [!question] 2.
> A mass on a spring is at its farthest point. There,
> a) acceleration is 0
> b) both are 0
> c) speed is greatest
> d) speed is 0 and acceleration is greatest

> [!answer]- Check
> **d) speed is 0 and acceleration is greatest.** The stretched spring pulls hardest there. In the middle it's the other way around.

> [!question] 3.
> A spring with $k = 200$ N/m swings with an amplitude of 0.10 m. Find the total energy, and the kinetic energy at $x = 0.060$ m.

> [!answer]- Check
> $\frac{1}{2}(200)(0.10)^2 =$ **1.0 J**. $1.0 - \frac{1}{2}(200)(0.060)^2 =$ **0.64 J**
=== Unit 7 Oscillations/Examples, Step by Step
Learn these two tables by *thinking*, not by heart: at the ends it stops, and in the middle it's fastest.

![[jl-spring-table.jpg|One full swing of a mass on a spring, in quarters]]

> [!question] Cover the last two columns
> Where's the kinetic energy greatest, and where's the potential energy greatest? Why can't both be greatest at once?

> [!answer]- Check
> Kinetic in the **middle**, potential at the **ends**. The total is fixed, so when one has it all, the other has nothing.

## 1. All about one spring

> A 0.50 kg mass on a spring with $k = 50$ N/m is pulled 0.20 m and let go. Find $\omega$, $T$, the greatest speed and the greatest acceleration.

- $\omega = \sqrt{\frac{k}{m}} = \sqrt{100} =$ **10 rad/s**, so $T = \frac{2\pi}{10} =$ **0.63 s**
- Fastest in the middle: $A\omega = 0.20(10) =$ **2.0 m/s**
- Greatest acceleration, at the ends: $A\omega^2 =$ **20 m/s²**

## 2. Somewhere in between

> How fast is that mass when it's 0.12 m from the middle?

- Energy: $\frac{1}{2}kA^2 = \frac{1}{2}kx^2 + \frac{1}{2}mv^2$, so $v = \omega\sqrt{A^2 - x^2}$
- $10\sqrt{0.20^2 - 0.12^2} = 10(0.16) =$ **1.6 m/s**
- More than halfway out, and still at 80% of top speed! It slows down only near the end.

## 3. Hanging

> A 2.0 kg mass stretches a spring by 0.10 m and hangs still. You pull it down a little and let go. Find the period.

- Hanging still: $kx = mg \to k = \frac{20}{0.10} = 200$ N/m
- $T = 2\pi\sqrt{\frac{2.0}{200}} =$ **0.63 s**

> [!why] Doesn't gravity change the period?
> It only moves the middle point down. Around the *new* middle, being 1 cm too low pulls you back just as hard as before, so the timing is the same.

## 4. A pendulum

![[jl-pendulum-table.jpg|The same story for a pendulum. "Acceleration" here means along its path.]]

> How long must a pendulum be, to take 2.0 s for each full swing?

- $T = 2\pi\sqrt{\frac{L}{g}} \to L = \frac{gT^2}{4\pi^2} = \frac{10(4.0)}{39.5} =$ **1.0 m**

> [!question] Your turn
> You take that pendulum to a planet where it needs 4.0 s. How strong is gravity there?

> [!answer]- Check
> Twice the period means $\sqrt{\frac{1}{g}}$ doubled, so $g$ is **a quarter**: 2.5 m/s²
=== Unit 7 Oscillations/Practice
> [!question] 1.
> A mass makes 20 swings in 10 s. Find $f$ and $T$.

> [!answer]- Check
> **2.0 Hz** and **0.50 s**

> [!question] 2.
> How long is a pendulum with a period of 2.0 s?

> [!answer]- Check
> $L = \frac{gT^{2}}{4\pi^{2}} = \frac{40}{39.5} \approx$ **1.0 m**

> [!question] 3.
> A 0.40 kg mass on a spring with $k = 90$ N/m has $T =$ ______ .

> [!answer]- Check
> $2\pi\sqrt{\frac{0.4}{90}} =$ **0.42 s**

> [!question] 4.
> Its amplitude is 0.12 m. Find its total energy and its top speed.

> [!answer]- Check
> $\frac{1}{2}(90)(0.0144) =$ **0.65 J**, and $v = \sqrt{\frac{2(0.648)}{0.4}} =$ **1.8 m/s**

> [!question] 5.
> You take a spring and a pendulum to the Moon. Which one's period changes?

> [!answer]- Check
> **Only the pendulum's.** It gets longer.

> [!question] 6.
> A block sits on a board that shakes up and down. When is it most likely to leave the board?

> [!answer]- Check
> **At the top**, where the board's acceleration is greatest *downward*. If that's more than $g$, the block can't keep up.

> [!question] 7. Explain
> Why is $T$ for a pendulum the same for a heavy and a light ball?

> [!answer]- Check
> Gravity pulls the heavy one harder, but there's **just as much more mass to move**.
=== Unit 7 Oscillations/Quiz, 10 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> A 1.0 kg block on a spring ($k = 100$ N/m) is pulled 0.20 m and let go.
> (a) Find the period. (b) Find the top speed. (c) Find its speed at $x = 0.12$ m.

> [!answer]- Solutions
> (a) 1 point: **0.63 s**
> (b) 1 point: $\frac{1}{2}kA^{2} = 2.0$ J. 1 point: **2.0 m/s**
> (c) 1 point: $2.0 - 0.72 = 1.28$ J. 1 point: **1.6 m/s**

> [!question] 2. (2 points)
> As the block passes the middle, a lump of clay drops straight onto it and sticks. What happens to the period?

> [!answer]- Solutions
> 1 point: **longer**. 1 point: more mass, the same spring

> [!question] 3. (3 points)
> And to the amplitude? Explain.

> [!answer]- Solutions
> 1 point: **smaller**. 1 point: sideways momentum is kept, so the speed drops. 1 point: kinetic energy is lost in this inelastic collision, so there's less energy to stretch the spring

**9 or 10:** go on. **6 to 8:** redo what you missed tomorrow. **Under 6:** fill in the middle-and-ends table from memory until it's automatic.
=== Unit 7 Oscillations/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A mass on a spring moves back and forth. Where is its *acceleration* greatest?
   a) It's the same everywhere
   b) In the middle
   c) At the ends
   d) Halfway between

> [!answer]- Check
> **c) At the ends.** The spring pulls hardest where it's stretched the most.

2. The mass is made 4 times as big. The period becomes
   a) 4 times as long
   b) 2 times as long
   c) half as long
   d) the same

> [!answer]- Check
> **b) 2 times as long.** $\sqrt{m}$.

3. The amplitude is doubled. The period
   a) becomes 4 times as long
   b) becomes half
   c) doubles
   d) stays the same

> [!answer]- Check
> **d) stays the same.** It has twice as far to go, but moves twice as fast.

4. A pendulum's string is made 4 times as long. Its *frequency* becomes
   a) the same
   b) a quarter
   c) half
   d) 2 times

> [!answer]- Check
> **c) half.** The period doubles.

5. A mass with $A = 0.10$ m and $k = 200$ N/m has a total energy of
   a) 1.0 J
   b) 2.0 J
   c) 10 J
   d) 20 J

> [!answer]- Check
> **a) 1.0 J.** $\frac{1}{2}(200)(0.010)$.

6. A 2.0 kg mass passes the middle at 1.0 m/s. $k = 200$ N/m. Its amplitude is
   a) 0.010 m
   b) 0.10 m
   c) 0.20 m
   d) 1.0 m

> [!answer]- Check
> **b) 0.10 m.** $\frac{1}{2}mv^2 = \frac{1}{2}kA^2$: $A^2 = \frac{2.0}{200}$.

7. The mass is halfway to the end, at $x = \frac{A}{2}$. What share of the energy is potential?
   a) $\frac{1}{2}$
   b) $\frac{1}{4}$
   c) $\frac{3}{4}$
   d) $\frac{1}{8}$

> [!answer]- Check
> **b) $\frac{1}{4}$.** It goes with $x^2$.

8. A pendulum clock is taken to the Moon. It will
   a) stop
   b) run slow
   c) keep time
   d) run fast

> [!answer]- Check
> **b) run slow.** Smaller $g$, longer period.

9. The position graph of a swinging mass is at a peak. The *velocity* graph is then
   a) at its lowest
   b) at a peak
   c) steepest upward
   d) crossing zero

> [!answer]- Check
> **d) crossing zero.** The slope of the position graph is zero there.

10. Which motion is simple harmonic?
   a) Any motion that repeats
   b) One where the force is proportional to the distance from the middle, and points back to it
   c) A car going around a circle at a steady speed
   d) A ball bouncing on the floor

> [!answer]- Check
> **b) One where the force is proportional to the distance from the middle, and points back to it.** It needs $F = -kx$.

## Free response, 7 points

A 0.40 kg block on a smooth table is fixed to a spring with $k = 160$ N/m. It's pulled 0.10 m to the right and let go at $t = 0$. (a) Find the period. (b) Find its greatest speed. (c) Sketch $x$ against $t$ for one period, and write its equation. (d) At the moment when the block is at the far left, a 0.40 kg lump of clay is set gently on top and sticks. How do the amplitude and the period change? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** $T = 2\pi\sqrt{\frac{0.40}{160}} =$ **0.31 s** **[1]**
> **(b)** $\frac{1}{2}kA^2 = \frac{1}{2}mv^2$ **[1]** $\to$ **2.0 m/s** **[1]**
> **(c)** A cosine that starts at $+0.10$ m, crosses zero at 0.079 s and is lowest at 0.16 s **[1]**: $x = 0.10\cos(20t)$ **[1]**
> **(d)** The amplitude is **the same**, because the block is at rest there, so no energy is lost **[1]**. The period gets **$\sqrt{2}$ times longer**, because the mass doubled **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 8 Fluids/Notes 1, Pressure and Buoyancy
> [!question] Warm up
> Why does a sharp knife cut better than a dull one?

> [!answer]- Check
> The same force on a smaller area makes a bigger **pressure**.

## Why pressure grows with depth

At any depth, the water there has to hold up **all the water above it**. Go twice as deep, and twice as much water is resting on you. That's the $\rho gh$. On top of it comes the air, which presses down on the surface: $P_{0}$.

> [!why] Why doesn't the shape of the container matter?
> A wide lake and a thin pipe of the same depth press equally at the bottom. In the lake there's more water, but also more floor to carry it. For each square meter, it's the same.

> [!why] Why does pressure push sideways and up too?
> Molecules in a fluid fly in every direction and hit whatever is there. A diver's mask is pressed on from all sides.

> [!key] Pressure
> **$P = \frac{F}{A}$**, in pascals
> In a still fluid: **$P = P_{0} + \rho gh$**

> [!question] Fill in the gaps
> Pressure depends on the ______ , not on the container's ______ . Density is $\rho=$ ______ .

> [!answer]- Check
> **depth**; **shape**; **$\frac{m}{V}$**

**Example 1 (worked).** How big is the pressure 10 m down in water? ($\rho= 1000$ kg/m³, $P_{0} = 100{,}000$ Pa)

$100{,}000 + 1000(10)(10) =$ **200,000 Pa**, twice the air's

![[buoyancy.svg|The push is bigger at the bottom than at the top]]

**Where the upward push comes from.** The bottom of an object is deeper than its top, so the water pushes up on the bottom *harder* than it pushes down on the top. The difference is the buoyant force.

How big is it? Imagine the object isn't there, and its place is filled with water. That water just stays where it is, so the push on it must exactly equal **its own weight**. The water around doesn't know what's in that place. So it pushes any object of that shape just as hard.

> [!key] Archimedes' principle
> The upward push $=$ the weight of the fluid pushed aside: **$F_{\text{b}} = \rho_{\text{fluid}} \cdot V_{\text{submerged}} \cdot g$**

> [!question] Example 2
> A 2.0 kg block of metal with volume 0.00050 m³ hangs under water from a string. Find the tension.

> [!answer]- Check
> $F_{\text{b}} = 1000(0.0005)(10) = 5$ N. $T = 20 - 5 =$ **15 N**

> [!question] Example 3
> A block floats with $\frac{3}{4}$ of itself under water. What's its density?

> [!answer]- Check
> $mg = F_{\text{b}} \to\frac{\rho_{\text{block}}}{\rho_{\text{water}}} =$ the share under water: **750 kg/m³**

> [!question] Example 4
> A steel ball and an aluminum ball of the *same size* are under water. Which feels the bigger buoyant force?

> [!answer]- Check
> **The same.** They push aside the same amount of water. What they're made of doesn't matter.

> [!question] Example 5
> A boat carrying a stone floats in a pool. The stone is thrown in and sinks. Does the pool's level rise, fall or stay?

> [!answer]- Check
> **It falls.** In the boat, the stone pushed aside its *weight* in water. On the bottom, only its *volume*, which is less.

![[coin-mercury.jpg|A coin floats on mercury, which is denser than the metal]]

## More practice

> [!question] 1.
> Find the extra pressure from the water at 12 m deep.

> [!answer]- Check
> $1000(10)(12) =$ **$1.2 \times 10^5$ Pa**, more than another whole atmosphere

> [!question] 2.
> A block floats with 80% of it under water. Its density is
> a) 200 kg/m³
> b) 800 kg/m³
> c) 1000 kg/m³
> d) 1250 kg/m³

> [!answer]- Check
> **b) 800 kg/m³.** It pushes away its own weight of water, so the part under equals the ratio of densities.

> [!question] 3.
> A 5.0 kg stone with a volume of $2.0 \times 10^{-3}$ m³ hangs in water from a string. Find the tension.

> [!answer]- Check
> Buoyant force: $1000(2.0 \times 10^{-3})(10) = 20$ N. $50 - 20 =$ **30 N**
=== Unit 8 Fluids/Notes 2, Moving Fluids
> [!question] Warm up
> You put your thumb over part of a hose's end. Why does the water shoot out faster?

> [!answer]- Check
> The same amount must get through a **smaller opening** each second.

Water can't be squeezed, so what goes into a pipe must come out. Where the pipe is narrow, the same amount has to get through a smaller opening each second. So it has to go **faster**. Cover half the end of a garden hose with your thumb, and you've seen it.

> [!key] Two laws
> Continuity (mass is kept): **$A_{1}v_{1} = A_{2}v_{2}$**
> Bernoulli (energy is kept): **$P_{1} + \frac{1}{2}\rho v_{1}^{2} + \rho gy_{1} = P_{2} + \frac{1}{2}\rho v_{2}^{2} + \rho gy_{2}$**

![[pipe.svg|Narrow means fast, and fast means lower pressure]]

> [!question] Fill in the gap
> At the same height, where a fluid moves faster its pressure is ______ .

> [!answer]- Check
> **lower**

> [!question] Why would that be?
> Think about a drop of water going into the narrow part. It speeds up. So what must the forces on it be like?

> [!answer]- Check
> It speeds up, so there's a net force *forward*: the pressure behind it must be **bigger** than the pressure ahead.

Think of a small bit of water entering the narrow part. It *speeds up*. So something pushed it from behind harder than from ahead: the pressure behind (the wide part) must be **higher** than in front (the narrow part). Bernoulli's equation says just that. It's conservation of energy for each cubic meter: pressure, motion and height share a fixed total.

**Example 1 (worked).** Water moves at 2.0 m/s in a pipe that narrows to half its *radius*. How fast is it there?

The area is $\frac{1}{4}$, so the speed is 4 times: **8.0 m/s**

> [!question] Example 2
> The wide part is at 150,000 Pa. Find the pressure in the narrow part, at the same height.

> [!answer]- Check
> $P = 150{,}000 + \frac{1}{2}(1000)(4 - 64) =$ **120,000 Pa**

> [!question] Example 3
> A big open tank has a hole 0.80 m below the water's surface. How fast does water come out?

> [!hint]- What's zero?
> Both ends are at air pressure, and the top hardly moves.

> [!answer]- Check
> $\rho gh = \frac{1}{2}\rho v^{2} \to v = \sqrt{2gh} =$ **4.0 m/s**, the same as if it had *fallen* that far

![[water-arc.jpg|Water leaving a hole is a projectile]]

> [!question] Example 4
> The hole is 0.45 m above the ground. Where does the water land?

> [!answer]- Check
> $t = \sqrt{\frac{2(0.45)}{10}} = 0.30$ s, $x = 4.0(0.30) =$ **1.2 m**

> [!mistake] What's wrong?
> "The pipe is narrower, so the water is squeezed and its pressure goes up."

> [!answer]- Check
> The opposite. It **speeds up**, so the pressure goes *down*.

## More practice

> [!question] 1.
> Water goes 2.0 m/s in a pipe of 6.0 cm². The pipe narrows to 1.5 cm². Find the new speed.

> [!answer]- Check
> $\frac{6.0(2.0)}{1.5} =$ **8.0 m/s**

> [!question] 2.
> In that narrow part (at the same height), the pressure is
> a) higher
> b) zero
> c) the same
> d) lower

> [!answer]- Check
> **d) lower.** The water speeds up, so something pushed it: higher pressure behind than in front.

> [!question] 3.
> Water shoots from a hole 1.8 m below the surface of a big tank. How fast?

> [!answer]- Check
> $\sqrt{2(10)(1.8)} =$ **6.0 m/s**, just as if it had fallen from the top
=== Unit 8 Fluids/Examples, Step by Step
Three tools: **pressure** ($P = P_0 + \rho gh$), **buoyancy** (the weight of the water pushed aside), and for moving water **continuity, then Bernoulli**.

## 1. Lifting a car with one hand

![[jl-hydraulic.png|The pressure is the same on both sides, so the bigger area gets the bigger force]]

> The small piston has a radius of 2.0 cm, the big one 20 cm. A car presses on the big one with 12,000 N. How hard must you push? And how far, to raise the car by 1.0 cm?

- Ten times the radius is a **hundred** times the area
- Same pressure: $F_1 = \frac{12000}{100} =$ **120 N**
- The water that leaves one side arrives at the other: you push **100 cm**

> [!why] Is that something for nothing?
> No. A hundredth of the force, but a hundred times the distance. The work, $F \times d$, is the same on both sides.

## 2. How much sticks out

![[jl-floating.png|h is above the water, and L is the whole height]]

> A wooden cube 0.20 m high has a density of 700 kg/m³. It floats in water. How much sticks out?

- Floating: weight = buoyant force, so $\rho_{\text{wood}}L = \rho_{\text{water}}(L - h)$
- $700(0.20) = 1000(0.20 - h) \to$ **$h = 0.060$ m**
- **Shortcut:** 700 out of 1000 is *under* water, so 30% is above

## 3. What's it made of?

> A stone weighs 8.0 N in air. Hanging in water, the scale shows 3.0 N. Find its density.

- The water holds up $8.0 - 3.0 = 5.0$ N. That's the weight of the water pushed aside.
- Volume: $\frac{5.0}{1000(10)} = 5.0 \times 10^{-4}$ m³. Mass: 0.80 kg
- $\rho = \frac{0.80}{5.0 \times 10^{-4}} =$ **1600 kg/m³**

## 4. A pipe that narrows and climbs

![[jl-pipe.png|First continuity for the speed, then Bernoulli for the pressure]]

> Water at 2.0 m/s and 200,000 Pa enters a pipe. It rises 2.0 m, and the pipe narrows to a third of the area. Find the speed and the pressure at the top.

- Continuity: a third of the area, three times the speed: **6.0 m/s**
- Bernoulli: $P_2 = P_1 + \frac{1}{2}\rho(v_1^2 - v_2^2) - \rho g\Delta y$
- $= 200000 + 500(4.0 - 36) - 1000(10)(2.0) = 200000 - 16000 - 20000 =$ **164,000 Pa**

> [!why] Why does the pressure fall twice?
> The water got **faster** and **higher**. Both cost energy, and pressure is what pays.

> [!question] Your turn
> A big open tank has a small hole 1.8 m below the surface. How fast does the water come out?

> [!answer]- Check
> $v = \sqrt{2gh} = \sqrt{36} =$ **6.0 m/s**, as if it had fallen from the surface
=== Unit 8 Fluids/Practice
> [!question] 1.
> A 50 kg person stands on one heel of area 0.0001 m². Find the pressure.

> [!answer]- Check
> $\frac{500}{0.0001} =$ **5,000,000 Pa**, about 50 times the air's

> [!question] 2.
> A hydraulic lift has pistons of 0.010 m² and 0.50 m². What push lifts a 10,000 N car?

> [!answer]- Check
> The same pressure: $\frac{10{,}000}{50} =$ **200 N**

> [!question] 3.
> For question 2, how far must you push the small piston to lift the car 0.10 m?

> [!answer]- Check
> The same volume, 50 times the distance: **5.0 m**. The work is the same.

> [!question] 4.
> A block weighs 30 N in air and 20 N under water. Find its density.

> [!answer]- Check
> $F_{\text{b}} = 10$ N, a third of its weight, so it's 3 times as dense as water: **3000 kg/m³**

> [!question] 5.
> Ice floats in a full glass. What happens when it melts?

> [!answer]- Check
> **The level stays the same.** The ice pushed aside exactly its own weight in water, which is what it turns into.

> [!question] 6.
> Water fills a 12 L bucket in 60 s from a hose of area 0.00010 m². How fast does it come out? (1 L $= 0.001$ m³)

> [!answer]- Check
> $\frac{0.0002}{0.0001} =$ **2.0 m/s**

> [!question] 7. Explain
> In a strong wind, a flat roof can be lifted off. How?

> [!answer]- Check
> The fast air above has a **lower pressure** than the still air inside, which pushes the roof up.
=== Unit 8 Fluids/Quiz, 11 Points
**20 minutes. Notes closed.**

> [!question] 1. (4 points)
> A 0.60 kg wooden block of volume 0.0010 m³ is held under water by a string to the bottom. (a) Find the tension. (b) The string is cut. Find the block's first acceleration.

> [!answer]- Solutions
> (a) 1 point: $F_{\text{b}} = 10$ N. 1 point: $T = 10 - 6 =$ **4.0 N**
> (b) 1 point: net force 4 N up. 1 point: **6.7 m/s²**

> [!question] 2. (4 points)
> Water flows from a 0.020 m² pipe at 3.0 m/s and 200,000 Pa into a 0.010 m² pipe, 2.0 m *higher*. Find the speed and the pressure there.

> [!answer]- Solutions
> 1 point: **6.0 m/s**. 1 point: Bernoulli with all the terms. 1 point: $200{,}000 + 4500 - 18{,}000 - 20{,}000$. 1 point: **166,500 Pa**

> [!question] 3. (3 points)
> The same block floats in water, then in salt water. Compare the buoyant forces, and how much is under the surface. Explain.

> [!answer]- Solutions
> 1 point: **the same force**, because it equals $mg$ both times. 1 point: **less is under** in salt water. 1 point: salt water is denser, so less of it weighs the same

**10 or 11:** go to the exam unit. **7 to 9:** redo what you missed tomorrow. **Under 7:** for each floating or sinking question, draw the free-body diagram first.
=== Unit 8 Fluids/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. How much bigger is the pressure 5.0 m under water than at the surface?
   a) 500 Pa
   b) 5000 Pa
   c) 50,000 Pa
   d) 150,000 Pa

> [!answer]- Check
> **c) 50,000 Pa.** $\rho gh = 1000(10)(5.0)$.

2. A narrow tube and a wide tank hold water to the same depth. The pressure at the bottom is
   a) the same in both
   b) impossible to compare
   c) bigger in the tube
   d) bigger in the tank

> [!answer]- Check
> **a) the same in both.** Only the depth counts.

3. A 5.0 N stone displaces 2.0 N of water. Hanging in the water, it seems to weigh
   a) 2.0 N
   b) 3.0 N
   c) 5.0 N
   d) 7.0 N

> [!answer]- Check
> **b) 3.0 N.** The water holds up as much as the displaced water weighs.

4. A block floats with $\frac{2}{5}$ of its volume above the water. Its density is
   a) 400 kg/m³
   b) 600 kg/m³
   c) 1000 kg/m³
   d) 1400 kg/m³

> [!answer]- Check
> **b) 600 kg/m³.** $\frac{3}{5}$ is under water.

5. Two balls of the same size are fully under water, one of wood and one of lead. The buoyant force is
   a) zero on the lead
   b) bigger on the lead
   c) bigger on the wood
   d) the same on both

> [!answer]- Check
> **d) the same on both.** They push aside the same amount of water.

6. Water flows from a wide pipe into one with half the area. Its speed
   a) stays the same
   b) becomes 4 times as big
   c) doubles
   d) becomes half

> [!answer]- Check
> **c) doubles.** $A_1v_1 = A_2v_2$.

7. Where the pipe is narrower, at the same height, the pressure is
   a) zero
   b) higher
   c) the same
   d) lower

> [!answer]- Check
> **d) lower.** Pressure energy has turned into motion.

8. A tank has a hole 0.80 m below the water's surface. The water leaves at
   a) 2.8 m/s
   b) 4.0 m/s
   c) 8.0 m/s
   d) 16 m/s

> [!answer]- Check
> **b) 4.0 m/s.** $\sqrt{2(10)(0.80)}$.

9. A hydraulic lift has pistons of 10 and 500 cm². You push the small one with 40 N. The big one lifts
   a) 40 N
   b) 400 N
   c) 2000 N
   d) 20,000 N

> [!answer]- Check
> **c) 2000 N.** 50 times the area, 50 times the force.

10. Ice floats in a full glass. As it melts, the water level
   a) rises, and spills over
   b) stays the same
   c) falls
   d) first rises, then falls

> [!answer]- Check
> **b) stays the same.** The ice pushes aside exactly its own weight in water, and that's what it melts into.

## Free response, 7 points

A 0.60 kg wooden block with a volume of $1.0 \times 10^{-3}$ m³ is held fully under water by a string tied to the bottom. (a) Draw the forces on it. (b) Find the string's tension. (c) The string is cut. Find the block's acceleration at that moment, ignoring drag. (d) When it floats at last, how much of it is under water? (e) The same is done in oil of density 800 kg/m³. Is the tension bigger or smaller? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** Buoyant force up, gravity down, tension *down* **[1]**
> **(b)** $F_b = 1000(1.0 \times 10^{-3})(10) = 10$ N **[1]**. $T = 10 - 6.0 =$ **4.0 N** **[1]**
> **(c)** $\frac{4.0}{0.60} =$ **6.7 m/s², up** **[1]**
> **(d)** Its density is 600 kg/m³, so **60%** **[1]**
> **(e)** **Smaller** **[1]**, because the same volume of oil weighs less, so the buoyant force is only 8.0 N **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== References/Best Places to Study
Pick **one to explain** and **one to practice**. Use the rest when you're stuck.

| Source | Best for | Use it when |
|---|---|---|
| [**Laufer Physics**, AP Physics 1](https://sites.google.com/view/lauferphysics/ap-physics-1) | Full notes with worked examples, the same notes with blanks to fill in, practice problems and tests with answers | every unit. Start here. |
| [Flipping Physics](https://www.youtube.com/results?search_query=Flipping+Physics+AP+Physics+1) | Made for AP, funny and careful. More on [its site](https://www.flippingphysics.com). | every unit |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+physics+mechanics) | Yes, he does physics too: long lists of worked problems | you need practice, not theory |
| [The Physics Classroom](https://www.physicsclassroom.com) | Clear reading with quick questions | you'd rather read |
| [Khan Academy](https://www.youtube.com/results?search_query=Khan+Academy+AP+Physics+1) | Small steps with exercises | you missed a lesson |
| [Michel van Biezen](https://www.youtube.com/results?search_query=Michel+van+Biezen+physics+mechanics) | Hundreds of short problems | one kind of problem won't work |
| [Dan Fullerton, APlusPhysics](https://www.youtube.com/results?search_query=Dan+Fullerton+AP+Physics+1) | Compact AP lessons | review week |
| [Veritasium](https://www.youtube.com/results?search_query=Veritasium+physics+misconceptions) | Why your intuition is wrong | you're curious |
| [PhET](https://phet.colorado.edu) | Ramps, springs and collisions to play with | you can't picture it |
| [AP Daily](https://www.youtube.com/results?search_query=AP+Daily+Physics+1+review) | Free-response practice with AP teachers | April and May |
| [OpenStax for AP](https://openstax.org/details/books/college-physics-ap-courses-2e) | A free textbook | you need more exercises |

**Do real ones:** [past questions with scoring guides](https://apcentral.collegeboard.org/courses/ap-physics-1/exam/past-exam-questions). Those from 2025 on match today's four kinds.

**Try before you watch.** Pause as soon as the problem is on the screen. Draw it, name the law, and only then press play.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [College Board: the course](https://apcentral.collegeboard.org/courses/ap-physics-1) | The list of units and topics, in their order |
| [College Board: the exam](https://apcentral.collegeboard.org/courses/ap-physics-1/exam) | Times, number of questions, weights, and the kinds of free response |
| [Chief Reader Report, 2025](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-physics-1.pdf) | What real students lost points on. "What Loses Points" and the tips on writing answers lean on it. |
| [The official equation sheet](https://apcentral.collegeboard.org/media/pdf/ap-physics-1-equations-sheet.pdf) | The Formula Sheet note |
| [Laufer Physics](https://sites.google.com/view/lauferphysics/home) | The style of the worked examples, and many of the diagrams, by Jeff Laufer and used with permission |

## Who wrote the rest

An AI assistant wrote these notes for the game. The sources above set the facts about the exam. The explanations, the examples and the practice problems came from the AI's own general knowledge, in its own words. None of it is copied from a textbook.

> [!key] So check it
> An AI can sound sure and still be wrong. If a note disagrees with your teacher or textbook, **trust them**, and fix the note: press Edit, and the change is yours to keep.

## Using these in your own work

Cite the *original* source, not this game. Open the link, read the part you need, and name that page.
=== References/Picture Credits
The photographs in this world come from Wikimedia Commons, shared by the people below under free licenses. Thank you to all of them. The diagrams were drawn for this world.

| Picture | By | License |
|---|---|---|
| [Pound-coin-floating-in-mercury](https://commons.wikimedia.org/wiki/File:Pound-coin-floating-in-mercury.jpg) | Alby | CC BY-SA 3.0 |
| [Cup of Russia 2010 - Yuko Kawaguti (2)](https://commons.wikimedia.org/wiki/File:Cup_of_Russia_2010_-_Yuko_Kawaguti_%282%29.jpg) | deerstop | CC0 |
| [ParabolicWaterTrajectory](https://commons.wikimedia.org/wiki/File:ParabolicWaterTrajectory.jpg) | GuidoB | CC BY-SA 3.0 |

Photographs were made smaller to fit the page. If you copy one into your own work, name its author and its license the same way.

Many of the diagrams in the example notes (23 of them) are by **Jeff Laufer**, from the course notes on [Laufer Physics](https://sites.google.com/view/lauferphysics/home), and are used with permission. A few were cropped or corrected for this world. The words, the problems and any mistakes in them are ours. For the full notes, blank versions to fill in and practice tests, go to that site.
