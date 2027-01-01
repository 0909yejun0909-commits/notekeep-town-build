=== The Exam/How the Exam Works
Checked against the College Board's page for the **May 2027** exam (Monday, May 3). The times and the number of questions are new this year, so older books are out of date.

| Section | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 42 | **85 min** | 50% |
| Free response | 4 | **95 min** | 50% |

A calculator is allowed throughout, and there's an equation sheet. You handwrite the free response.

## How much each unit counts

| Unit | Share of the multiple choice |
|---|---|
| 1 Kinematics | 10 to 15% |
| 2 Forces | 20 to 25% |
| 3 Energy | 15 to 25% |
| 4 Momentum | 10 to 20% |
| 5 Torque, 6 Rotating, 7 Oscillations | 10 to 15% each |

## The four free-response questions

| Type | What you do |
|---|---|
| **Mathematical routines** | Derive with symbols and calculus, then calculate |
| **Translation between representations** | Draw a diagram, derive, sketch a graph, and check that they agree |
| **Experimental design** | Plan an experiment, then graph data and use the line |
| **Qualitative/quantitative translation** | Predict in words, derive, then connect the two |

## Five habits that earn points

1. **Start each derivation with a law**: $\sum F = ma$, or $K_{1} + U_{1} = K_{2} + U_{2}$. It often earns a point by itself.
2. Write the **differential equation** even if you can't solve it
3. Show the **limits** on your integrals
4. Finish using **only the letters you were given**
5. Check the extremes: what if the angle is 0? What if one mass is huge?
=== The Exam/How to Answer the Free Response
Four questions, about 24 minutes each. In Physics C the calculus itself is rarely hard. **Setting it up** is where points are won and lost.

## A derivation, scored

> A block of mass $m$ moves with speed $v_0$ into a fluid that pushes back with $F = -bv$. Derive $v(t)$, and find how far it goes before it stops.

> [!question] Try it first
> Ten minutes.

> [!answer]- The answer, with its points
> $-bv = m\frac{dv}{dt}$ **[1: Newton's second law, with a derivative]**
> $\int_{v_0}^{v} \frac{dv}{v} = -\frac{b}{m}\int_0^t dt$ **[1: separated, with limits]**
> $v = v_0e^{-bt/m}$ **[1]**
> $x = \int_0^\infty v\,dt$ **[1]** $= \frac{mv_0}{b}$ **[1]**

> [!mistake] The same question, 1 point
> "$a = \frac{bv}{m}$, so $v = v_0 - \frac{bv}{m}t$ and it stops at $t = \frac{m}{b}$."

> [!answer]- What went wrong?
> $v = v_0 + at$ is only for a **constant** $a$. Here $a$ changes with $v$. The moment you see a force that depends on $v$, $x$ or $t$, you need an integral. (And the sign: the force points *against* the motion.)

## The four kinds

1. **Mathematical routines:** derive like the one above
2. **Translation:** a diagram, an equation and a graph that agree. Say *how* they agree: "the slope of my graph at $t = 0$ is $-\frac{bv_0}{m}$, which is what my equation gives."
3. **Experimental design:** see [[The Lab Question]]
4. **Qualitative and quantitative:** answer in words first, derive, then point at the *part of the equation* that proves your words

## What the grader checks first

- Is there a **law** at the start, or did a formula fall from the sky?
- Are the **limits** on the integral? They replace "+ C".
- Is $dm$ written with the right **density**? ($dm = \lambda\,dx$)
- Are the **signs** the same all the way through?
- Is the answer in the **allowed letters** only?

> [!why] Why check $t = 0$ and $t \to \infty$ at the end?
> It takes ten seconds. At $t = 0$ your answer must give $v_0$, and after a long time 0. If it doesn't, you've caught the mistake before the grader does.

**Stuck on a part?** Write the law and the integral you *would* do. That's often half the points. Then use a letter for the answer and go on.
=== The Exam/Formula Sheet
Everything here is printed on the sheet you get in the exam, checked against the [official one](https://apcentral.collegeboard.org/media/pdf/ap-physics-c-mechanics-equations-sheet.pdf). The right column is ours: what each line *means*, and when to reach for it.

> [!why] Why study a sheet you're given?
> Because it has no labels saying which formula solves your problem. If you already know the sheet, you glance at it for a detail. If you don't, you lose ten minutes hunting. **Print it, and do every practice problem with it beside you.**

## Motion and forces

| Formula | What it says |
|---|---|
| $v_x = v_{x0} + a_xt$ | Speed after a time. Only for constant $a$. |
| $x = x_0 + v_{x0}t + \frac{1}{2}a_xt^2$ | Place after a time. Only for constant $a$. |
| $v_x^2 = v_{x0}^2 + 2a_x(x - x_0)$ | When nobody mentions time |
| $\Delta x = \int v_x\,dt$, $\Delta v_x = \int a_x\,dt$ | When $a$ *isn't* constant |
| $\vec{x}_{cm} = \frac{\sum m_i\vec{x}_i}{\sum m_i}$, $\vec{r}_{cm} = \frac{\int\vec{r}\,dm}{\int dm}$ | Pieces, and solid shapes |

## Motion and forces, continued

| Formula | What it says |
|---|---|
| $\lambda = \frac{d}{d\ell}m(\ell)$ | So $dm = \lambda\,d\ell$ |
| $\vec{a}_{sys} = \frac{\sum\vec{F}}{m_{sys}}$ | The second law |
| $|\vec{F}_g| = G\frac{m_1m_2}{r^2}$, $|\vec{F}_f| \le |\mu\vec{F}_N|$ | Gravity and friction |
| $\vec{F}_s = -k\Delta\vec{x}$, $a_c = \frac{v^2}{r} = r\omega^2$ | Springs and circles |

## Energy and momentum

| Formula | What it says |
|---|---|
| $K = \frac{1}{2}mv^2$, $W = \int_a^b\vec{F}\cdot d\vec{r}$ | Work, when the force changes on the way |
| $\Delta K = \sum W_i$ | Work and energy |
| $\Delta U = -\int_a^b\vec{F}_{cf}\cdot d\vec{r}$, $F_x = -\frac{dU}{dx}$ | From force to $U$, and back |
| $U_s = \frac{1}{2}k(\Delta x)^2$, $U_G = -\frac{Gm_1m_2}{r}$, $\Delta U_g = mg\Delta y$ | Spring, space, near the ground |
| $P_{avg} = \frac{\Delta E}{\Delta t}$, $P_{inst} = \frac{dW}{dt}$ | Power |
| $\vec{F}_{net} = \frac{d\vec{p}}{dt}$, $\vec{J} = \int\vec{F}_{net}\,dt = \Delta\vec{p}$ | Momentum and impulse |
| $\vec{v}_{cm} = \frac{\sum\vec{p}_i}{\sum m_i}$ | Can't change from inside |

## Turning and swinging

| Formula | What it says |
|---|---|
| $\omega = \frac{d\theta}{dt}$, $\alpha = \frac{d\omega}{dt}$ | The ladder, for angles |
| $\omega = \omega_0 + \alpha t$ | The same three again, for turning |
| $\theta = \theta_0 + \omega_0t + \frac{1}{2}\alpha t^2$ | Angle after a time |
| $\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$ | When nobody mentions time |
| $v = r\omega$, $a_T = r\alpha$, $\Delta x_{cm} = r\Delta\theta$ | From turning to moving. The last one only when it rolls *without slipping*. |
| $\vec{\tau} = \vec{r} \times \vec{F}$, $\alpha_{sys} = \frac{\sum\tau}{I_{sys}}$ | Torque and what it does |

## Turning and swinging, continued

| Formula | What it says |
|---|---|
| $I = \sum m_ir_i^2 = \int r^2\,dm$, $I' = I_{cm} + Md^2$ | Inertia, and the parallel axis |
| $K_{rot} = \frac{1}{2}I\omega^2$, $W = \int\tau\,d\theta$ | Energy |
| $\vec{L} = \vec{r} \times \vec{p} = I\vec{\omega}$, $\Delta L = \int\tau\,dt$ | Angular momentum |
| $T = \frac{2\pi}{\omega} = \frac{1}{f}$ | Period |
| $T_s = 2\pi\sqrt{\frac{m}{k}}$, $T_p = 2\pi\sqrt{\frac{\ell}{g}}$, $T_{phys} = 2\pi\sqrt{\frac{I}{mgd}}$ | Spring, simple and physical pendulum |
| $x = x_{max}\cos(\omega t + \phi)$ | The motion itself |

## Math on the sheet

| Formula | What it says |
|---|---|
| $\vec{A}\cdot\vec{B} = AB\cos\theta$, $|\vec{A} \times \vec{B}| = AB\sin\theta$ | Dot for work and flux, cross for torque and magnetism |
| $\frac{df}{dx} = \frac{df}{du}\frac{du}{dx}$ | Chain rule |
| $\frac{d}{dx}x^n = nx^{n-1}$, $\frac{d}{dx}e^{ax} = ae^{ax}$, $\frac{d}{dx}\ln ax = \frac{1}{x}$ | Derivatives |
| $\frac{d}{dx}\sin ax = a\cos ax$, $\frac{d}{dx}\cos ax = -a\sin ax$ | And these |
| $\int x^n\,dx = \frac{x^{n+1}}{n+1}$, $\int e^{ax}\,dx = \frac{1}{a}e^{ax}$, $\int\frac{dx}{x + a} = \ln|x + a|$ | Integrals. The last one is behind every $e^{-t/\tau}$. |

## Math on the sheet, continued

| Formula | What it says |
|---|---|
| $\int\cos ax\,dx = \frac{1}{a}\sin ax$, $\int\sin ax\,dx = -\frac{1}{a}\cos ax$ | And these |
| $\sin^2\theta + \cos^2\theta = 1$, $\sin2\theta = 2\sin\theta\cos\theta$ | Identities |
| $A = \frac{1}{2}bh$, $A = \pi r^2$, $C = 2\pi r$, $s = r\theta$ | Triangle, circle, and the length of an arc |
| $V = \pi r^2\ell$, $S = 2\pi r\ell + 2\pi r^2$ | Cylinder |
| $V = \frac{4}{3}\pi r^3$, $S = 4\pi r^2$ | Sphere |

## Angles you can use without a calculator

| | $30^\circ$ | $37^\circ$ | $45^\circ$ | $53^\circ$ | $60^\circ$ |
|---|---|---|---|---|---|
| $\sin$ | $\frac{1}{2}$ | $\frac{3}{5}$ | $\frac{\sqrt{2}}{2}$ | $\frac{4}{5}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos$ | $\frac{\sqrt{3}}{2}$ | $\frac{4}{5}$ | $\frac{\sqrt{2}}{2}$ | $\frac{3}{5}$ | $\frac{1}{2}$ |
| $\tan$ | $\frac{\sqrt{3}}{3}$ | $\frac{3}{4}$ | 1 | $\frac{4}{3}$ | $\sqrt{3}$ |

## Not on the sheet, so learn it

- $a = v\frac{dv}{dx}$, for a force that depends on place
- Drag: $mg - bv = m\frac{dv}{dt}$, so $v = v_T\left(1 - e^{-bt/m}\right)$
- Inertia: disk $\frac{1}{2}MR^2$, ball $\frac{2}{5}MR^2$, hoop $MR^2$, rod $\frac{1}{12}ML^2$ (middle), $\frac{1}{3}ML^2$ (end). Usually given, but good to know.
- Elastic, head on: they separate as fast as they came together
- If $a = -(\text{something})x$, then $\omega^2 = $ something
- Orbit: $v = \sqrt{\frac{GM}{r}}$, $E = -\frac{GMm}{2r}$, escape $\sqrt{\frac{2GM}{R}}$
=== The Exam/The Lab Question
You'll plan an experiment and work with data. The trick is nearly always the same: **get a straight line**.

> [!key] Make it straight
> 1. Write the law
> 2. Rearrange it to look like $y =$ (slope)$x + b$
> 3. Say what you plot on each axis
> 4. Say what the *slope* means

**Example 1 (worked).** Find $g$ from a pendulum. You measure $T$ for several $L$.

$T = 2\pi\sqrt{\frac{L}{g}}$, so $T^{2} = \left(\frac{4\pi^{2}}{g}\right)L$. Plot **$T^{2}$ against $L$**. The slope is $\frac{4\pi^{2}}{g}$, so **$g = 4\pi^{2}$/slope**.

> [!question] Example 2
> A block slides from rest down a ramp of length $d$, taking time $t$. What do you plot to get a?

> [!answer]- Check
> $d = \frac{1}{2}at^{2}$: plot **$d$ against $t^{2}$**, slope $\frac{1}{2}a$.

> [!question] Example 3
> A falling coffee filter reaches terminal speed $v$ for different masses. How could you tell $F = bv$ from $F = cv^{2}$?

> [!answer]- Check
> At terminal speed, $mg$ equals the drag. Plot **m against $v$** and **m against $v^{2}$**. Whichever is straight is right.

> [!question] Example 4
> How would you measure a wheel's rotational inertia with a string and a hanging mass?

> [!answer]- Check
> Let the mass m fall a height $h$ from rest and time it: $a = \frac{2h}{t^{2}}$. Then $T = m(g - a)$, and $TR = I\left(\frac{a}{R}\right)$, so **$I = \frac{m(g - a)R^{2}}{a}$**. Repeat with other masses.

## Plan it so a stranger could do it

- What you measure, **with which tool**
- What you change, and what you keep the same
- **Several values, and several tries of each**
- One way to make the error smaller, and *why* it helps

## Drawing the line

A best-fit line goes *through the middle* of the points, not from the first to the last. For the slope, use two spots **on the line**, far apart, and not data points. Give units.
=== The Exam/Quick Cards
Cover the right side and say it aloud. These also work as flashcards.

- **Acceleration, three ways:** $a = \frac{dv}{dt} = \frac{d^{2}x}{dt^{2}} = v\left(\frac{dv}{dx}\right)$
- **Work by a changing force:** $W = \int F\,dx$
- **Force from potential energy:** $F = -\frac{dU}{dx}$
- **Impulse:** $J = \int F\,dt = \Delta p$
- **Center of mass of a solid:** $x_{\text{cm}} = \frac{1}{M}\int x\,dm$
- **Rotational inertia of a solid:** $I = \int r^{2}\,dm$
- **Parallel axis theorem:** $I = I_{\text{cm}} + Md^{2}$
- **Newton's second law for turning:** $\sum\tau= I\alpha$
- **Angular momentum of a particle:** $L = mvr \sin\theta$
- **Torque and angular momentum:** $\tau= \frac{dL}{dt}$
- **Rolling without slipping:** $v = R\omega$
- **Simple harmonic motion:** $\frac{d^{2}x}{dt^{2}} = -\omega^{2}x$
- **Period of a spring:** $T = 2\pi\sqrt{\frac{m}{k}}$
- **Period of a simple pendulum:** $T = 2\pi\sqrt{\frac{L}{g}}$
- **Period of a physical pendulum:** $T = 2\pi\sqrt{\frac{I}{Mgd}}$
- **Terminal speed when drag is $bv$:** $v_{\text{T}} = \frac{mg}{b}$
- **Speed in a circular orbit:** $v = \sqrt{\frac{GM}{r}}$
- **Escape speed:** $v = \sqrt{\frac{2GM}{R}}$
- **Energy in a circular orbit:** $E = -\frac{GMm}{2r}$
- **Stable equilibrium:** $\frac{dU}{dx} = 0$ and $\frac{d^{2}U}{dx^{2}} > 0$
=== The Exam/Mixed Practice Test
Ten questions, 20 minutes. Do each on paper, then open it.

> [!question] 1.
> $v(t) = 3t^{2} - 12$. When is the object's speed smallest, for $t \ge0$?

> [!answer]- Check
> When $v = 0$: **$t = 2$ s**. (Unit 1)

> [!question] 2.
> A 2 kg block on a smooth floor feels $F = 8 - 2x$ (in $N$), starting from rest at $x = 0$. Where does it stop again?

> [!answer]- Check
> The work must add to 0: $8x - x^{2} = 0 \to$ **$x = 8$ m**. (Unit 3)

> [!question] 3.
> A ball falls with drag $bv$. What's its acceleration when it's at half its terminal speed?

> [!answer]- Check
> $ma = mg - b\left(\frac{mg}{2b}\right) \to$ **$\frac{g}{2}$**. (Unit 2)

> [!question] 4.
> A 1 kg cart at 4 m/s hits a 3 kg cart at rest, elastically. Find both velocities.

> [!answer]- Check
> $4 = v_{1} + 3v_{2}$ and $v_{2} - v_{1} = 4 \to$ **$-2$ m/s and $+2$ m/s**. (Unit 4)

> [!question] 5.
> Where should you hit a rod (pivoted at one end) to give it the greatest $\alpha$?

> [!answer]- Check
> **At the free end, at a right angle**: the longest arm. (Unit 5)

> [!question] 6.
> A disk and a hoop roll up the same hill, starting at the same speed. Which goes higher?

> [!answer]- Check
> **The hoop.** At the same $v$, it has more kinetic energy per kilogram. (Unit 6)

> [!question] 7.
> A planet's orbit takes it from $r$ to $3r$ from its star. By what factor does its kinetic energy change?

> [!answer]- Check
> $v$ is 3 times smaller, so $K$ is **9 times smaller**. (Unit 6)

> [!question] 8.
> $U(x) = \frac{1}{2}kx^{2}$ + mgx. Where is the equilibrium?

> [!answer]- Check
> $kx + mg = 0 \to$ **$x = -\frac{mg}{k}$**. (Units 3 and 7)

> [!question] 9.
> A spring is cut in half. What happens to $k$, and to the period with the same mass?

> [!answer]- Check
> $k$ **doubles**, since each half stretches half as much. $T$ is **$\sqrt{2}$ times shorter**. (Unit 7)

> [!question] 10.
> A rocket has thrust $F$ and mass $m(t) = m_{0}$ − ct, far from any planet. Find $v(t)$, starting from rest.

> [!answer]- Check
> $dv = F\,dt$/($m_{0}$ − ct) $\to$ **$v = \frac{F}{c} \ln$[$m_{0}$/($m_{0}$ − ct)]**. (Units 1 and 2)

**Score:** 9 or 10, start on real free-response questions. 6 to 8, go back to the units beside your misses. Under 6, redo each unit's quiz first.
=== Unit 1 Kinematics/Notes 1, Motion with Calculus
**How to use these notes.** Fill in each gap on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours. We use $g = 10$ m/s² to keep the numbers simple, and so may you on the exam.

## Up and down the ladder

Velocity is how fast position is changing *right now*. "Right now" is the problem: in an instant, nothing moves. So take a tiny time $dt$, see how far it goes $(dx)$, and divide. That's a derivative, and it's why Newton had to invent calculus.

Going back up is adding. In each tiny $dt$, the position changes by $v\,dt$. Add up all those little steps and you get the whole displacement. That's an integral, and on a graph it's the **area**, since each $v\,dt$ is a thin rectangle.

> [!question] Fill in the gaps
> $v$ is the ______ of $x$. a is the ______ of $v$.
> Going back: $\Delta v =$ ______ and $\Delta x =$ ______ .

> [!answer]- Check
> **derivative**: $v = \frac{dx}{dt}$; **derivative**: $a = \frac{dv}{dt} = \frac{d^{2}x}{dt^{2}}$
> $\Delta v = \int a\,dt \cdot\Delta x = \int v\,dt$

![[motion-graphs.svg|Slope takes you down a graph, area takes you back up]]

> [!key] When to use what
> a is **constant**: the four equations below. a **changes**: calculus, every time.
> $v = v_{0}$ + at
> $x = x_{0} + v_{0}t + \frac{1}{2}at^{2}$
> $v^{2} = v_{0}^{2} + 2a(x - x_{0})$

> [!question] Where do they come from?
> Start with $a = \frac{dv}{dt}$, where a is constant. Integrate twice.

> [!answer]- Check
> $v = \int a\,dt =$ at $+C$, and at $t = 0$ that's $v_{0}$. So **$v = v_{0}$ + at**.
> $x = \int$ ($v_{0}$ + at) $dt = v_{0}t + \frac{1}{2}at^{2} + C$, and $C = x_{0}$.

**Example 1 (worked).** $x(t) = 2t^{3} - 9t^{2} + 12t$, in meters. When is the object at rest, and what's its acceleration then?

- $v = 6t^{2} - 18t + 12 = 6(t - 1)(t - 2)$, so at rest at **$t = 1$ s and $t = 2$ s**
- $a = 12t - 18$, so $a(1) = -6$ and $a(2) = 6$: **$-6$ m/s² and $+6$ m/s²**

*At rest doesn't mean no acceleration. It's turning around.*

> [!question] Example 2
> $a(t) = 6t - 4$, with $v = 3$ m/s and $x = 0$ at $t = 0$. Find $v$ and $x$ at $t = 2$ s.

> [!hint]- Integrate, then find $C$ each time

> [!answer]- Check
> $v = 3t^{2} - 4t + 3 \to v(2) =$ **7 m/s**
> $x = t^{3} - 2t^{2} + 3t \to x(2) =$ **6 m**

## When a depends on something else

The four equations assume that a never changes. In the real world it often does: air drag grows as you speed up, and a spring pulls harder the more it's stretched. Then you're left with an equation about *tiny* steps, and you have to add them up yourself. The trick is to get each variable on its own side before you integrate, because you can only add up what you know at every step.

> [!key] Pick the right start
> a depends on $t$: **$dv = a\,dt$**
> a depends on $v$: **$\frac{dv}{a} = dt$** (separate the variables)
> a depends on $x$: **$v\,dv = a\,dx$**

> [!question] Where does $v\,dv = a\,dx$ come from?
> Use the chain rule on $\frac{dv}{dt}$, going through $x$.

> [!answer]- Check
> $a = \frac{dv}{dt} = \frac{dv}{dx}\left(\frac{dx}{dt}\right) = v\left(\frac{dv}{dx}\right)$. So **$v\,dv = a\,dx$**.

> [!question] Example 3
> A boat's engine stops at $v_{0}$. The water slows it with $a = -kv$. Find $v(t)$.

> [!answer]- Check
> $\frac{dv}{v} = -k\,dt \to\ln v = -kt + \ln v_{0} \to$ **$v = v_{0}e^{-kt}$**

> [!question] Example 4
> Same boat. How far does it go before it stops?

> [!hint]- Two ways
> Integrate $v$ from 0 to $\infty$, or use $v\,dv = a\,dx$.

> [!answer]- Check
> $v\,dv = -kv\,dx \to dv = -k\,dx \to0 - v_{0} = -kx \to$ **$x = \frac{v_{0}}{k}$**. It takes forever, but covers a finite distance.

> [!mistake] What's wrong?
> "$a = 6t$, so $v = v_{0}$ + at $= v_{0} + 6t^{2}$."

> [!answer]- Check
> That equation is only for *constant* a. Integrate: $v = v_{0}$ + **$3t^{2}$**.

## More practice

> [!question] 1.
> $x(t) = 2t^3 - 9t^2 + 12t$. When is it at rest, and what's its acceleration then?

> [!answer]- Check
> $v = 6(t - 1)(t - 2)$: at **$t = 1$ and 2**. $a = 12t - 18$: **−6 and +6 m/s²**

> [!question] 2.
> $a(t) = 6t$, $v(0) = 2$ and $x(0) = 1$. $x(2)$ is
> a) 9 m
> b) 12 m
> c) 13 m
> d) 17 m

> [!answer]- Check
> **c) 13 m.** $v = 3t^2 + 2$ and $x = t^3 + 2t + 1$, so $8 + 4 + 1$. Each time you integrate, you need the starting value.

> [!question] 3.
> A car's acceleration is $a = -kv$, with $v = v_0$ at $t = 0$. Find $v(t)$.

> [!answer]- Check
> $\frac{dv}{v} = -k\,dt$, so **$v = v_0e^{-kt}$**
=== Unit 1 Kinematics/Notes 2, Vectors and Projectiles
> [!question] Warm up
> A ball is dropped as another is thrown sideways from the same height. Which lands first?

> [!answer]- Check
> **Together.** Sideways motion does nothing to the fall.

## Why the two directions ignore each other

Gravity pulls straight **down**. A downward force can change only how fast you move up or down. Nothing pushes the ball sideways, so its sideways speed has no reason to change.

So really you have two separate problems happening at the same time: a car driving at a steady speed (sideways), and a dropped ball (up and down). What connects them is the clock. The flight ends when the *falling* problem says so, and until then the sideways motion simply carries on.

## Two motions at once

> [!question] Fill in the gaps
> For a projectile, $a_{x} =$ ______ and $a_{y} =$ ______ . The only thing $x$ and $y$ share is ______ .

> [!answer]- Check
> **$0$**; **$-g$**; **time**

![[projectile.svg|Same sideways speed the whole way, changing speed up and down]]

> [!key] Position as a vector
> $r = x i + y j$, and $v = \frac{dr}{dt}$, one part at a time. **Speed** $= \sqrt{v_{x}^{2} + v_{y}^{2}}$

**Example 1 (worked).** A ball leaves a 20 m cliff at 15 m/s, sideways.

- Down: $20 = \frac{1}{2}(10)t^{2}$, so $t =$ **2.0 s**
- Across: $x = 15(2.0) =$ **30 m**
- Landing: $v_{x} = 15$ and $v_{y} = -20$, so the speed is $\sqrt{225 + 400} =$ **25 m/s**

> [!question] Example 2
> A ball is kicked at 25 m/s, with $\sin\theta= 0.6$ and $\cos\theta= 0.8$. Find (a) its time in the air (b) its range (c) its greatest height.

> [!answer]- Check
> $v_{0y} = 15$ and $v_{0x} = 20$.
> (a) $t = \frac{2(15)}{10} =$ **3.0 s**
> (b) $x = 20(3.0) =$ **60 m**
> (c) $h = \frac{15^{2}}{2 \cdot10} =$ **11.25 m**

> [!question] Example 3. With symbols
> Show that the range on level ground is $R = v_{0}^{2} \frac{\sin(2\theta)}{g}$, and find the best angle.

> [!answer]- Check
> $t = 2v_{0} \frac{\sin\theta}{g}$, so $R = v_{0} \cos\theta\cdot t = 2v_{0}^{2} \sin\theta\frac{\cos\theta}{g} = v_{0}^{2} \frac{\sin(2\theta)}{g}$.
> $\frac{dR}{d\theta} = 2v_{0}^{2} \frac{\cos(2\theta)}{g} = 0 \to2\theta= 90^{\circ} \to$ **$45^{\circ}$**

> [!question] Example 4. Given as functions
> $r(t) = (3t^{2}) i + (4t - t^{3}) j$. Find the velocity and speed at $t = 1$, and the acceleration at $t = 1$.

> [!answer]- Check
> $v = (6t) i + (4 - 3t^{2}) j =$ **$6 i + 1 j$**, speed $\sqrt{37} \approx$ **6.1 m/s**
> $a = 6 i - 6t j =$ **$6 i - 6 j$**

## Relative motion

> [!key] Add the velocities
> Velocity of A seen from the ground $=$ velocity of A seen from $B$ + velocity of $B$ seen from the ground

> [!question] Example 5
> A boat moves at 5.0 m/s through the water. The river flows east at 3.0 m/s. Which way must it point to go straight north, and how fast does it go?

> [!answer]- Check
> It points west of north with $\sin\theta= \frac{3}{5}$, so **$37^{\circ}$ west of north**. Its speed north is $\sqrt{25 - 9} =$ **4.0 m/s**.

## More practice

> [!question] 1.
> $\vec{r}(t) = 3t^2\hat{\imath} + (4t - 5t^2)\hat{\jmath}$. Find $\vec{v}$ and $\vec{a}$ at $t = 1$.

> [!answer]- Check
> $\vec{v} = 6t\hat{\imath} + (4 - 10t)\hat{\jmath} =$ **$6\hat{\imath} - 6\hat{\jmath}$**. $\vec{a} =$ **$6\hat{\imath} - 10\hat{\jmath}$**

> [!question] 2.
> A ball is thrown at 25 m/s, with $\sin\theta = 0.80$, toward a wall 30 m away. How high does it hit?

> [!answer]- Check
> $v_x = 15$, so 2.0 s. $y = 20(2.0) - 5(2.0)^2 =$ **20 m**, right at the top of its path

> [!question] 3.
> You swim straight across a river at 1.5 m/s, and the current's 2.0 m/s. Your speed seen from the bank is
> a) 0.5 m/s
> b) 1.5 m/s
> c) 2.5 m/s
> d) 3.5 m/s

> [!answer]- Check
> **c) 2.5 m/s.** The two are at right angles. How *long* you take depends only on the 1.5.
=== Unit 1 Kinematics/Examples, Step by Step
In Physics C the acceleration usually **isn't constant**, so $v = v_0 + at$ is out. Ask instead: *does $a$ depend on $t$, on $v$ or on $x$?* Each has its own trick.

## 1. $a$ depends on time: just differentiate or integrate

> $x(t) = 2t^3 - 9t^2 + 12t$ (in meters). When does it turn around? How far does it travel from 0 to 2 s?

- $v = 6t^2 - 18t + 12 = 6(t - 1)(t - 2)$: it stops at **1 s and 2 s**, and changes sign at each
- $x(0) = 0$, $x(1) = 5$, $x(2) = 4$
- Distance: $5 + 1 =$ **6 m**, though the displacement is only 4 m

## 2. $a$ depends on speed: separate

> A sled has $a = -kv^2$ and starts at $v_0$. Find $v(t)$.

- $\frac{dv}{dt} = -kv^2 \to \int_{v_0}^{v} \frac{dv}{v^2} = -\int_0^t k\,dt$
- $\frac{1}{v} - \frac{1}{v_0} = kt \to$ **$v = \frac{v_0}{1 + kv_0t}$**
- **Check:** $t = 0$ gives $v_0$, and after a long time 0

## 3. $a$ depends on place: use the chain rule

> $a = 4x$ (in m/s²), and the object starts at rest at $x = 1$ m. How fast is it at $x = 3$ m?

- $a = \frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt} = v\frac{dv}{dx}$, so $\int_0^v v\,dv = \int_1^3 4x\,dx$
- $\frac{1}{2}v^2 = 2(9 - 1) = 16 \to$ **$v = 5.7$ m/s**

> [!why] Where did the time go?
> You didn't know it, and weren't asked. $v\frac{dv}{dx}$ is a way to say "how much speed do I gain in each *meter*" instead of in each second. It's also where kinetic energy comes from.

## 4. A plane in the wind

![[jl-plane-wind.png|Plane in the air, plus air over the ground, gives plane over the ground]]

> A plane flies at 250 km/h through the air. The wind blows east at 70 km/h. How must it point to go due north, and how fast is it over the ground?

- Its westward part must cancel the wind: $250 \sin\theta = 70 \to$ **$16^\circ$ west of north**
- $\sqrt{250^2 - 70^2} =$ **240 km/h**

## 5. Splitting an acceleration

> A ball is thrown with $\vec{v} = 6\hat{i} + 8\hat{j}$ m/s. Just after the throw, how much of $g$ slows it down, and how much bends its path? How tight is the curve?

- Speed 10 m/s, and gravity points $-\hat{j}$. *Along* the motion: $-10\left(\frac{8}{10}\right) =$ **$-8.0$ m/s²**. *Across* it: $10\left(\frac{6}{10}\right) =$ **6.0 m/s²**
- $\frac{v^2}{r} = 6.0 \to r = \frac{100}{6.0} =$ **17 m**

> [!question] Your turn
> And at the very top of the flight?

> [!answer]- Check
> The velocity is $6\hat{i}$, so all of $g$ is *across*: $r = \frac{36}{10} =$ **3.6 m**. The path is tightest where it's slowest.
=== Unit 1 Kinematics/Practice
> [!question] 1.
> $v(t) = 4t - t^{2} \frac{m}{s}$. How far does the object travel from $t = 0$ to $t = 4$ s?

> [!answer]- Check
> $v \ge0$ the whole time. $\int_{0}^{4} (4t - t^{2})\,dt = 32 - \frac{64}{3} =$ **10.7 m**

> [!question] 2.
> For the same object, what's its greatest speed?

> [!answer]- Check
> $a = 4 - 2t = 0$ at $t = 2$, so $v =$ **4 m/s**

> [!question] 3.
> A car's $a(x) = 3x$ (in $\frac{m}{s^{2}}$), starting at rest at $x = 0$. How fast is it going at $x = 4$ m?

> [!answer]- Check
> $v\,dv = 3x\,dx \to\frac{1}{2}v^{2} = \frac{3}{2}(16) = 24 \to v = \sqrt{48} \approx$ **6.9 m/s**

> [!question] 4.
> A stone is thrown up at 20 m/s from a 25 m roof. When does it hit the ground?

> [!answer]- Check
> $0 = 25 + 20t - 5t^{2} \to t^{2} - 4t - 5 = 0 \to$ **5 s** ($-1$ makes no sense)

> [!question] 5.
> At the top of a projectile's path, what are its velocity and acceleration?

> [!answer]- Check
> Velocity is **horizontal, $v_{0} \cos\theta$**, not zero. Acceleration is still **$g$, downward**.

> [!question] 6.
> Two trains 300 m apart drive toward each other at 20 m/s and 10 m/s. When do they meet?

> [!answer]- Check
> They close in at 30 m/s: **10 s**

> [!question] 7. Explain
> A velocity-time graph is a curve that flattens out toward 30 m/s. What does the acceleration do?

> [!answer]- Check
> The slope starts large and shrinks **toward 0**. That's a falling object reaching terminal speed.
=== Unit 1 Kinematics/Quiz, 12 Points
**20 minutes. Notes closed.** Only count points for what's on your paper.

> [!question] 1. (5 points)
> A particle has $a(t) = 12 - 6t$, and starts from rest at $x = 0$.
> (a) Find $v(t)$. (b) When does it turn around? (c) How far from the start is it then?

> [!answer]- Solutions
> (a) 1 point: integrating. 1 point: **$v = 12t - 3t^{2}$**
> (b) 1 point: $v = 0$ at **$t = 4$ s**
> (c) 1 point: $x = 6t^{2} - t^{3}$. 1 point: $96 - 64 =$ **32 m**

> [!question] 2. (4 points)
> A ball is thrown from the ground at 50 m/s with $\sin\theta= 0.8$. It hits a wall 120 m away. How high up?

> [!answer]- Solutions
> 1 point: $v_{0x} = 30$ and $v_{0y} = 40$. 1 point: $t = \frac{120}{30} = 4$ s.
> 1 point: $y = 40(4) - 5(16)$. 1 point: **80 m**

> [!question] 3. (3 points)
> An object slows with $a = -bv^{2}$, starting at $v_{0}$. Find $v(t)$.

> [!answer]- Solutions
> 1 point: $\frac{dv}{v^{2}} = -b\,dt$. 1 point: $-\frac{1}{v} = -bt - \frac{1}{v_{0}}$. 1 point: **$v = \frac{v_{0}}{1 + bv_{0}t}$**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** do Notes 1's examples again with the answers covered.
=== Unit 1 Kinematics/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $x(t) = t^3 - 6t^2 + 9t$. When is the particle at rest?
   a) $t = 0$ and $t = 3$ s
   b) $t = 6$ s only
   c) $t = 2$ s only
   d) $t = 1$ and $t = 3$ s

> [!answer]- Check
> **d) $t = 1$ and $t = 3$ s.** $v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$.

2. When is that particle's *acceleration* zero?
   a) $t = 2$ s
   b) never
   c) $t = 3$ s
   d) $t = 1$ s

> [!answer]- Check
> **a) $t = 2$ s.** $a = 6t - 12$.

3. $a(t) = 6t$, and $v = 2$ m/s at $t = 0$. At $t = 2$ s, $v$ is
   a) 10 m/s
   b) 12 m/s
   c) 14 m/s
   d) 24 m/s

> [!answer]- Check
> **c) 14 m/s.** $2 + 3t^2$.

4. A boat has $a = -kv$. Its speed
   a) falls off exponentially
   b) falls in a straight line
   c) falls like $\frac{1}{t}$
   d) becomes zero after $\frac{1}{k}$ seconds

> [!answer]- Check
> **a) falls off exponentially.** $\frac{dv}{v} = -k\,dt$.

5. If $a$ is given as a function of $x$, you should begin with
   a) $a = v\frac{dv}{dx}$
   b) $v = v_0 + at$
   c) $a = \frac{dv}{dt}$, and integrate over $t$
   d) $x = v_0t + \frac{1}{2}at^2$

> [!answer]- Check
> **a) $a = v\frac{dv}{dx}$.** Then both sides can be integrated.

6. $\vec{r} = (2t)\hat{i} + (t^2)\hat{j}$. The speed at $t = 2$ s is
   a) $\sqrt{20}$ m/s
   b) $\sqrt{32}$ m/s
   c) 4 m/s
   d) 6 m/s

> [!answer]- Check
> **a) $\sqrt{20}$ m/s.** $\vec{v} = 2\hat{i} + 4\hat{j}$.

7. A ball is thrown at $\theta$ on level ground. For the longest range, $\theta$ is
   a) $30^\circ$
   b) $45^\circ$
   c) $60^\circ$
   d) $90^\circ$

> [!answer]- Check
> **b) $45^\circ$.** $R = \frac{v_0^2\sin2\theta}{g}$.

8. At the top of a projectile's path, its acceleration is
   a) opposite to its velocity
   b) zero
   c) at a right angle to its velocity
   d) along its velocity

> [!answer]- Check
> **c) at a right angle to its velocity.** $g$ points down, and it's moving sideways.

9. A plane points north at 200 km/h through air that blows east at 50 km/h. Over the ground it moves at
   a) 150 km/h
   b) 194 km/h
   c) 206 km/h
   d) 250 km/h

> [!answer]- Check
> **c) 206 km/h.** $\sqrt{200^2 + 50^2}$.

10. A car goes around a circle, speeding up. Its acceleration points
   a) outward
   b) straight ahead
   c) inward and forward
   d) straight at the center

> [!answer]- Check
> **c) inward and forward.** One part turns it, the other speeds it up.

## Free response, 7 points

A particle on the $x$-axis has $a(t) = 12 - 6t$ (m/s²), with $v = 0$ and $x = 0$ at $t = 0$. (a) Find $v(t)$ and $x(t)$. (b) When does it move fastest in the $+x$ direction? (c) When does it turn around, and where? (d) Find the distance traveled from 0 to 5 s.

## Solution

> [!answer]- Free response, scored
> **(a)** $v = 12t - 3t^2$ **[1]**, $x = 6t^2 - t^3$ **[1]**
> **(b)** $a = 0$ at **$t = 2$ s** **[1]**
> **(c)** $v = 3t(4 - t) = 0$ at **$t = 4$ s** **[1]**, at $x = 96 - 64 =$ **32 m** **[1]**
> **(d)** $x(5) = 25$ m, so it goes 32 forward and 7 back **[1]**: **39 m** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 2 Forces/Notes 1, Newton's Laws
> [!question] Warm up
> A hockey puck slides at a steady velocity on smooth ice. What's the net force on it?

> [!answer]- Check
> **Zero.** Forces don't keep things moving. They *change* motion.

## What Newton noticed

Push a book across a table and let go: it stops. So it seems that moving things need a push. But what stopped the book was another push, **friction**. On ice it slides much farther. Take away *all* the friction, and it would never stop.

- **First law.** Left alone, a thing keeps the velocity it has. Moving in a straight line needs no explanation. *Changing* does.
- **Second law.** What changes a velocity is a force. A bigger force changes it faster. A bigger mass resists more, so it changes more slowly: $a = \frac{F_{\text{net}}}{m}$.
- **Third law.** A push is always between *two* things. Push a wall, and your hand gets squashed, because the wall pushes you just as hard.

> [!why] If the pushes are equal, why does anything move?
> Because the two pushes act on **different objects**. A horse pulls a cart, and the cart pulls the horse back equally. But to find what the *cart* does, add up only the forces *on the cart*: the horse's pull, minus friction. The other force of the pair acts on the horse, and matters only for the horse.

> [!question] Fill in the gaps
> 1. With no net force, velocity is ______ .
> 2. $\sum F =$ ______ , separately in $x$ and in $y$.
> 3. If A pushes $B$, then $B$ pushes A with ______ force, ______ direction.

> [!answer]- Check
> **constant**; **$ma$** $\left(= \frac{dp}{dt}\right)$; **an equal**, **the opposite**

> [!key] Every force problem
> 1. **One object at a time.** Draw it as a dot.
> 2. Draw only *real* forces *on* it: gravity, normal, tension, friction, springs, pushes
> 3. Point one axis **along the acceleration**
> 4. $\sum F = ma$ for each axis
> 5. Solve with letters, and put numbers in last

> [!why] Why draw the diagram first, every time?
> The equation needs *every* force on the object and *no* force that isn't on it. Your eyes are better at checking that on a picture than in your head. Each arrow must have a "from": if you can't say what's doing the pushing, it isn't there.

**Example 1 (worked).** A 60 kg student stands on a scale in an elevator going up and speeding up at 2.0 m/s². What does the scale read?

- Forces: $N$ up, $mg$ down. Acceleration up.
- $N - mg = ma \to N = m(g + a) = 60(12) =$ **720 N**

> [!question] Example 2
> The same student: the elevator is going *up* but slowing down at 2.0 m/s². And if the cable snaps?

> [!answer]- Check
> Slowing while going up means a points *down*: $N = 60(10 - 2) =$ **480 N**. In free fall $a = g$, so $N =$ **$0$**.

> [!question] Example 3
> A lamp hangs from two strings, each $30^{\circ}$ above the horizontal. The lamp's weight is 40 N. Find each tension.

> [!answer]- Check
> $2T \sin30^{\circ} = 40 \to T =$ **40 N**. Each string pulls as hard as the lamp's whole weight, because they're so flat.

> [!question] Example 4. A force that changes
> A 2.0 kg cart starts from rest and feels $F(t) = 6t$ (in $N$). Find its velocity and position at $t = 2$ s.

> [!answer]- Check
> $a = 3t$, so $v = \frac{3}{2}t^{2} =$ **6 m/s** and $x = \frac{1}{2}t^{3} =$ **4 m**

> [!mistake] Which of these isn't a force?
> Weight, tension, "the force of motion", friction, normal

> [!answer]- Check
> "**The force of motion.**" If you can't say what object is doing the pushing, it isn't a force.

## More practice

> [!question] 1.
> A force $F = 12 - 3t$ acts on a 2.0 kg cart at rest. Find its greatest speed.

> [!answer]- Check
> $a = 6 - 1.5t = 0$ at $t = 4$. $v = 6(4) - 0.75(4)^2 =$ **12 m/s**

> [!question] 2.
> A 70 kg person is in an elevator that accelerates down at 2.0 m/s². The scale reads
> a) 140 N
> b) 560 N
> c) 700 N
> d) 840 N

> [!answer]- Check
> **b) 560 N.** $700 - N = 70(2.0)$.

> [!question] 3.
> Two blocks, 4.0 and 6.0 kg, touch on a smooth floor. You push the 4.0 kg one with 20 N. What force does it put on the other?

> [!answer]- Check
> $a = \frac{20}{10} = 2.0$. $6.0(2.0) =$ **12 N**
=== Unit 2 Forces/Notes 2, Friction, Ramps and Systems
> [!question] Warm up
> A 10 kg box sits on a floor with $\mu_{s} = 0.5$. You push sideways with 30 N, and it doesn't move. How big is the friction?

> [!answer]- Check
> **30 N.** Static friction only pushes as hard as it needs to, *up to* $\mu_{s}N = 50$ N.

## Where friction comes from

Even polished surfaces are rough up close, like two mountain ranges, one upside down on the other. They touch only at the tips, and there the atoms stick together a little. To slide, you have to keep tearing those contacts loose.

- **Press harder**, and the tips flatten, so more atoms touch. That's why friction grows with $N$.
- **A bigger area** doesn't matter. There are more tips, but each carries less weight. The real contact stays the same.
- **Standing still** gives the contacts time to settle in. That's why it takes more to *start* sliding than to keep sliding: $\mu_{s}$ is bigger than $\mu_{k}$.

> [!key] Friction
> Static: **$f \le\mu_{s}N$**. Kinetic (sliding): **$f = \mu_{k}N$**.
> $N$ isn't always $mg$. Find it from the axis where nothing accelerates.

## Ramps

The block can't move into the ramp, so its acceleration points along it. Tilt your axes that way, and all the motion is in one equation. In the other direction nothing moves, so those forces simply balance, and that gives you $N$.

> [!why] How do you check sine and cosine?
> Try $\theta= 0$, a flat table. Nothing should pull it along: $\sin0 = 0$ ✓. All of its weight presses down: $\cos0 = 1$ ✓.

![[ramp.svg|Tilt the axes: along the ramp, and straight out of it]]

> [!question] Fill in the gaps
> Along the ramp, gravity gives ______ . Into the ramp, it gives ______ , so $N =$ ______ .

> [!answer]- Check
> **$mg \sin\theta$**; **$mg \cos\theta$**; **$mg \cos\theta$**

**Example 1 (worked).** A block slides down a ramp with friction $\mu_{k}$. Find a.

$mg \sin\theta- \mu_{k}mg \cos\theta= ma \to$ **$a = g(\sin\theta- \mu_{k} \cos\theta)$**. The mass cancels.

> [!question] Example 2
> A ramp is tipped slowly. The block starts to slide at angle $\theta$. Find $\mu_{s}$.

> [!answer]- Check
> At the limit, $mg \sin\theta= \mu_{s}mg \cos\theta\to$ **$\mu_{s} = \tan\theta$**

## Connected objects

The string doesn't stretch, so both blocks have the same acceleration. And a light string has no mass worth moving, so it needs no net force: it pulls equally at both ends. Those two facts are what connects the two equations.

**Example 3 (worked).** $m_{1}$ sits on a smooth table, tied over a light pulley to a hanging $m_{2}$.

- On $m_{1}$: $T = m_{1}a$
- On $m_{2}$: $m_{2}g - T = m_{2}a$
- Add them, and $T$ cancels: **$a = \frac{m_{2}g}{m_{1} + m_{2}}$**, and **$T = \frac{m_{1}m_{2}g}{m_{1} + m_{2}}$**

> [!question] Example 4
> Two masses hang on either side of a light pulley: 3.0 kg and 2.0 kg. Find a and $T$.

> [!answer]- Check
> $a = \frac{(3 - 2)(10)}{5} =$ **2.0 m/s²**. From the 2 kg side: $T = 2(10 + 2) =$ **24 N**

> [!question] Check your answer
> Why must $T$ be *between* 20 N and 30 N?

> [!answer]- Check
> More than 20, or the 2 kg wouldn't speed up upward. Less than 30, or the 3 kg wouldn't speed up downward. This check takes five seconds.

> [!question] Example 5. Stacked
> A 1 kg book rides on a 4 kg sled, on smooth ice. $\mu_{s} = 0.4$ between them. How hard can you pull the *sled* before the book slips?

> [!hint]- What moves the book?
> Only friction. So its acceleration can't be bigger than $\mu_{s}g$.

> [!answer]- Check
> $a = \mu_{s}g = 4$ m/s². $F = (1 + 4)(4) =$ **20 N**

## More practice

> [!question] 1.
> A 10 kg block is on a 30° ramp with $\mu_k = 0.20$. Find its acceleration down.

> [!answer]- Check
> $g(\sin30° - 0.20\cos30°) = 10(0.500 - 0.173) =$ **3.3 m/s²**

> [!question] 2.
> 4.0 kg and 1.0 kg hang from a light pulley. The acceleration is
> a) 2.0 m/s²
> b) 6.0 m/s²
> c) 7.5 m/s²
> d) 10 m/s²

> [!answer]- Check
> **b) 6.0 m/s².** $\frac{(4.0 - 1.0)10}{5.0}$. The *difference* pulls, and *all* the mass has to move.

> [!question] 3.
> At which angle does a force $F$ pull a sled most easily, if there's friction $\mu$?

> [!answer]- Check
> You want the largest $\cos\theta + \mu\sin\theta$. Its derivative is zero when **$\tan\theta = \mu$**. Lifting a little takes weight off the snow.
=== Unit 2 Forces/Notes 3, Drag, Circles and Gravity
> [!question] Warm up
> A skydiver falls faster and faster. Then what happens, and why?

> [!answer]- Check
> Air resistance grows with speed until it equals $mg$. Then the net force is 0, and the speed stays the same: **terminal speed**.

## Drag: the classic exam problem

**Picture it first.** At the start it isn't moving, so there's no drag, and it falls with $a = g$. As it speeds up, drag grows and cancels more of gravity, so it speeds up *less and less*. At some speed drag equals the weight. Then there's no net force left, and it stays at that speed: **terminal velocity**. So before any calculus you know the shape of the answer: a curve that starts with slope $g$ and flattens out. The math has to agree.

**Example 1 (worked).** A ball is dropped, and the air pushes back with $F = -bv$. Find $v(t)$.

1. $mg - bv = m\left(\frac{dv}{dt}\right)$
2. Terminal speed: set $\frac{dv}{dt} = 0$, so $v_{\text{T}} =$ **$\frac{mg}{b}$**
3. Separate: $\frac{dv}{mg - bv} = \frac{dt}{m}$
4. Integrate: $-\frac{1}{b} \ln\left[\frac{mg - bv}{mg}\right] = \frac{t}{m}$
5. **$v = v_{\text{T}}(1 - e^{-bt/m})$**

> [!question] Do the checks
> What does the formula give at $t = 0$, and as $t \to\infty$? What's the acceleration at $t = 0$?

> [!answer]- Check
> **$0$** and **$v_{\text{T}}$**. $a = \frac{dv}{dt} = ge^{-bt/m}$, which is **$g$** at $t = 0$. Check the ends every time. It's quick, and it can earn a point.

> [!question] Example 2
> If the drag is $F = cv^{2}$ instead, what's the terminal speed?

> [!answer]- Check
> $mg = cv^{2} \to$ **$v_{\text{T}} = \sqrt{\frac{mg}{c}}$**

## Circles

## Why turning needs a force

Velocity is speed *and direction*. A car going around a curve at a steady 50 km/h has a changing velocity, because the direction keeps changing. Changing velocity is acceleration, and that needs a force.

Which way? Without a force the car would go straight on. To bend its path toward the middle of the curve, something must keep pulling it **toward the middle**, all the time.

How big? Going twice as fast, you turn through twice as big a change of velocity, *and* you do it in half the time. Two times two: that's why it's $v^{2}$. And a tighter circle (smaller $r$) turns you around sooner. Together: $\frac{v^{2}}{r}$.

> [!why] Then what throws you outward in a turning car?
> **Nothing.** Your body is going straight, as the first law says. The *car* turns, and its door comes toward you and pushes you inward. From inside the car, it feels as if you were thrown at the door.

> [!question] Fill in the gaps
> Moving in a circle needs a net force pointing ______ , of size ______ . "Centripetal force" isn't a new force. It's the ______ of the real ones.

> [!answer]- Check
> **toward the center**; **$\frac{mv^{2}}{r}$**; **sum**

**Example 3 (worked).** A 0.50 kg ball on a 0.80 m string swings in a vertical circle. What's the slowest speed at the top that keeps the string tight?

At the top, both $T$ and $mg$ point to the center: $T + mg = \frac{mv^{2}}{r}$. Slowest means $T = 0$: $v = \sqrt{gr} = \sqrt{8} \approx$ **2.8 m/s**

> [!question] Example 4
> A road curve of radius 50 m is flat, with $\mu_{s} = 0.8$. What's the top speed? What if the car's mass doubles?

> [!answer]- Check
> $\mu_{s}mg = \frac{mv^{2}}{r} \to v = \sqrt{\mu_{s}gr} = \sqrt{400} =$ **20 m/s**. The mass cancels: **the same**.

> [!question] Example 5
> The curve is banked at $\theta$ and icy, with no friction. Which speed needs no friction?

> [!answer]- Check
> $N \cos\theta= mg$ and $N \sin\theta= \frac{mv^{2}}{r}$. Divide: $\tan\theta= \frac{v^{2}}{rg} \to$ **$v = \sqrt{rg \tan\theta}$**

If the speed changes too, there's also a **tangential** part, $a_{\text{t}} = \frac{dv}{dt}$. The total is $\sqrt{a_{\text{c}}^{2} + a_{\text{t}}^{2}}$.

## Gravity

## Why gravity weakens with $r^{2}$

Imagine the pull spreading out evenly in all directions, like light from a bulb. At distance $r$ it's spread over a sphere of area $4\pi r^{2}$. Go twice as far, and the same total is spread over four times the area. So it's a quarter as strong. Three times as far, a ninth.

> [!why] Why do heavy and light things fall equally fast?
> The Earth pulls a 10 kg ball ten times as hard as a 1 kg ball. But the 10 kg ball is also ten times as hard to get moving. The two effects cancel *exactly*: $a = \frac{mg}{m} = g$.

> [!why] Why do astronauts float?
> Not because there's no gravity. At the space station it's still about 90% as strong as here. They're **falling**, together with the station, all the time. They also move sideways so fast (7.7 km/$s$) that the Earth curves away under them as quickly as they fall. That's what an orbit is.

> [!key] Newton's law of gravity
> $F = \frac{Gm_{1}m_{2}}{r^{2}}$, so **$g = \frac{GM}{r^{2}}$** outside a planet. $r$ is from the *center*.
> Inside a uniform planet, only the mass *closer in* counts, so $g$ grows in proportion to $r$.

> [!question] Example 6
> How fast must a satellite go in a circular orbit of radius $r$? How long is one orbit?

> [!answer]- Check
> $\frac{GMm}{r^{2}} = \frac{mv^{2}}{r} \to$ **$v = \sqrt{\frac{GM}{r}}$**
> $T = \frac{2\pi r}{v}$, so **$T^{2} = \frac{4\pi^{2}r^{3}}{GM}$**, Kepler's third law

## More practice

> [!question] 1.
> A ball falls with drag $bv$. Write the differential equation, and find the terminal speed.

> [!answer]- Check
> **$m\frac{dv}{dt} = mg - bv$**. Zero acceleration: **$v_T = \frac{mg}{b}$**

> [!question] 2.
> With $\tau = \frac{m}{b}$, after one $\tau$ its speed is
> a) half of it
> b) 63% of the terminal speed
> c) 37% of it
> d) all of it

> [!answer]- Check
> **b) 63% of the terminal speed.** $1 - e^{-1}$. It's the same curve as a charging capacitor.

> [!question] 3.
> A satellite's orbit is moved to 4 times the radius. How do its speed and period change?

> [!answer]- Check
> $v = \sqrt{\frac{GM}{r}}$: **half**. $T^2 \propto r^3$: $\sqrt{64} =$ **8 times** longer.
=== Unit 2 Forces/Examples, Step by Step
Everything here in letters. An answer in letters can be *checked*: put in an extreme case, and see if it makes sense.

## 1. A block pulled up a ramp by a hanging mass

![[jl-ramp-forces.png|Forces on the block while it slides up: friction points down the ramp]]

> $M$ hangs from a string over a light pulley, and pulls $m$ up a ramp ($\theta$, $\mu_k$). Find $a$.

- Hanging: $Mg - T = Ma$. On the ramp: $T - mg\sin\theta - \mu_kmg\cos\theta = ma$
- Add: **$a = \frac{M - m\sin\theta - \mu_km\cos\theta}{M + m}g$**
- **Check:** $m \to 0$ gives $g$, free fall. $\theta = 90^\circ$ gives $\frac{M - m}{M + m}g$, two weights over a pulley. Both right.

## 2. The best angle to pull

> You drag a box at a steady speed with a rope at an angle $\theta$ above the floor. Which angle needs the smallest force?

- $F\cos\theta = \mu(mg - F\sin\theta) \to F = \frac{\mu mg}{\cos\theta + \mu\sin\theta}$
- $F$ is smallest when the bottom is biggest: $-\sin\theta + \mu\cos\theta = 0 \to$ **$\tan\theta = \mu$**

> [!why] Why not simply pull straight ahead?
> Lifting a little takes weight off the floor, and that saves friction. At first you gain more than you lose. Beyond that angle you're mostly lifting, and too little is left to pull.

## 3. A force that changes with time

> $F = 12 - 3t^2$ (in N) acts on a 2.0 kg cart at rest. When is it fastest, and how fast?

- Fastest when $a = 0$: $t = 2.0$ s
- $v = \frac{1}{2.0}\int_0^2 (12 - 3t^2)\,dt = \frac{24 - 8}{2.0} =$ **8.0 m/s**

## 4. Falling through air

![[jl-terminal.png|The slope is the acceleration. It starts at g and fades to nothing.]]

> [!question] Think
> Two balls have the same size and shape, but one is heavier. Which has the higher terminal speed? With $F = bv^2$, by how much, if it's 4 times as heavy?

> [!answer]- Check
> The heavier one: it needs more drag to balance its weight. $mg = bv^2 \to v = \sqrt{\frac{mg}{b}}$, so 4 times the mass gives **twice** the speed.

## 5. A banked curve

![[jl-banked.jpg|Too slow for this curve: the car tends to slide down, so friction points up the bank]]

> $r = 100$ m and $\tan\theta = 0.25$. (a) At which speed is no friction needed? (b) How fast can it go with $\mu_s = 0.40$?

- (a) Up: $N\cos\theta = mg$. Inward: $N\sin\theta = \frac{mv^2}{r}$. Divide: $v = \sqrt{rg\tan\theta} =$ **16 m/s**
- (b) At top speed friction points *down* the bank: $v^2 = rg\frac{\tan\theta + \mu}{1 - \mu\tan\theta} = 1000\left(\frac{0.65}{0.90}\right) \to$ **27 m/s**

## 6. Inside a planet

![[jl-gravity-inside.png|For an even planet: a straight line inside, and one over r squared outside]]

> [!question] Your turn
> How strong is gravity halfway down to the center, and at two radii from the center? Why is it *less* inside?

> [!answer]- Check
> **Half** as strong, and **a quarter**. Inside, only the mass *below* you counts, because the shell above you pulls equally in all directions. That mass goes with $r^3$, divided by $r^2$: just $r$.
=== Unit 2 Forces/Practice
> [!question] 1.
> A 5.0 kg block is pulled along a floor by a 30 N rope angled up, with $\sin\theta= 0.6$. $\mu_{k} = 0.25$. Find a.

> [!hint]- $N$ isn't $mg$ here
> The rope lifts a little.

> [!answer]- Check
> $N = 50 - 18 = 32$. Friction $= 8$. $a = \frac{24 - 8}{5} =$ **3.2 m/s²**

> [!question] 2.
> Blocks of 2 kg and 3 kg touch on a smooth floor. You push the 2 kg one with 20 N. What force does it put on the 3 kg one?

> [!answer]- Check
> $a = \frac{20}{5} = 4$, so $3(4) =$ **12 N**

> [!question] 3.
> A 4 kg object has $v(t) = 3t^{2} - t$. Find the net force at $t = 2$ s.

> [!answer]- Check
> $a = 6t - 1 = 11 \to$ **44 N**

> [!question] 4.
> A car goes over a hill of radius 40 m. At what speed do the riders feel weightless at the top?

> [!answer]- Check
> $mg - N = \frac{mv^{2}}{r}$ with $N = 0$: $v = \sqrt{gr} =$ **20 m/s**

> [!question] 5.
> A satellite moves out to 4 times its orbit's radius. What happens to its speed and its period?

> [!answer]- Check
> Speed **halves**. $T^{2} \propto r^{3}$, so the period is **8 times** longer.

> [!question] 6.
> A bead falls through oil, with drag $F = bv$, $b = 0.20$ kg/s and $m = 0.010$ kg. Find its terminal speed, and the time constant.

> [!answer]- Check
> $v_{\text{T}} = \frac{mg}{b} = \frac{0.1}{0.2} =$ **0.50 m/s**. $\frac{m}{b} =$ **0.050 s**

> [!question] 7. Explain
> A book lies on a table. Are its weight and the normal force a third-law pair?

> [!answer]- Check
> **No.** Both act *on the book*. The partner of the book's weight is the book's pull on the Earth.
=== Unit 2 Forces/Quiz, 14 Points
**25 minutes. Notes closed.**

> [!question] 1. (5 points)
> A block of mass $M$ on a ramp (angle $\theta$, friction $\mu$) is tied over a light pulley to a hanging mass m. The block slides *up*.
> (a) Write Newton's second law for each. (b) Find a.

> [!answer]- Solutions
> (a) 1 point: $mg - T = ma$. 2 points: $T - Mg \sin\theta- \mu Mg \cos\theta= Ma$ (one for each of the last two forces)
> (b) 1 point: adding to get rid of $T$. 1 point: **$a = \frac{g(m - M \sin\theta- \mu M \cos\theta)}{m + M}$**

> [!question] 2. (5 points)
> An object of mass m moves at $v_{0}$ when a force $F = -bv$ starts to act. There are no other forces.
> (a) Write the differential equation. (b) Solve for $v(t)$. (c) Find the total distance it goes.

> [!answer]- Solutions
> (a) 1 point: **$m\left(\frac{dv}{dt}\right) = -bv$**
> (b) 1 point: separating. 1 point: **$v = v_{0}e^{-bt/m}$**
> (c) 1 point: $\int_{0}^{\infty} v\,dt$. 1 point: **$\frac{mv_{0}}{b}$**

> [!question] 3. (4 points)
> A 0.20 kg ball goes around a vertical circle of radius 0.90 m. At the bottom it moves at 6.0 m/s. Find the tension there, and say why it's more than $mg$.

> [!answer]- Solutions
> 1 point: $T - mg = \frac{mv^{2}}{r}$. 1 point: $T = 2 + \frac{0.2(36)}{0.9}$. 1 point: **10 N**
> 1 point: **the net force must point up, toward the center, so $T$ has to be bigger than $mg$**

**12 or more:** go on. **9 to 11:** redo what you missed tomorrow. **Under 9:** draw ten free-body diagrams, nothing else. That's nearly always where it goes wrong.
=== Unit 2 Forces/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $x(t) = 3t^2 + 2t$ for a 2.0 kg object. The net force is
   a) 3.0 N
   b) 6.0 N
   c) 12 N
   d) 16 N

> [!answer]- Check
> **c) 12 N.** $a = 6$ m/s².

2. A force $F = 6t$ acts on a 3.0 kg cart at rest. Its speed at $t = 2$ s is
   a) 2.0 m/s
   b) 4.0 m/s
   c) 8.0 m/s
   d) 12 m/s

> [!answer]- Check
> **b) 4.0 m/s.** $\int_0^2 2t\,dt$.

3. A block is pressed against a wall by a horizontal force $F$. The least $F$ that holds it is
   a) $mg$
   b) $\frac{mg}{\mu_s}$
   c) $\frac{\mu_s}{mg}$
   d) $\mu_smg$

> [!answer]- Check
> **b) $\frac{mg}{\mu_s}$.** $\mu_sF = mg$.

4. A block slides *up* a rough ramp and then back down. Its acceleration is
   a) the same both ways
   b) bigger on the way down
   c) zero at the top
   d) bigger on the way up

> [!answer]- Check
> **d) bigger on the way up.** Going up, friction and gravity both point down the ramp.

5. Drag is $F = -bv$. A falling ball's terminal speed is
   a) $\frac{m}{b}$
   b) $\frac{b}{mg}$
   c) $\sqrt{\frac{mg}{b}}$
   d) $\frac{mg}{b}$

> [!answer]- Check
> **d) $\frac{mg}{b}$.** Drag equals weight.

6. Its time constant is
   a) $bm$
   b) $\frac{b}{m}$
   c) $\frac{m}{b}$
   d) $\frac{mg}{b}$

> [!answer]- Check
> **c) $\frac{m}{b}$.** $m\frac{dv}{dt} = mg - bv$.

7. A curve of radius $r$ is banked at $\theta$, without friction. The right speed is
   a) $rg\tan\theta$
   b) $\sqrt{rg\tan\theta}$
   c) $\sqrt{rg\sin\theta}$
   d) $\sqrt{\frac{rg}{\tan\theta}}$

> [!answer]- Check
> **b) $\sqrt{rg\tan\theta}$.** $N\sin\theta = \frac{mv^2}{r}$ and $N\cos\theta = mg$.

8. A ball on a string goes around a vertical circle. The tension is greatest
   a) at the sides
   b) at the top
   c) It's the same everywhere
   d) at the bottom

> [!answer]- Check
> **d) at the bottom.** There it must carry the weight and turn the ball, at its fastest.

9. Halfway to the center of an even planet, gravity is
   a) 4 times as strong
   b) a quarter as strong
   c) twice as strong
   d) half as strong as at the surface

> [!answer]- Check
> **d) half as strong as at the surface.** Only the mass below counts: $g \propto r$.

10. Blocks $m$ and $2m$ touch on a smooth floor. You push on $m$ with $F$, toward $2m$. The force between them is
   a) $\frac{1}{2}F$
   b) $\frac{2}{3}F$
   c) $F$
   d) $\frac{1}{3}F$

> [!answer]- Check
> **b) $\frac{2}{3}F$.** $a = \frac{F}{3m}$, and it has to move $2m$.

## Free response, 8 points

A block of mass $m$ slides on a level floor through a film of oil. The only horizontal force is $F = -bv$. At $t = 0$ it moves at $v_0$. (a) Write its differential equation. (b) Derive $v(t)$. (c) Derive the total distance it slides. (d) Sketch $v$ and $a$ against $t$. (e) A second block has twice the mass and the same $v_0$. How do the initial acceleration and the total distance compare?

## Solution

> [!answer]- Free response, scored
> **(a)** $m\frac{dv}{dt} = -bv$ **[1]**
> **(b)** $\int_{v_0}^{v}\frac{dv}{v} = -\frac{b}{m}\int_0^t dt$ **[1]** $\to$ $v = v_0e^{-bt/m}$ **[1]**
> **(c)** $\int_0^\infty v\,dt$ **[1]** $= \frac{mv_0}{b}$ **[1]**
> **(d)** $v$ starts at $v_0$ and dies away to 0. $a$ starts at $-\frac{bv_0}{m}$ and rises to 0 **[1]**
> **(e)** **Half** the acceleration **[1]** and **twice** the distance **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 3 Energy/Notes 1, Work
> [!question] Warm up
> You hold a heavy bag still for a minute. How much work do you do on it?

> [!answer]- Check
> **None.** It doesn't move. (Your muscles use energy, but none goes into the bag.)

## Why "force times distance"

Hold a heavy bag still, and you get tired, but the bag gains nothing. Lift it, and it gains the ability to fall and do damage. So what counts is a force that acts *while something moves*. Lift it twice as high, and you've given it twice as much. Lift something twice as heavy, twice as much again. That's $Fd$.

**Where $\frac{1}{2}mv^{2}$ comes from.** Push a mass $m$ from rest with a steady force. From $v^2 = 2ad$ you get $d = \frac{v^{2}}{2a}$. The work is $Fd = (ma) \times\frac{v^{2}}{2a} =$ **$\frac{1}{2}mv^{2}$**. So kinetic energy is simply *the work it took to get it going*, and also the work you'll have to do to stop it.

> [!why] Why does twice the speed need four times the stopping distance?
> The brakes can push only so hard. Twice the speed means four times the energy to get rid of, and with the same force that takes **four times the distance**. In that extra distance, you're also going faster.

> [!question] Fill in the gaps
> A constant force does $W =$ ______ . A changing one does $W =$ ______ , which is the ______ under a force-position graph.
> A force at $90^{\circ}$ to the motion does ______ work.

> [!answer]- Check
> **$Fd \cos\theta$**; **$\int F\,dx$**; **area**; **no**

> [!key] Work-energy theorem
> **$W_{\text{net}} = \Delta K$**, with $K = \frac{1}{2}mv^{2}$
> Why: $\int ma\,dx = \int mv\,dv = \frac{1}{2}mv^{2} - \frac{1}{2}mv_{0}^{2}$. It's $v\,dv = a\,dx$ from Unit 1, times m.

When the force changes along the way, no single $F$ fits. So cut the path into steps so short that $F$ is nearly constant in each. Each step does F dx of work. Add them up: $\int F\,dx$.

**Example 1 (worked).** A 2.0 kg cart at rest feels $F(x) = 6x + 2$ (in $N$) from $x = 0$ to $x = 3$ m. How fast is it going?

- $W = \int_{0}^{3} (6x + 2)\,dx = 27 + 6 = 33$ J
- $\frac{1}{2}(2)v^{2} = 33 \to v = \sqrt{33} \approx$ **5.7 m/s**

> [!question] Example 2
> How much work does it take to stretch a spring $(F = kx)$ from 0 to $x$? And from $x$ to $2x$?

> [!answer]- Check
> $\int_{0}^{x} kx\,dx =$ **$\frac{1}{2}kx^{2}$**. From $x$ to $2x$: $\frac{1}{2}k(4x^{2} - x^{2}) =$ **$\frac{3}{2}kx^{2}$**, three times as much.

> [!question] Example 3
> A 4.0 kg box moving at 5.0 m/s slides to a stop in 2.5 m. Find $\mu_{k}$.

> [!answer]- Check
> $-\mu_{k}mgd = -\frac{1}{2}mv^{2} \to\mu_{k} = \frac{v^{2}}{2gd} = \frac{25}{50} =$ **$0.50$**

> [!question] Example 4. In two dimensions
> $F = 3 i + 4 j$ (in $N$) acts while an object moves by $2 i - 1 j$ (in m). Find the work.

> [!answer]- Check
> Multiply matching parts: $3(2) + 4(-1) =$ **2 J**

> [!mistake] What's wrong?
> "The normal force holds the box up, so it does positive work as the box slides along the floor."

> [!answer]- Check
> It points straight up, and the box moves sideways. At $90^{\circ}$, the work is **zero**.

## More practice

> [!question] 1.
> $F(x) = 6x - x^2$ N acts from 0 to 6 m. Find the work.

> [!answer]- Check
> $\left[3x^2 - \frac{x^3}{3}\right]_0^6 = 108 - 72 =$ **36 J**

> [!question] 2.
> A spring needs 4.0 J to be stretched 10 cm. To stretch it from 10 cm to 20 cm takes
> a) 4.0 J
> b) 8.0 J
> c) 12 J
> d) 16 J

> [!answer]- Check
> **c) 12 J.** 20 cm takes $4(4.0) = 16$ in all, and 4 are done already. It gets harder as you go.

> [!question] 3.
> A 2.0 kg block at 3.0 m/s is pushed by $F = 4x$ from $x = 0$ to 4 m, on a smooth floor. Find its speed.

> [!answer]- Check
> $W = 32$ J. $\frac{1}{2}(2.0)v^2 = 9.0 + 32$: **6.4 m/s**
=== Unit 3 Energy/Notes 2, Potential Energy and Conservation
> [!question] Warm up
> Two slides start at the same height, one steep and one gentle, with no friction. Where are you faster at the bottom?

> [!answer]- Check
> **The same.** Only the height matters: $mgh = \frac{1}{2}mv^{2}$.

## Conservative forces

## Why energy is worth tracking

Drop a ball, and gravity does work on it: $mgh$. It gains exactly that much kinetic energy. Throw it up, and gravity takes the same amount back. So it's useful to say that energy was never lost, only **stored**: high up, it's *potential* energy, and when falling, kinetic.

That gives you a shortcut. With forces, you'd have to follow the motion through every bump of a roller coaster. With energy, you compare only the **start and the end**. What happened between doesn't matter, as long as friction didn't take a share.

> [!why] Where does energy go when there's friction?
> Into the atoms. The surfaces rub, and their atoms shake faster: they get warm. The energy still exists, but it's spread over billions of billions of atoms, all shaking in different directions. You can't get them to agree to push the same way again. That's why nobody calls it *stored*.

> [!question] Fill in the gaps
> For a conservative force, the work doesn't depend on the ______ . Gravity and springs are. ______ isn't.

> [!answer]- Check
> **path**; **Friction**

**Why the minus sign.** Things are pushed toward *lower* potential energy, as a ball rolls downhill. If $U$ gets bigger to the right, $\frac{dU}{dx}$ is positive, and the force must point to the *left*. The steeper the hill, the harder the push. So a graph of $U$ is a landscape. Imagine a marble on it, and you can see every motion: valleys are stable, hilltops aren't, and the marble turns back where the ground gets as high as its total energy.

> [!key] Force and potential energy
> **$F = -\frac{dU}{dx}$**, and $\Delta U = -\int F\,dx$
> Objects are pushed *downhill* on a graph of $U$.

> [!question] Example 1. Check it on ones you know
> Differentiate $U = mgy$, $U = \frac{1}{2}kx^{2}$ and $U = -\frac{Gm_{1}m_{2}}{r}$.

> [!answer]- Check
> $F =$ **$-mg$** $\cdot F =$ **$-kx$** $\cdot F =$ **$-\frac{Gm_{1}m_{2}}{r^{2}}$**. All three come back.

**Example 2 (worked).** $U(x) = x^{3} - 3x$ (in J). Where is a particle in equilibrium? Which one is stable?

- $F = -\frac{dU}{dx} = -(3x^{2} - 3) = 0$ at $x = 1$ and $x = -1$
- $\frac{d^{2}U}{dx^{2}} = 6x$. At $x = 1$ it's positive, a valley: **stable**. At $x = -1$ it's a hilltop: **unstable**.

![[potential-well.svg|A particle can only be where its total energy is above U]]

> [!question] Example 3
> A particle has total energy $E$ on that graph. What's true where $U = E$? Where is it fastest?

> [!answer]- Check
> Where $U = E$, $K = 0$: it stops and **turns around**. It's fastest where $U$ is **lowest**.

## Conservation

> [!key] The one equation
> **$K_{1} + U_{1} + W_{\text{other}} = K_{2} + U_{2}$**, where $W_{\text{other}}$ is work by friction, motors and pushes

> [!question] Example 4
> A 2.0 kg block slides from rest down a rough ramp, dropping 3.0 m. It reaches the bottom at 6.0 m/s. How much energy went into heat?

> [!answer]- Check
> $mgh = 60$ J. $\frac{1}{2}mv^{2} = 36$ J. **24 J**

> [!question] Example 5
> A block is let go at height $h$ and goes around a loop of radius $R$. How big must $h$ be for it to stay on at the top?

> [!hint]- Two ideas
> At the top, the slowest speed is $v^{2} = gR$. Then use energy.

> [!answer]- Check
> $mgh = mg(2R) + \frac{1}{2}m(gR) \to$ **$h = \frac{5}{2}R$**

> [!question] Example 6. Leaving a planet
> How fast must you go to escape a planet of mass $M$ and radius $R$?

> [!answer]- Check
> $\frac{1}{2}mv^{2} - \frac{GMm}{R} = 0 \to$ **$v = \sqrt{\frac{2GM}{R}}$**

## Power

> [!key] Power
> **$P = \frac{dW}{dt} = Fv$** (when $F$ points along $v$)

> [!question] Example 7
> A 1000 kg car climbs a hill at a steady 20 m/s, rising 1 m for every 10 m of road. Friction is 500 N. Find the engine's power.

> [!answer]- Check
> $F = mg(0.1) + 500 = 1500$ N. $P = 1500(20) = 30{,}000$ W $=$ **30 kW**

## More practice

> [!question] 1.
> $U(x) = 2x^3 - 6x$ J. Find the equilibrium points, and say which is stable.

> [!answer]- Check
> $F = -(6x^2 - 6) = 0$ at $x = \pm1$. $U'' = 12x$: positive at **1, stable** (a valley); negative at **−1, unstable** (a hilltop).

> [!question] 2.
> Where a graph of $U(x)$ is steepest,
> a) the energy is zero
> b) the force is largest
> c) the speed is largest
> d) the force is zero

> [!answer]- Check
> **b) the force is largest.** $F = -\frac{dU}{dx}$: the slope, pointing downhill.

> [!question] 3.
> A block starts from rest at the top of a smooth sphere of radius $R$. At what height does it leave?

> [!answer]- Check
> $mg\cos\theta = \frac{mv^2}{R}$, and $v^2 = 2gR(1 - \cos\theta)$. So $\cos\theta = \frac{2}{3}$: **$\frac{2}{3}R$ above the center**.
=== Unit 3 Energy/Examples, Step by Step
Work is an **integral**, and force is the **slope** of the potential energy, downhill: $F = -\frac{dU}{dx}$.

## 1. Work by a changing force

> $F(x) = 6x^2 + 2$ (in N) pushes a 2.5 kg cart from rest at $x = 0$ to $x = 2$ m. How fast is it?

- $W = \int_0^2 (6x^2 + 2)\,dx = 16 + 4 = 20$ J
- $20 = \frac{1}{2}(2.5)v^2 \to$ **4.0 m/s**

## 2. Reading a potential energy

> $U(x) = x^3 - 12x$ (in J). Where can the particle rest, and where would it *stay*?

- $F = -3x^2 + 12 = 0 \to x = \pm2$ m
- $U'' = 6x$. At $x = +2$ it's positive, a valley: **stable**. At $x = -2$ it's a hilltop: **unstable**

> [!why] Why is a valley stable?
> Push the particle a little to the right in a valley: there $U$ rises, so the force points left, back down. On a hilltop, any push sends it *away*. You can see it with a marble and a bowl, right way up and upside down.

## 3. Hang it gently, or drop it?

![[jl-spring-hang.png|A mass is hung on a spring]]

> A mass $m$ is attached to a hanging spring. How far does it stretch if you (a) lower it by hand until it hangs still (b) just let go?

- (a) Forces balance: $kx = mg \to$ **$x = \frac{mg}{k}$**
- (b) At the lowest point it's at rest, so energy: $mgx = \frac{1}{2}kx^2 \to$ **$x = \frac{2mg}{k}$**, twice as far

> [!mistake] "At the lowest point the forces are balanced"
> In (b) they aren't: the spring pulls with $2mg$. It's only *stopped for an instant*, and is about to shoot up. Zero speed isn't zero acceleration.

## 4. Falling off a loop

![[jl-loop-leave.png|Let go from a height of 2R, it can't make it around]]

> A block is let go at a height $2R$, without friction. Where does it leave the track?

- Leaving means $N = 0$, so gravity's inward part does all the turning: $mg\cos\theta = \frac{mv^2}{R}$
- Energy from the start: $mg(2R) = mg(R + R\cos\theta) + \frac{1}{2}mv^2 \to v^2 = 2gR(1 - \cos\theta)$
- Together: $\cos\theta = 2 - 2\cos\theta \to$ **$\cos\theta = \frac{2}{3}$**, at a height of $\frac{5}{3}R$

## 5. An engine with constant power

> A 1000 kg car has a steady 50 kW reaching its wheels, and starts from rest. How fast is it after 4.0 s?

- $Pt = \frac{1}{2}mv^2 \to v = \sqrt{\frac{2(50000)(4.0)}{1000}} =$ **20 m/s**

> [!question] Your turn
> Is its acceleration constant? How fast is it after 16 s?

> [!answer]- Check
> **No.** $v$ goes with $\sqrt{t}$, so the acceleration fades. After 4 times as long it's only twice as fast: **40 m/s**. And $F = \frac{P}{v}$: the faster it goes, the weaker the same engine can push.
=== Unit 3 Energy/Practice
> [!question] 1.
> $F(x) = 12 - 3x^{2}$ (in $N$) acts on a 1 kg object starting from rest at $x = 0$. Where is it fastest?

> [!answer]- Check
> It speeds up while $F > 0$, so it's fastest where $F = 0$: **$x = 2$ m**

> [!question] 2.
> How fast is the object in question 1 at that point?

> [!answer]- Check
> $W = \int_{0}^{2} (12 - 3x^{2})\,dx = 24 - 8 = 16 \to v = \sqrt{32} \approx$ **5.7 m/s**

> [!question] 3.
> A 0.50 kg block presses a spring ($k = 200$ N/m) in by 0.10 m and is let go on a smooth floor. How fast does it leave?

> [!answer]- Check
> $\frac{1}{2}(200)(0.01) = 1$ J $= \frac{1}{2}(0.5)v^{2} \to$ **2.0 m/s**

> [!question] 4.
> A pendulum of length 1.8 m swings down from horizontal. Find its speed at the bottom, and the tension in terms of $mg$.

> [!answer]- Check
> $v = \sqrt{2gL} =$ **6.0 m/s**. $T - mg = \frac{mv^{2}}{L} = 2mg \to$ **$T = 3mg$**

> [!question] 5.
> $U(r) = \frac{A}{r^{2}} - \frac{B}{r}$. At which $r$ is the force zero?

> [!answer]- Check
> $\frac{dU}{dr} = -\frac{2A}{r^{3}} + \frac{B}{r^{2}} = 0 \to$ **$r = \frac{2A}{B}$**

> [!question] 6.
> A constant power $P$ pushes a cart of mass m from rest, with no friction. Find $v(t)$.

> [!answer]- Check
> $Pt = \frac{1}{2}mv^{2} \to$ **$v = \sqrt{\frac{2Pt}{m}}$**. The force $F = \frac{P}{v}$ keeps shrinking.

> [!question] 7. Explain
> A satellite moves to a lower circular orbit. Does its kinetic energy go up or down? And its total energy?

> [!answer]- Check
> $K = \frac{GMm}{2r}$ goes **up**. $E = -\frac{GMm}{2r}$ goes **down** (more negative).
=== Unit 3 Energy/Quiz, 13 Points
**20 minutes. Notes closed.**

> [!question] 1. (6 points)
> A particle of mass 2.0 kg moves along $x$ with $U(x) = 2x^{2} - 8x$ (in J). At $x = 0$ it moves at 1.0 m/s.
> (a) Find $F(x)$. (b) Where is the equilibrium, and is it stable? (c) Find its greatest speed.

> [!answer]- Solutions
> (a) 1 point: $F = -\frac{dU}{dx}$. 1 point: **$F = 8 - 4x$**
> (b) 1 point: **$x = 2$ m**. 1 point: **stable, because $\frac{d^{2}U}{dx^{2}} = 4 > 0$**
> (c) 1 point: $E = 1 + 0 = 1$ J, and $U(2) = -8$ J. 1 point: $K = 9 = \frac{1}{2}(2)v^{2} \to$ **3.0 m/s**

> [!question] 2. (4 points)
> A block of mass m slides from height $h$ down a smooth curve, then across a rough floor $(\mu)$. A spring at distance $d$ stops it, pressed in by $x$. Friction acts under the spring too. Write the equation you'd solve for $x$.

> [!answer]- Solutions
> 1 point: mgh. 1 point: $\frac{1}{2}kx^{2}$. 2 points: friction over the *whole* path. **$mgh - \mu mg(d + x) = \frac{1}{2}kx^{2}$**

> [!question] 3. (3 points)
> A 1200 kg car goes from rest to 30 m/s in 9.0 s. Find its average power.

> [!answer]- Solutions
> 1 point: $\Delta K = \frac{1}{2}(1200)(900)$. 1 point: 540,000 J. 1 point: $\div9.0 =$ **60 kW**

**11 or more:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** for each problem, first list the kinds of energy at the start and at the end. Then write the equation.
=== Unit 3 Energy/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $F(x) = 4x^3$ acts from $x = 0$ to $x = 2$ m. The work is
   a) 16 J
   b) 32 J
   c) 48 J
   d) 64 J

> [!answer]- Check
> **a) 16 J.** $[x^4]_0^2$.

2. $U(x) = 5x^2 - 20x$. The force at $x = 1$ is
   a) $-15$ N
   b) $-10$ N
   c) $+10$ N
   d) $+15$ N

> [!answer]- Check
> **c) $+10$ N.** $F = -(10x - 20)$.

3. Where's that particle in equilibrium, and what kind?
   a) $x = 2$, unstable
   b) $x = 0$, stable
   c) $x = 2$, stable
   d) $x = 4$, unstable

> [!answer]- Check
> **c) $x = 2$, stable.** $U'' = 10 > 0$: a valley.

4. $\vec{F} = 2\hat{i} + 3\hat{j}$ and $\vec{d} = 4\hat{i} - 1\hat{j}$. The work is
   a) 5 J
   b) 11 J
   c) 14 J
   d) 20 J

> [!answer]- Check
> **a) 5 J.** $8 - 3$.

5. Which force is *not* conservative?
   a) Kinetic friction
   b) Gravity
   c) The electric force between charges
   d) A spring's force

> [!answer]- Check
> **a) Kinetic friction.** Its work depends on the path.

6. A block slides around a loop of radius $R$ without friction. It just makes it. At the top, $v^2$ is
   a) $5gR$
   b) 0
   c) $2gR$
   d) $gR$

> [!answer]- Check
> **d) $gR$.** Gravity alone does the turning.

7. So it must start from a height (above the bottom) of
   a) $2R$
   b) $\frac{5}{2}R$
   c) $3R$
   d) $\frac{3}{2}R$

> [!answer]- Check
> **b) $\frac{5}{2}R$.** $mgh = mg(2R) + \frac{1}{2}mgR$.

8. An engine gives constant power to a car starting from rest. Its speed grows like
   a) it's constant
   b) $t^2$
   c) $\sqrt{t}$
   d) $t$

> [!answer]- Check
> **c) $\sqrt{t}$.** $Pt = \frac{1}{2}mv^2$.

9. A car with constant power $P$ moves at $v$. The driving force is
   a) $\frac{P}{v}$
   b) $P$
   c) $Pv$
   d) $\frac{v}{P}$

> [!answer]- Check
> **a) $\frac{P}{v}$.** $P = Fv$.

10. On a graph of $U$ against $x$, a particle with total energy $E$ turns around where
   a) $U = E$
   b) $U$ is lowest
   c) $U$ is steepest
   d) $U = 0$

> [!answer]- Check
> **a) $U = E$.** No kinetic energy is left.

## Free response, 7 points

A 2.0 kg particle moves along $x$ with $U(x) = x^4 - 8x^2$ (in J). (a) Find the force. (b) Find all equilibrium points, and say which are stable. (c) It's let go from rest at $x = 3$ m. Find its greatest speed. (d) Does it ever reach $x < 0$? Justify.

## Solution

> [!answer]- Free response, scored
> **(a)** $F = -4x^3 + 16x$ **[1]**
> **(b)** $x = 0, \pm2$ **[1]**. $U'' = 12x^2 - 16$: stable at **$\pm2$**, unstable at **0** **[1]**
> **(c)** $E = 81 - 72 = 9$ J **[1]**. Lowest $U$ is $16 - 32 = -16$ J, so $K = 25$ J **[1]** and $v =$ **5.0 m/s** **[1]**
> **(d)** **Yes.** The hill at $x = 0$ has $U = 0$, and it has 9 J **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 4 Momentum/Notes 1, Impulse and Center of Mass
> [!question] Warm up
> Why do you bend your knees when you land?

> [!answer]- Check
> The change in momentum is the same, but it takes *longer*, so the force is smaller.

## Two ways to add up a force

Add up a force over **distance**, and you get the change in kinetic energy. Add it up over **time**, and you get the change in momentum. It's the same second law, looked at in two ways: $F = ma = m\left(\frac{dv}{dt}\right)$, so $F\,dt = m\,dv$.

Newton himself wrote it as $F = \frac{dp}{dt}$. It's more general, because it still works when the *mass* changes, as in a rocket.

> [!key] Impulse
> **$J = \int F\,dt = \Delta p$**, with $p = mv$. In general, **$F = \frac{dp}{dt}$**.

> [!question] Fill in the gap
> On a force-time graph, the impulse is the ______ .

> [!answer]- Check
> **area**

**Example 1 (worked).** A 0.15 kg ball comes in at 40 m/s and leaves the bat at 50 m/s the other way, after 1.0 ms of contact.

$\Delta p = 0.15(-50 - 40) = -13.5$, so the average force is $\frac{13.5}{0.001} =$ **13,500 N**

*It turns around, so the speeds add. Forgetting the sign is the classic mistake.*

> [!question] Example 2
> $F(t) = 12t - 3t^{2}$ (in $N$) acts on a 2.0 kg cart at rest, from $t = 0$ to 4 s. Find its final speed.

> [!answer]- Check
> $J = \int_{0}^{4} (12t - 3t^{2})\,dt = 96 - 64 = 32 \to v = \frac{32}{2} =$ **16 m/s**

## Center of mass

The center of mass is the average position, with each bit counted by its mass. Forces inside a system come in equal and opposite pairs, so they cancel. Only forces from **outside** can move it. Whatever the parts do to each other, the center of mass moves like a single ball of mass $M$.

> [!question] Fill in the gaps
> For separate masses, $x_{\text{cm}} =$ ______ . For a solid object, $x_{\text{cm}} =$ ______ .
> With no outside force, the center of mass's velocity is ______ .

> [!answer]- Check
> **$\sum\frac{mx}{\sum}m$**; **$\frac{1}{M}\int x\,dm$**; **constant**

**Example 3 (worked).** A rod of length $L$ gets heavier toward one end: $\lambda= cx$ (mass per length). Find $x_{\text{cm}}$.

1. $dm = \lambda\,dx = cx\,dx$
2. $M = \int_{0}^{L} cx\,dx = \frac{1}{2}cL^{2}$
3. $\int_{0}^{L} x \cdot cx\,dx = \frac{cL^{3}}{3}$
4. $x_{\text{cm}} = \frac{\dfrac{cL^{3}}{3}}{\dfrac{1}{2}cL^{2}} =$ **$\frac{2L}{3}$**

*Past the middle, toward the heavy end. That makes sense.*

> [!question] Example 4
> Do the same for a uniform rod, $\lambda= \frac{M}{L}$.

> [!answer]- Check
> $\frac{1}{M}\int_{0}^{L} x\left(\frac{M}{L}\right)\,dx =$ **$\frac{L}{2}$**

> [!question] Example 5
> A 60 kg person stands at one end of a 40 kg, 5.0 m canoe on still water, and walks to the other end. How far does the canoe move?

> [!hint]- What doesn't move?
> The center of mass of person and canoe together.

> [!answer]- Check
> The canoe moves back $d$, and the person moves forward $5 - d$. $60(5 - d) = 40d \to$ **$d = 3.0$ m**

## More practice

> [!question] 1.
> $F(t) = 30t - 10t^2$ N acts on a 2.0 kg ball at rest from 0 to 3 s. Find its speed.

> [!answer]- Check
> $\left[15t^2 - \frac{10}{3}t^3\right]_0^3 = 135 - 90 = 45$ N·s: **22.5 m/s**

> [!question] 2.
> A rod of length $L$ has a density $\lambda = cx$. Its center of mass is at
> a) $\frac{L}{3}$
> b) $\frac{3L}{4}$
> c) $\frac{2L}{3}$
> d) $\frac{L}{2}$

> [!answer]- Check
> **c) $\frac{2L}{3}$.** $\frac{\int cx^2dx}{\int cx\,dx} = \frac{L^3/3}{L^2/2}$. It's nearer the heavy end.

> [!question] 3.
> A shell breaks into two equal parts at the top of its path. One drops straight down. Where does the other land?

> [!answer]- Check
> The center of mass lands at $R$ as if nothing had happened. One half is at $\frac{R}{2}$, so the other's at **$\frac{3R}{2}$**.
=== Unit 4 Momentum/Notes 2, Collisions
> [!question] Warm up
> When is momentum conserved?

> [!answer]- Check
> When the net *outside* force is zero, or the crash is so quick that outside forces hardly matter.

## Why momentum is kept

Take Newton's second law and look at it over a short time: $F\Delta t = m\Delta v$. So a push for a while changes the quantity **$mv$**. Call it momentum.

Now two skaters push off each other. By the third law, the forces are equal and opposite. And they last **equally long**, since one can't touch the other without being touched. So one's momentum changes by $+F\Delta t$ and the other's by $-F\Delta t$. Add them, and the total hasn't changed.

That works for *any* collision, however messy. You needn't know the forces at all. It only fails if something *outside* the two is pushing too.

> [!why] Why does an airbag save you, if your momentum change is the same?
> You have to lose all your momentum either way: $F\Delta t$ is fixed. The airbag makes $\Delta t$ about **twenty times longer**, so $F$ is twenty times smaller. Bending your knees when you land does the same.

> [!why] Why isn't kinetic energy kept too?
> Kinetic energy can hide. When cars crumple, it becomes heat, sound and bent metal. Momentum can't: it has a **direction**, and shaking atoms point every way at once, so they add up to nothing.

![[collisions.svg|Momentum is kept in both. Kinetic energy only in the elastic one.]]

> [!question] Fill in the gaps
> Elastic: ______ is kept as well. Perfectly inelastic: they ______ , and the *most* kinetic energy is lost.

> [!answer]- Check
> **kinetic energy**; **stick together**

> [!key] A shortcut for elastic collisions
> The *relative* speed just turns around: **$v_{1} - v_{2} = -(v_{1}' - v_{2}')$**
> Use this with momentum, and you never need squares.

> [!why] Why does that shortcut work?
> Ride along with the center of mass. From there, the two objects come in, bounce, and leave at the *same speeds* they came with. That's the only way to keep both momentum and energy. So they separate exactly as fast as they approached. Changing your point of view doesn't change how fast they approach each other.

**Example 1 (worked).** A 2.0 kg cart at 6.0 m/s hits a 1.0 kg cart at rest, elastically.

- Momentum: $12 = 2v_{1} + v_{2}$
- Relative speed: $v_{2} - v_{1} = 6$
- So $12 = 2v_{1} + v_{1} + 6 \to v_{1} =$ **2.0 m/s**, $v_{2} =$ **8.0 m/s**

> [!question] Example 2
> The same carts stick together instead. Find the speed and the kinetic energy lost.

> [!answer]- Check
> $12 = 3v \to$ **4.0 m/s**. Before: 36 J. After: 24 J. Lost: **12 J**

> [!question] Example 3. The ballistic pendulum
> A bullet $(m,\, v)$ sticks in a hanging block (M), which swings up to height $h$. Find $v$.

> [!hint]- Two stages
> The crash keeps momentum, *not* energy. The swing keeps energy, *not* momentum.

> [!answer]- Check
> Swing: $V = \sqrt{2gh}$. Crash: $mv = (m + M)V$. So **$v = \left[\frac{m + M}{m}\right]\sqrt{2gh}$**

> [!question] Example 4. In two dimensions
> A 1.0 kg puck going east at 4.0 m/s hits an identical puck at rest. Afterward the first goes north at 1.0 m/s. Find the second puck's velocity.

> [!answer]- Check
> East: $4 = v_{2x}$. North: $0 = 1 + v_{2y}$. So **4.0 east and 1.0 south**, about 4.1 m/s

> [!mistake] What's wrong?
> In the ballistic pendulum: "$\frac{1}{2}mv^{2} = (m + M)gh$"

> [!answer]- Check
> That says no energy is lost when the bullet buries itself in wood. Most of it is. **Keep the two stages apart.**

## More practice

> [!question] 1.
> A 1.0 kg ball at 4.0 m/s hits a 3.0 kg ball at rest, elastically and head-on. Find both velocities.

> [!answer]- Check
> $\frac{1 - 3}{4}(4.0) =$ **−2.0 m/s**, and $\frac{2(1)}{4}(4.0) =$ **+2.0 m/s**. Check: they separate at 4.0, as fast as they met.

> [!question] 2.
> In a ballistic pendulum, while the bullet stops in the block you use
> a) momentum
> b) both
> c) neither
> d) energy

> [!answer]- Check
> **a) momentum.** Lots of energy turns to heat there. Energy is for the swing *afterward*.

> [!question] 3.
> A 0.010 kg bullet stops in a 0.990 kg block, which swings up 0.20 m. Find the bullet's speed.

> [!answer]- Check
> After: $\sqrt{2(10)(0.20)} = 2.0$ m/s. Before: $\frac{1.000(2.0)}{0.010} =$ **200 m/s**
=== Unit 4 Momentum/Examples, Step by Step
For a perfect bounce there's a shortcut that saves you the squares: **they separate as fast as they came together.**

## 1. Impulse, as an integral

> $F = 6t^2$ (in N) acts on a 4.0 kg cart at rest, from 0 to 2 s. How fast is it?

- $\int_0^2 6t^2\,dt = 16$ N·s, so $v = \frac{16}{4.0} =$ **4.0 m/s**

## 2. A perfect bounce

![[jl-approach.png|Closing at 16 m/s before, separating at 16 m/s after]]

> A 2.0 kg cart at 6.0 m/s hits a 1.0 kg cart at rest, elastically. Find both speeds.

- Momentum: $12 = 2v_1 + v_2$. Speeds: $v_2 - v_1 = 6.0$
- Subtract: $3v_1 = 6.0 \to$ **$v_1 = 2.0$ and $v_2 = 8.0$ m/s**
- **Check the energy:** 36 J before, $4 + 32$ after

> [!why] Why do the relative speeds match?
> Watch from a train that moves along with the center of mass. From there, each cart simply comes in and goes out at its own speed, as if it hit a wall. So the gap closes and opens at the same rate, and that doesn't depend on who's watching.

## 3. Equal balls, off center

![[jl-right-angle.png|The three velocities make a right triangle]]

> A pool ball at 10 m/s hits an identical one at rest, elastically. It leaves at $30^\circ$. What does the other one do?

- Same masses: $\vec{v}_A = \vec{v}_A' + \vec{v}_B'$ from momentum, and $v_A^2 = v_A'^2 + v_B'^2$ from energy
- That's Pythagoras, so they leave at a **right angle**: the other goes at **$60^\circ$**
- $10\cos30^\circ =$ **8.7 m/s** and $10\cos60^\circ =$ **5.0 m/s**

## 4. A bullet in a block

![[jl-ballistic.jpg|Momentum for the hit, energy for the swing]]

> Find the bullet's speed from the height $h$.

- Swing: $V = \sqrt{2gh}$. Hit: $mv = (M + m)V \to$ **$v = \frac{M + m}{m}\sqrt{2gh}$**

## 5. An uneven rod

> A rod of length $L$ has $\lambda = cx$. Find its center of mass.

- $x_{cm} = \frac{\int x\,dm}{\int dm} = \frac{\int_0^L cx^2\,dx}{\int_0^L cx\,dx} = \frac{L^3/3}{L^2/2} =$ **$\frac{2}{3}L$**
- It's beyond the middle, toward the heavy end. Good.

> [!question] Your turn
> A rocket throws gas out at 2000 m/s, and burns until a third of its mass is left. Starting at rest in empty space, how fast is it?

> [!hint]- Set it up
> $m\,dv = -u\,dm$: what the gas gets, the rocket gets.

> [!answer]- Check
> $v = u\ln\frac{m_0}{m} = 2000 \ln3 =$ **2200 m/s**, faster than its own gas
=== Unit 4 Momentum/Practice
> [!question] 1.
> A 0.40 kg ball drops from 1.8 m and bounces back up to 0.80 m. Find the impulse from the floor.

> [!answer]- Check
> Down at 6 m/s, up at 4 m/s: $0.4(4 + 6) =$ **4.0 N·s**, upward (leaving out gravity's tiny part)

> [!question] 2.
> A 3 kg object at rest explodes into 1 kg going left at 12 m/s, and 2 kg. How fast is the 2 kg piece?

> [!answer]- Check
> **6 m/s to the right**

> [!question] 3.
> For the explosion in question 2, how much energy was released?

> [!answer]- Check
> $\frac{1}{2}(1)(144) + \frac{1}{2}(2)(36) =$ **108 J**

> [!question] 4.
> A thin rod of length $L$ has $\lambda= \lambda_{0}\left(1 + \frac{x}{L}\right)$. Find its mass.

> [!answer]- Check
> $\int_{0}^{L} \lambda_{0}\left(1 + \frac{x}{L}\right)\,dx = \lambda_{0}\left(L + \frac{L}{2}\right) =$ **$\frac{3}{2}\lambda_{0}L$**

> [!question] 5.
> And its center of mass?

> [!answer]- Check
> $\int_{0}^{L} \lambda_{0}\left(x + \frac{x^{2}}{L}\right)\,dx = \lambda_{0}L^{2}\left(\frac{1}{2} + \frac{1}{3}\right) = \frac{5}{6}\lambda_{0}L^{2}$. Divide by the mass: **$\frac{5L}{9}$**

> [!question] 6.
> A shell explodes in mid-air. What path does its center of mass follow?

> [!answer]- Check
> **The same parabola** as before. The explosion's forces are inside the system.

> [!question] 7. Explain
> Two identical balls, one of clay and one of rubber, hit a wall at the same speed. Which gives the wall more impulse?

> [!answer]- Check
> **The rubber one.** Clay goes from $mv$ to 0. Rubber goes from $mv$ to nearly $-mv$, almost twice the change.
=== Unit 4 Momentum/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (4 points)
> $F(t) = F_{0} \sin\left(\frac{\pi t}{T}\right)$ acts on a mass m at rest, from $t = 0$ to $t = T$. Find its final speed.

> [!answer]- Solutions
> 1 point: $J = \int F\,dt$ with limits. 1 point: antiderivative $-\left(\frac{F_{0}T}{\pi}\right)\cos\left(\frac{\pi t}{T}\right)$. 1 point: $J = \frac{2F_{0}T}{\pi}$. 1 point: **$v = \frac{2F_{0}T}{\pi m}$**

> [!question] 2. (5 points)
> A block of mass m moving at $v_{0}$ on a smooth floor hits and sticks to a block of mass $3m$, which is attached to a spring $k$ at rest. Find (a) the speed just after (b) how far the spring is pressed in.

> [!answer]- Solutions
> (a) 1 point: $mv_{0} = 4mV$. 1 point: **$V = \frac{v_{0}}{4}$**
> (b) 1 point: energy *after* the crash. 1 point: $\frac{1}{2}(4m)\left(\frac{v_{0}}{4}\right)^{2} = \frac{1}{2}kx^{2}$. 1 point: **$x = \left(\frac{v_{0}}{2}\right)\sqrt{\frac{m}{k}}$**

> [!question] 3. (3 points)
> Masses of 1, 2 and 3 kg sit at $x = 0$, 1 and 4 m. Find $x_{\text{cm}}$.

> [!answer]- Solutions
> 1 point: $(0 + 2 + 12)$. 1 point: $\div6$. 1 point: **2.3 m**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** for each collision, first write "momentum is kept" and "energy is / isn't kept", and say why.
=== Unit 4 Momentum/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $F = 3t^2$ acts on a 2.0 kg object at rest, for 2.0 s. Its speed is
   a) 4.0 m/s
   b) 6.0 m/s
   c) 8.0 m/s
   d) 12 m/s

> [!answer]- Check
> **a) 4.0 m/s.** $\int_0^2 3t^2\,dt = 8$ N·s.

2. $\frac{d\vec{p}}{dt}$ is
   a) the power
   b) the net force
   c) the work
   d) the impulse

> [!answer]- Check
> **b) the net force.** That's the second law, as Newton wrote it.

3. A 1.0 kg ball at 6.0 m/s hits an identical ball at rest, head on and elastically. Afterward
   a) both move at 3.0 m/s
   b) the first stops, the second moves at 6.0 m/s
   c) the first bounces back at 6.0 m/s
   d) the first moves at 2.0, the second at 4.0 m/s

> [!answer]- Check
> **b) the first stops, the second moves at 6.0 m/s.** Equal masses trade velocities.

4. In any elastic head-on collision
   a) both keep their speeds
   b) they separate as fast as they came together
   c) they stick together
   d) the lighter one stops

> [!answer]- Check
> **b) they separate as fast as they came together.** That comes from momentum and energy together.

5. A ball bounces elastically off a much heavier wall that's coming toward it at $u$. The ball comes in at $v$, and leaves at
   a) $v + 2u$
   b) $v$
   c) $v + u$
   d) $2v$

> [!answer]- Check
> **a) $v + 2u$.** Closing speed $v + u$, so it must leave the wall that fast, and the wall itself moves at $u$.

6. A bullet sticks in a hanging block. Between which moments is *mechanical energy* kept?
   a) From before the hit to the top
   b) Never
   c) Just before to just after the hit
   d) From just after the hit to the top of the swing

> [!answer]- Check
> **d) From just after the hit to the top of the swing.** The hit itself wastes most of it.

7. A rod has $\lambda = cx$ from $x = 0$ to $L$. Its center of mass is at
   a) $\frac{2}{3}L$
   b) $\frac{1}{2}L$
   c) $\frac{1}{3}L$
   d) $\frac{3}{4}L$

> [!answer]- Check
> **a) $\frac{2}{3}L$.** $\frac{\int cx^2dx}{\int cx\,dx}$.

8. You walk across a floating raft that's as heavy as you. The raft is 4.0 m long. It moves
   a) 2.0 m
   b) 0
   c) 1.0 m
   d) 4.0 m

> [!answer]- Check
> **a) 2.0 m.** The center of mass stays, so you share the distance equally.

9. Two equal pucks collide elastically, one at rest, off center. They leave
   a) at a right angle to each other
   b) at $60^\circ$ to each other
   c) in opposite directions
   d) in the same direction

> [!answer]- Check
> **a) at a right angle to each other.** $v^2 = v_1^2 + v_2^2$ is Pythagoras.

10. Sand falls straight down onto a cart that rolls freely. The cart
   a) speeds up
   b) stops at once
   c) keeps its speed
   d) slows down

> [!answer]- Check
> **d) slows down.** The same momentum in $x$, with more mass.

## Free response, 8 points

A bullet of mass $m$ and speed $v_0$ goes *through* a block of mass $M$ that hangs on a string of length $L$, and comes out at $\frac{v_0}{3}$. (a) Derive the block's speed just after. (b) Derive how high it swings. (c) How much mechanical energy was lost in the hit? (d) What $v_0$ would just take the block over the top of a full circle?

## Solution

> [!answer]- Free response, scored
> **(a)** $mv_0 = m\frac{v_0}{3} + MV$ **[1]** $\to V = \frac{2mv_0}{3M}$ **[1]**
> **(b)** $\frac{1}{2}MV^2 = Mgh$ **[1]** $\to h = \frac{2m^2v_0^2}{9M^2g}$ **[1]**
> **(c)** $\frac{1}{2}mv_0^2 - \frac{1}{2}m\frac{v_0^2}{9} - \frac{1}{2}MV^2$ **[1]** $= \frac{4}{9}mv_0^2 - \frac{2m^2v_0^2}{9M}$ **[1]**
> **(d)** At the top $V_t^2 = gL$, so at the bottom $V^2 = 5gL$ **[1]**, and $v_0 = \frac{3M}{2m}\sqrt{5gL}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 5 Torque/Notes 1, Rotation and Inertia
> [!question] Warm up
> On a merry-go-round, who moves faster: someone near the center, or at the edge? Who has the greater $\omega$?

> [!answer]- Check
> The one at the **edge** moves faster, $v = r\omega$. $\omega$ is **the same** for both.

Every point on a turning wheel goes through the same **angle**, but points farther out travel farther. So describe it by its angle, and one number is enough for all of it. The same derivatives connect angle, angular velocity and angular acceleration, so every equation you know comes back with new letters.

## Everything has a twin

| Straight | Turning | Link |
|---|---|---|
| $x$ | $\theta$ | $x = r\theta$ |
| $v = \frac{dx}{dt}$ | $\omega= \frac{d\theta}{dt}$ | $v = r\omega$ |
| $a = \frac{dv}{dt}$ | $\alpha= \frac{d\omega}{dt}$ | $a = r\alpha$ |
| m | I | $I = \sum mr^{2}$ |
| $F$ | $\tau$ | $\tau= rF \sin\theta$ |

> [!question] Example 1
> $\theta(t) = 2t^{3} - 6t$ (in rad). Find $\omega$ and $\alpha$ at $t = 2$ s. When is it at rest for an instant?

> [!answer]- Check
> $\omega= 6t^{2} - 6 =$ **18 rad/s**. $\alpha= 12t =$ **24 rad/s²**. At rest at **$t = 1$ s**.

## Rotational inertia

## Why it matters *where* the mass is

When something turns, its parts don't all move equally fast. A bit of mass at the rim goes around a big circle, one near the axis a tiny one. The bit twice as far out moves **twice as fast**, so it has **four times** the kinetic energy. Add up $\frac{1}{2}mv^{2}$ for all the bits, with $v = r\omega$, and you get $\frac{1}{2}\left(\sum mr^{2}\right)\omega^{2}$. The part in the bracket is the **rotational inertia**, I.

So I asks: how much mass, and how *far out*? That's why the distance is squared.

> [!question] Feel it
> Hold a broom in the middle and twist it back and forth. Then hold it near one end and do it again.

> [!answer]- Check
> The second is much harder, though it's the same broom. More of its mass is **far from your hand**.

> [!key] For a solid object
> **$I = \int r^{2}\,dm$**. Mass far from the axis counts the most.

**Example 2 (worked).** A uniform rod $(M,\, L)$ turning around one *end*

1. $dm = \frac{M}{L}\,dx$
2. $I = \int_{0}^{L} x^{2}\left(\frac{M}{L}\right)\,dx = \frac{M}{L}\left(\frac{L^{3}}{3}\right) =$ **$\frac{1}{3}ML^{2}$**

> [!question] Example 3
> The same rod around its *center*. Only the limits change.

> [!answer]- Check
> $\int_{-L/2}^{L/2} x^{2}\left(\frac{M}{L}\right)\,dx =$ **$\frac{1}{12}ML^{2}$**. Smaller, because the mass is closer.

> [!question] Example 4
> A solid disk $(M,\, R)$, as thin rings of radius $r$. A ring's area is $2\pi r\,dr$.

> [!answer]- Check
> $dm = \left(\frac{M}{\pi R^{2}}\right)(2\pi r\,dr) = \left(\frac{2M}{R^{2}}\right)r\,dr$
> $I = \int_{0}^{R} r^{2}\left(\frac{2M}{R^{2}}\right)r\,dr = \left(\frac{2M}{R^{2}}\right)\left(\frac{R^{4}}{4}\right) =$ **$\frac{1}{2}MR^{2}$**

> [!key] Parallel axis theorem
> **$I = I_{\text{cm}} + Md^{2}$**, where $d$ is the distance between the axes

> [!why] Why add $Md^{2}$?
> Turn something around a point outside its center, and it does two things: its center travels around a circle of radius $d$, and it also spins once around itself each lap, as the Moon does. The spinning costs $I_{\text{cm}}$. Carrying the whole mass around the circle costs $Md^{2}$. That's why the center of mass is always the *easiest* axis to turn it around.

> [!question] Example 5
> Use it to get the rod's end from its center.

> [!answer]- Check
> $\frac{1}{12}ML^{2} + M\left(\frac{L}{2}\right)^{2} = \left(\frac{1}{12} + \frac{3}{12}\right)ML^{2} =$ **$\frac{1}{3}ML^{2}$** ✓

| Shape | I |
|---|---|
| Hoop | $MR^{2}$ |
| Solid disk | $\frac{1}{2}MR^{2}$ |
| Solid ball | $\frac{2}{5}MR^{2}$ |
| Rod, center | $\frac{1}{12}ML^{2}$ |
| Rod, end | $\frac{1}{3}ML^{2}$ |

## More practice

> [!question] 1.
> Find $I$ of a uniform rod about its end, by integrating.

> [!answer]- Check
> $\int_0^L x^2\frac{M}{L}dx =$ **$\frac{1}{3}ML^2$**

> [!question] 2.
> A disk's $I$ about its center is $\frac{1}{2}MR^2$. About a point on its rim it's
> a) $\frac{5}{2}MR^2$
> b) $\frac{1}{2}MR^2$
> c) $\frac{3}{2}MR^2$
> d) $MR^2$

> [!answer]- Check
> **c) $\frac{3}{2}MR^2$.** Parallel axis: add $MR^2$.

> [!question] 3.
> $\omega(t) = 4t - t^2$ rad/s. How far has it turned by the time it stops?

> [!answer]- Check
> It stops at $t = 4$. $\left[2t^2 - \frac{t^3}{3}\right]_0^4 = 32 - \frac{64}{3} =$ **10.7 rad**
=== Unit 5 Torque/Notes 2, Torque and Newton's Second Law
> [!question] Warm up
> Why is a door's handle far from the hinge?

> [!answer]- Check
> The same push gives more turning effect when it's farther from the axis.

## Why a long wrench is easier

Push a door near the hinge, and it hardly moves. Push at the handle, and it swings easily. The work tells you why. To turn the door by the same angle, your hand at the handle travels farther. The same work with more distance needs **less force**. So the farther out you push, the more turning you get from each newton.

And only the part of your push that points *along the circle* does anything. Push straight toward the hinge, and you'd only bend the door. That's the $\sin\theta$.

![[torque.svg|Only the part of the force at a right angle to the arm turns it]]

> [!question] Fill in the gaps
> $\tau=$ ______ . Balanced: $\sum\tau=$ ______ *and* $\sum F =$ ______ . Unbalanced: $\sum\tau=$ ______ .

> [!answer]- Check
> **$rF \sin\theta$**; **$0$**; **$0$**; **$I\alpha$**

> [!why] Why may you choose the pivot?
> If it isn't turning, it isn't turning around any point, so the torques add up to 0 wherever you measure from. Choose a point where an unknown force acts. Its arm is 0, and it drops out.

**Example 1 (worked).** A 4.0 m, 100 N plank rests on supports at each end. A 600 N person stands 1.0 m from the left end. Find each support's force.

- Torques around the *left* end: $4F_{\text{R}} = 100(2) + 600(1) = 800 \to F_{\text{R}} =$ **200 N**
- Up $=$ down: $F_{\text{L}} = 700 - 200 =$ **500 N**

*Put the axis where an unknown force acts. Then it drops out.*

> [!question] Example 2
> A uniform ladder ($mg$, length $L$) leans at $\theta$ on a smooth wall. How big is the wall's push?

> [!answer]- Check
> Around the foot: $F_{\text{w}} \cdot L \sin\theta= mg\left(\frac{L}{2}\right)\cos\theta\to$ **$F_{\text{w}} = \frac{mg}{2 \tan\theta}$**

## Real pulleys

**Example 3 (worked).** A mass m hangs from a string around a solid disk $(M,\, R)$. Find a.

1. The mass: $mg - T = ma$
2. The disk: $TR = I\alpha= \frac{1}{2}MR^{2}\left(\frac{a}{R}\right)$, so $T = \frac{1}{2}Ma$
3. Add: $mg = \left(m + \frac{1}{2}M\right)a \to$ **$a = \frac{mg}{m + \dfrac{1}{2}M}$**

> [!mistake] Why isn't $T = mg$?

> [!answer]- Check
> If it were, the mass wouldn't speed up. And if the pulley has mass, the tension is **different on each side** of it.

> [!question] Example 4
> A rod $(M,\, L)$ is pivoted at one end and let go from horizontal. Find $\alpha$, and the acceleration of its free end.

> [!answer]- Check
> $Mg\left(\frac{L}{2}\right) = \frac{1}{3}ML^{2}\alpha\to$ **$\alpha= \frac{3g}{2L}$**. The end: $a = L\alpha=$ **$\frac{3}{2}g$**, more than free fall!

> [!question] Example 5
> A flywheel ($I = 2.0$ kg·m²) at 30 rad/s feels a friction torque $\tau= -0.40\omega$. Find ω(t).

> [!answer]- Check
> $2\left(\frac{d\omega}{dt}\right) = -0.4\omega\to$ **$\omega= 30e^{-0.2t}$**

## More practice

> [!question] 1.
> A mass $m$ hangs from a string around a disk pulley with mass $M$. Find its acceleration.

> [!answer]- Check
> $mg - T = ma$ and $TR = \frac{1}{2}MR^2 \cdot \frac{a}{R}$, so $T = \frac{1}{2}Ma$. **$a = \frac{mg}{m + \frac{1}{2}M}$**

> [!question] 2.
> A rod on a hinge at one end is let go from horizontal. Its angular acceleration at once is
> a) $\frac{g}{L}$
> b) $\frac{3g}{2L}$
> c) $\frac{3g}{L}$
> d) $\frac{2g}{3L}$

> [!answer]- Check
> **b) $\frac{3g}{2L}$.** $\frac{Mg \cdot L/2}{ML^2/3}$. So the free end starts at $\frac{3}{2}g$, *faster* than free fall.

> [!question] 3.
> A 5.0 m, 20 kg ladder leans on a smooth wall at 53° to the ground. Find the force from the wall.

> [!answer]- Check
> Torques about its foot: $N_w(5.0\sin53°) = 200(2.5\cos53°)$. $N_w = \frac{200(1.5)}{4.0} =$ **75 N**
=== Unit 5 Torque/Examples, Step by Step
For $I = \int r^2\,dm$ there are only two decisions: **what's one slice**, and **how far is it from the axis**. The limits come from the picture.

## 1. A rod, anywhere you like

![[jl-rod-pivot.png|One slice, at a distance x from the pivot]]

> Find $I$ for a rod $(M, L)$ about a point $\frac{L}{4}$ from one end.

- $dm = \frac{M}{L}\,dx$, and $x$ runs from $-\frac{L}{4}$ to $\frac{3L}{4}$
- $I = \frac{M}{3L}\left[x^3\right]_{-L/4}^{3L/4} = \frac{M}{3L}\left(\frac{27 + 1}{64}\right)L^3 =$ **$\frac{7}{48}ML^2$**
- **Check** with the parallel axis: $\frac{1}{12} + \frac{1}{16} = \frac{7}{48}$. And it's between $\frac{1}{12}$ (middle) and $\frac{1}{3}$ (end).

## 2. A pulley that has mass

![[jl-heavy-pulley.png|Two different tensions]]

![[jl-pulley-torques.png|Their difference is what turns the pulley]]

> $M_1 = 2.0$ kg on a smooth table, $M_2 = 3.0$ kg hanging, and the pulley is a 2.0 kg disk. Find $a$, $T_1$ and $T_2$.

- $T_1 = 2.0a$, and $30 - T_2 = 3.0a$
- Pulley: $(T_2 - T_1)r = \frac{1}{2}(2.0)r^2\left(\frac{a}{r}\right) \to T_2 - T_1 = 1.0a$
- Add all three: $30 = 6.0a \to$ **$a = 5.0$ m/s²**, $T_1 =$ **10 N**, $T_2 =$ **15 N**

> [!why] Why can't the two tensions be equal?
> If they were, their torques would cancel, and the pulley couldn't speed up. The rope would have to slip over it. The extra 5 N is exactly what it takes to get the pulley spinning.

## 3. A ladder

![[jl-ladder.png|Four forces, with the pivot at the foot]]

> An even ladder leans on a *smooth* wall at an angle $\theta$ with the floor. How much friction must the floor give?

- Pivot at the foot: $F_WL\sin\theta = mg\frac{L}{2}\cos\theta \to F_W = \frac{mg}{2\tan\theta}$
- Sideways: friction equals $F_W$. Up and down: $N = mg$.
- So **$\mu_s \ge \frac{1}{2\tan\theta}$**. For $\tan\theta = \frac{4}{3}$, that's 0.375.

> [!question] Think
> A person climbs up. Does the ladder become safer or less safe?

> [!answer]- Check
> **Safer** in the lower half, then **less safe** near the top. High up, their weight has a long lever that pushes the foot outward, more than it adds to the grip.

## 4. Spinning with calculus

> A wheel at rest gets $\alpha = 6t$ (in rad/s²). How fast is it, and how far has it turned, after 2.0 s?

- $\omega = 3t^2 =$ **12 rad/s**, and $\theta = t^3 =$ **8.0 rad**

> [!question] Your turn
> Find $I$ for a disk $(M, R)$ about a point on its *rim*, at right angles to it.

> [!answer]- Check
> $\frac{1}{2}MR^2 + MR^2 =$ **$\frac{3}{2}MR^2$**
=== Unit 5 Torque/Practice
> [!question] 1.
> A wheel speeds up from rest at 3.0 rad/s² for 4.0 s. How many turns does it make?

> [!answer]- Check
> $\theta= \frac{1}{2}(3)(16) = 24$ rad $\to\frac{24}{2\pi} =$ **3.8 turns**

> [!question] 2.
> A 30 kg child sits 2.0 m from the middle of a seesaw. Where must a 40 kg child sit?

> [!answer]- Check
> $30(2.0) = 40d \to$ **1.5 m** on the other side

> [!question] 3.
> Find I for a rod whose density is $\lambda= cx$, around the light end $(x = 0)$.

> [!answer]- Check
> $\int_{0}^{L} x^{2} \cdot cx\,dx = \frac{cL^{4}}{4}$. With $M = \frac{1}{2}cL^{2}$, that's **$\frac{1}{2}ML^{2}$**

> [!question] 4.
> A hoop and a solid disk have the same $M$ and $R$. The same torque acts on each. Which turns faster after 1 s?

> [!answer]- Check
> **The disk.** Its I is half as big, so its $\alpha$ is twice as big.

> [!question] 5.
> A solid disk $(M,\, R)$ swings around a point on its rim. Find I.

> [!answer]- Check
> $\frac{1}{2}MR^{2} + MR^{2} =$ **$\frac{3}{2}MR^{2}$**

> [!question] 6.
> Masses of 3.0 kg and 1.0 kg hang on either side of a disk pulley with $M = 4.0$ kg. Find a.

> [!answer]- Check
> $a = \frac{(3 - 1)(10)}{3 + 1 + 2} =$ **3.3 m/s²**

> [!question] 7. Explain
> A heavy box is about to tip over. Where does the normal force act?

> [!answer]- Check
> **At the edge** it's about to tip around. Past that, nothing can balance the torque of its weight.
=== Unit 5 Torque/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (4 points)
> Use integration to find I for a uniform rod $(M,\, L)$ around a point $\frac{L}{4}$ from one end.

> [!answer]- Solutions
> 1 point: $dm = \frac{M}{L}\,dx$. 1 point: limits $-\frac{L}{4}$ to $\frac{3L}{4}$. 1 point: $\frac{M}{3L}\left(\frac{27L^{3}}{64} + \frac{L^{3}}{64}\right)$. 1 point: **$\frac{7}{48}ML^{2}$**
> *Check: $\frac{1}{12}ML^{2} + M\left(\frac{L}{4}\right)^{2} = \left(\frac{4}{48} + \frac{3}{48}\right)ML^{2}$ ✓*

> [!question] 2. (5 points)
> A block $m_{1}$ on a smooth table is tied over a disk pulley $(M,\, R)$ to a hanging $m_{2}$.
> (a) Write an equation for each object. (b) Find a.

> [!answer]- Solutions
> (a) 1 point: $T_{1} = m_{1}a$. 1 point: $m_{2}g - T_{2} = m_{2}a$. 1 point: $(T_{2} - T_{1})R = \frac{1}{2}MR^{2}\left(\frac{a}{R}\right)$
> (b) 1 point: adding them. 1 point: **$a = \frac{m_{2}g}{m_{1} + m_{2} + \dfrac{1}{2}M}$**

> [!question] 3. (3 points)
> A 200 N sign hangs from the end of a light 2.0 m beam. A cable at the end goes back to the wall, $30^{\circ}$ above the beam. Find its tension.

> [!answer]- Solutions
> 1 point: torques around the wall. 1 point: $T(2) \sin30^{\circ} = 200(2)$. 1 point: **400 N**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** do the integrals for the rod and the disk until you can write them from memory.
=== Unit 5 Torque/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\theta(t) = t^3 - 3t$. The angular acceleration at $t = 2$ s is
   a) 2 rad/s²
   b) 6 rad/s²
   c) 9 rad/s²
   d) 12 rad/s²

> [!answer]- Check
> **d) 12 rad/s².** $\alpha = 6t$.

2. A rod $(M, L)$ about its end has $I =$
   a) $\frac{1}{2}ML^2$
   b) $\frac{1}{12}ML^2$
   c) $ML^2$
   d) $\frac{1}{3}ML^2$

> [!answer]- Check
> **d) $\frac{1}{3}ML^2$.** $\int_0^L \frac{M}{L}x^2dx$.

3. A hoop $(M, R)$ about a point on its rim has $I =$
   a) $MR^2$
   b) $\frac{3}{2}MR^2$
   c) $2MR^2$
   d) $\frac{1}{2}MR^2$

> [!answer]- Check
> **c) $2MR^2$.** $MR^2 + MR^2$.

4. $\vec{r} = 2\hat{i}$ m and $\vec{F} = 5\hat{j}$ N. The torque is
   a) 0
   b) $10\hat{i}$ N·m
   c) $-10\hat{k}$ N·m
   d) $10\hat{k}$ N·m

> [!answer]- Check
> **d) $10\hat{k}$ N·m.** $\hat{i} \times \hat{j} = \hat{k}$.

5. A horizontal rod pivoted at one end is let go. The acceleration of its free end is
   a) $g$
   b) $\frac{1}{2}g$
   c) $3g$
   d) $\frac{3}{2}g$

> [!answer]- Check
> **d) $\frac{3}{2}g$.** $\alpha = \frac{Mg(L/2)}{ML^2/3} = \frac{3g}{2L}$.

6. Two blocks hang over a pulley that *has mass*. The tensions on its two sides are
   a) both equal to the weights
   b) different, bigger on the heavier block's side
   c) different, bigger on the lighter block's side
   d) equal

> [!answer]- Check
> **b) different, bigger on the heavier block's side.** Their difference turns the pulley.

7. A pulley's torque from friction grows as $\tau = -c\omega$. After it's let go, $\omega$
   a) falls in a straight line
   b) stays the same
   c) dies away exponentially
   d) swings back and forth

> [!answer]- Check
> **c) dies away exponentially.** $I\frac{d\omega}{dt} = -c\omega$.

8. A ladder leans on a *smooth* wall. Which force keeps its foot from sliding?
   a) The normal force from the floor
   b) Its weight
   c) Friction from the floor
   d) The wall's push

> [!answer]- Check
> **c) Friction from the floor.** It must equal the wall's push.

9. You choose the pivot in a balance problem. The best choice is
   a) where the most unknown forces act
   b) where the biggest known force acts
   c) the center of mass
   d) the left end

> [!answer]- Check
> **a) where the most unknown forces act.** Forces at the pivot have no torque, so they drop out.

10. A disk $(M, R)$ is pulled by a string around its rim with force $F$. $\alpha$ is
   a) $\frac{2F}{MR^2}$
   b) $\frac{F}{MR}$
   c) $\frac{2F}{MR}$
   d) $\frac{F}{2MR}$

> [!answer]- Check
> **c) $\frac{2F}{MR}$.** $FR = \frac{1}{2}MR^2\alpha$.

## Free response, 7 points

A block of mass $m$ hangs from a string around a solid disk of mass $M$ and radius $R$, which turns freely. (a) Draw the forces on each. (b) Derive the acceleration of the block. (c) Derive the tension. (d) Check your answers for $M \to 0$ and for $M \to \infty$.

## Solution

> [!answer]- Free response, scored
> **(a)** Block: $T$ up, $mg$ down. Disk: $T$ at the rim, and its weight and the axle's force at the center **[1]**
> **(b)** $mg - T = ma$ **[1]**, $TR = \frac{1}{2}MR^2\alpha$ **[1]**, $a = R\alpha$ **[1]**: $a = \frac{2mg}{2m + M}$ **[1]**
> **(c)** $T = \frac{1}{2}Ma = \frac{mMg}{2m + M}$ **[1]**
> **(d)** $M \to 0$: $a = g$, $T = 0$, free fall. $M \to \infty$: $a = 0$, $T = mg$, it hangs still **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 6 Rotating Energy and Momentum/Notes 1, Rolling
> [!question] Warm up
> A ball rolls without slipping. How fast is the point touching the ground moving?

> [!answer]- Check
> **Not at all**, for that instant. That's why friction there does no work.

> [!key] Rolling without slipping
> **$v = R\omega$** and **$a = R\alpha$**
> $K = \frac{1}{2}Mv^{2} + \frac{1}{2}I\omega^{2}$: moving along *plus* spinning

**Why $v = R\omega$.** In one full turn, a wheel that doesn't slip lays its whole rim down on the road: $2\pi R$. That takes $\frac{2\pi}{\omega}$ seconds. Distance over time: $R\omega$. If it slips, that's no longer true, and you may not use it.

## Why the ball beats the hoop

At the top, both have the same energy: $mgh$. At the bottom it has been split in two: moving forward, and spinning. A hoop has all its mass at the rim, so spinning costs it a lot, and less is left for moving forward. A solid ball has much of its mass near the middle, so spinning is cheap.

Notice that size and mass don't come into it. A marble and a bowling ball tie.

![[rolling.svg|Same height, same mass: the shape decides who wins]]

**Example 1 (worked).** An object with $I = cMR^{2}$ rolls from rest down a height $h$. How fast is it at the bottom?

- $Mgh = \frac{1}{2}Mv^{2} + \frac{1}{2}(cMR^{2})\left(\frac{v}{R}\right)^{2} = \frac{1}{2}Mv^{2}(1 + c)$
- **$v = \sqrt{\frac{2gh}{1 + c}}$**

> [!question] Fill in the gap
> The mass and radius cancel. Only the ______ matters. So which wins: a hoop $(c = 1)$, a disk $\left(c = \frac{1}{2}\right)$ or a ball $\left(c = \frac{2}{5}\right)$?

> [!answer]- Check
> **shape** (c). **The ball**: the smallest share goes into spinning.

> [!question] Example 2
> Find the acceleration of a solid ball rolling down a ramp at angle $\theta$, using forces and torques.

> [!hint]- Friction is unknown
> $Mg \sin\theta- f = Ma$, and fR $= I\alpha$.

> [!answer]- Check
> $f = \frac{2}{5}Ma$, so $Mg \sin\theta= \frac{7}{5}Ma \to$ **$a = \frac{5}{7}g \sin\theta$**

> [!question] Example 3
> How big must $\mu_{s}$ be for that ball to roll without slipping?

> [!answer]- Check
> $f = \frac{2}{7}Mg \sin\theta\le\mu_{s}Mg \cos\theta\to$ **$\mu_{s} \ge\frac{2}{7}\tan\theta$**

## Work and power

> [!key] The twins again
> $W = \int\tau\,d\theta$
> $P = \tau\omega$
> $K = \frac{1}{2}I\omega^{2}$

> [!question] Example 4
> A rod $(M,\, L)$ pivoted at one end falls from horizontal. How fast is it turning when it's vertical?

> [!hint]- Which height?
> Its center of mass drops $\frac{L}{2}$.

> [!answer]- Check
> $Mg\left(\frac{L}{2}\right) = \frac{1}{2}\left(\frac{1}{3}\right)ML^{2}\omega^{2} \to$ **$\omega= \sqrt{\frac{3g}{L}}$**

> [!question] Example 5
> A bowling ball is thrown sliding, without spin, at $v_{0}$. How fast is it going once it rolls smoothly?

> [!hint]- Friction does two things
> It slows the ball: $v = v_{0} - \mu gt$. And it spins it up: $\omega= \frac{5}{2}\left(\frac{\mu g}{R}\right)t$. Find when $v = R\omega$.

> [!answer]- Check
> $v_{0} - \mu gt = \frac{5}{2}\mu gt \to\mu gt = \frac{2}{7}v_{0} \to$ **$v = \frac{5}{7}v_{0}$**, whatever $\mu$ is

## More practice

> [!question] 1.
> A cylinder rolls down a ramp at angle $\theta$ without slipping. Find its acceleration.

> [!answer]- Check
> $a = \frac{g\sin\theta}{1 + \frac{1}{2}} =$ **$\frac{2}{3}g\sin\theta$**

> [!question] 2.
> What fraction of a rolling hoop's kinetic energy is rotation?
> a) $\frac{1}{2}$
> b) $\frac{2}{7}$
> c) all of it
> d) $\frac{1}{3}$

> [!answer]- Check
> **a) $\frac{1}{2}$.** $I = MR^2$, so $\frac{1}{2}I\omega^2 = \frac{1}{2}Mv^2$: the same as its moving part.

> [!question] 3.
> What's the smallest $\mu_s$ that lets a cylinder roll down a 30° ramp?

> [!answer]- Check
> $f = \frac{1}{2}Ma = \frac{1}{3}Mg\sin\theta$, which must be $\leq \mu_sMg\cos\theta$. **$\mu_s \geq \frac{1}{3}\tan30° = 0.19$**
=== Unit 6 Rotating Energy and Momentum/Notes 2, Angular Momentum
> [!question] Warm up
> A spinning skater pulls their arms in. What happens, and why?

> [!answer]- Check
> They spin faster. I gets smaller, and **$I\omega$ stays the same**.

![[skater.jpg|Arms in: smaller I, bigger ω]]

## Why the skater speeds up

Pulling in your arms, you don't touch anything outside. So there's no torque, and $L = I\omega$ can't change. I gets smaller, because your arms' mass is now closer to the axis. So $\omega$ must grow.

If that feels like a trick, look at one hand. It's moving around at some speed, and you pull it *inward*. A pull toward the middle, on something that's spiraling in, points partly **along its motion**, so it speeds the hand up. That's work done by your muscles. It's why $K$ goes up while $L$ stays the same.

> [!question] Fill in the gaps
> A spinning object: $L =$ ______ . A moving particle: $L =$ ______ . It changes only if there's an outside ______ : $\tau=$ ______ .

> [!answer]- Check
> **$I\omega$**; **$mvr \sin\theta$** (or $mv$ times the closest distance); **torque**; **$\frac{dL}{dt}$**

**Example 1 (worked).** A 100 kg disk ($R = 2.0$ m) turns at 3.0 rad/s. A 50 kg child drops straight onto the rim. Find the new $\omega$.

- Before: $I = \frac{1}{2}(100)(4) = 200$, so $L = 600$
- After: $I = 200 + 50(4) = 400$
- $\omega= \frac{600}{400} =$ **1.5 rad/s**

> [!question] Example 2
> How much kinetic energy was lost there? Where did it go?

> [!answer]- Check
> Before $\frac{1}{2}(200)(9) = 900$ J, after $\frac{1}{2}(400)(2.25) = 450$ J: **450 J**, to friction as the child's feet got up to speed. It's an inelastic collision, with rotation.

> [!question] Example 3
> A ball of clay $(m,\, v)$ hits the free end of a rod $(M,\, L)$ at rest, at a right angle, and sticks. The rod is pivoted at its other end. Find $\omega$.

> [!answer]- Check
> $mvL = \left[\frac{1}{3}ML^{2} + mL^{2}\right]\omega\to$ **$\omega= \frac{mv}{\left(\dfrac{M}{3} + m\right)L}$**

> [!mistake] What's wrong?
> In Example 3: "Momentum is conserved, so $mv = (m + M)V$."

> [!answer]- Check
> The pivot pushes on the rod, and that's an outside force. But it has no *torque* around itself, so **angular** momentum around the pivot is kept.

## Orbits

> [!question] Example 4
> A comet is $r_{1}$ from the Sun at its closest, moving at $v_{1}$. How fast is it at its farthest point $r_{2}$?

> [!answer]- Check
> Gravity points at the Sun, so it has no torque: $mv_{1}r_{1} = mv_{2}r_{2} \to$ **$v_{2} = \frac{v_{1}r_{1}}{r_{2}}$**

**Two things are kept in any orbit:** angular momentum, and energy $\frac{1}{2}mv^{2} - \frac{GMm}{r}$. Two equations, so you can find two unknowns.

## More practice

> [!question] 1.
> A particle has $\vec{r} = 3\hat{\imath}$ m and $\vec{p} = 2\hat{\imath} + 5\hat{\jmath}$ kg·m/s. Find $\vec{L}$ about the origin.

> [!answer]- Check
> $\hat{\imath} \times \hat{\imath} = 0$, $\hat{\imath} \times \hat{\jmath} = \hat{k}$: **$15\hat{k}$ kg·m²/s**

> [!question] 2.
> A planet's speed is 3 times as great at its closest point. Its farthest distance is
> a) 3 times the closest
> b) 9 times the closest
> c) the same
> d) $\sqrt3$ times the closest

> [!answer]- Check
> **a) 3 times the closest.** Gravity gives no torque about the sun, so $mvr$ is the same at both.

> [!question] 3.
> A clay ball ($m$, speed $v$) sticks to the end of a rod ($M$, $L$) that's free to turn about its other end. Find $\omega$.

> [!answer]- Check
> $mvL = \left(\frac{1}{3}ML^2 + mL^2\right)\omega$, so **$\omega = \frac{mv}{\left(\frac{M}{3} + m\right)L}$**. Not linear momentum: the pivot pushes too.
=== Unit 6 Rotating Energy and Momentum/Examples, Step by Step
Write $I = \beta mr^2$. Then one line covers balls, disks and hoops all at once.

## 1. The great race

> A round thing with $I = \beta mr^2$ rolls from rest down a height $h$. How fast is it at the bottom?

- $mgh = \frac{1}{2}mv^2(1 + \beta) \to$ **$v = \sqrt{\frac{2gh}{1 + \beta}}$**
- Ball $\left(\beta = \frac{2}{5}\right)$, then disk $\left(\frac{1}{2}\right)$, then hoop $(1)$. Mass and size never matter.

## 2. Dropping a disk on a disk

> A disk (2.0 kg, 0.30 m) spins at 20 rad/s. An identical one, at rest, is dropped onto it, and they end up together. Find the speed, and the energy lost.

- $I\omega = 2I\omega' \to$ **10 rad/s**
- $I = \frac{1}{2}(2.0)(0.090) = 0.090$. Before: 18 J. After: 9.0 J. **Half is lost**, to rubbing.

> [!why] It's a sticky collision, turned round
> Two equal carts that stick also go half as fast and lose half their energy. The math is the same with $I$ for $m$ and $\omega$ for $v$. If you know one, you know the other.

## 3. A bullet and a rod

> A 0.010 kg bullet at 400 m/s hits the end of a rod (1.2 kg, 1.0 m) that turns around its *center*, and sticks. How fast does it spin?

- Before: $mvr = 0.010(400)(0.50) = 2.0$ kg·m²/s
- After: $I = \frac{1}{12}(1.2)(1.0)^2 + 0.010(0.50)^2 = 0.1025$
- $\omega = \frac{2.0}{0.1025} =$ **20 rad/s**

![[jl-skater.jpg|Nothing outside turns the skater, so I times ω stays the same]]

## 4. A torque that grows

> $\tau = 4t$ (in N·m) acts on a wheel with $I = 2.0$ kg·m², from rest, for 3.0 s. How fast is it?

- $\int_0^3 4t\,dt = 18 = I\omega \to$ **9.0 rad/s**

## 5. An orbit that isn't a circle

![[jl-orbit-areas.jpg|Equal areas in equal times is just angular momentum in a picture]]

> [!question] Your turn
> A satellite's farthest point is 3 times as far from the planet's center as its closest. Compare its speeds. Is the work done by gravity over *half* an orbit zero? And over a whole one?

> [!answer]- Check
> $r_1v_1 = r_2v_2$, so it's **3 times faster** at the closest point. Over half an orbit gravity does work, since the speed changes. Over a whole orbit, **zero**: it's back where it began.
=== Unit 6 Rotating Energy and Momentum/Practice
> [!question] 1.
> A solid disk rolls at 4.0 m/s, then up a hill. How high does it get?

> [!answer]- Check
> $\frac{1}{2}Mv^{2}\left(1 + \frac{1}{2}\right) = Mgh \to h = \frac{0.75(16)}{10} =$ **1.2 m**

> [!question] 2.
> For a rolling hoop, what fraction of $K$ is in the spinning?

> [!answer]- Check
> **Half**: $\frac{1}{2}Mv^{2}$ and $\frac{1}{2}MR^{2}\omega^{2}$ are equal.

> [!question] 3.
> A star of radius $R$ shrinks to $\frac{R}{10}$ without losing mass. What happens to its spin rate? Its kinetic energy?

> [!answer]- Check
> I is 100 times smaller, so $\omega$ is **100 times bigger**. $K = \frac{1}{2}L\omega$ is **100 times bigger** too, paid for by gravity.

> [!question] 4.
> $\tau(t) = 6t$ (in $N \cdot m$) acts on a wheel at rest, $I = 3.0$ kg·m². Find $\omega$ at 2.0 s.

> [!answer]- Check
> $\Delta L = \int_{0}^{2} 6t\,dt = 12 \to$ **4.0 rad/s**

> [!question] 5.
> A block slides and a hoop rolls down the same frictionless-looking ramp (the hoop has just enough friction to roll). Which wins?

> [!answer]- Check
> **The block.** All its energy goes into moving along.

> [!question] 6.
> A particle $(m,\, v)$ moves in a straight line, passing a point $P$ at a closest distance $b$. What's its angular momentum around $P$?

> [!answer]- Check
> **mvb**, and it stays the same the whole way.

> [!question] 7. Explain
> A yo-yo falls slower than a dropped stone. Use energy.

> [!answer]- Check
> The same mgh is shared between moving and **spinning**, so less goes into the falling speed.
=== Unit 6 Rotating Energy and Momentum/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> A solid cylinder $(M,\, R)$ rolls from rest down a ramp of length $d$ at angle $\theta$.
> (a) Find its speed at the bottom. (b) How does it compare with a block sliding without friction? Explain without equations.

> [!answer]- Solutions
> (a) 1 point: $Mgd \sin\theta$. 1 point: $\frac{1}{2}Mv^{2} + \frac{1}{2}\left(\frac{1}{2}MR^{2}\right)\left(\frac{v}{R}\right)^{2}$. 1 point: **$v = \sqrt{\frac{4}{3}gd \sin\theta}$**
> (b) 1 point: **slower**. 1 point: **both lose the same potential energy, but part of the cylinder's goes into spinning**

> [!question] 2. (4 points)
> A bullet $(m,\, v_{0})$ hits the rim of a disk $(M,\, R)$ at rest, along the edge, and sticks. The disk can turn about its center. Find $\omega$.

> [!answer]- Solutions
> 1 point: angular momentum is kept. 1 point: $mv_{0}R$. 1 point: $\left(\frac{1}{2}MR^{2} + mR^{2}\right)\omega$. 1 point: **$\omega= \frac{mv_{0}}{\left(\dfrac{1}{2}M + m\right)R}$**

> [!question] 3. (3 points)
> A planet is twice as far from its star at its farthest point as at its closest. Compare its speeds and kinetic energies there.

> [!answer]- Solutions
> 1 point: mvr is the same. 1 point: **twice as fast** at the closest. 1 point: **4 times** the kinetic energy

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** go through Notes 2 again, and for each crash ask which *kind* of momentum is kept, and why.
=== Unit 6 Rotating Energy and Momentum/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A round object rolls without slipping. The point that touches the ground has a speed of
   a) $2v$
   b) $v$
   c) 0
   d) $\frac{v}{2}$

> [!answer]- Check
> **c) 0.** And the top moves at $2v$.

2. A solid disk rolls. What share of its kinetic energy is in the spinning?
   a) $\frac{1}{2}$
   b) $\frac{1}{3}$
   c) $\frac{2}{3}$
   d) $\frac{2}{7}$

> [!answer]- Check
> **b) $\frac{1}{3}$.** $\frac{1}{4}mv^2$ out of $\frac{3}{4}mv^2$.

3. A hoop rolls up a hill at $v$. It reaches a height of
   a) $\frac{2v^2}{g}$
   b) $\frac{v^2}{2g}$
   c) $\frac{3v^2}{4g}$
   d) $\frac{v^2}{g}$

> [!answer]- Check
> **d) $\frac{v^2}{g}$.** $\frac{1}{2}mv^2(1 + 1) = mgh$.

4. A particle of mass $m$ moves at $v$ along a straight line that passes a point O at a distance $d$. Its angular momentum about O is
   a) $mvd$ only when it's closest
   b) growing
   c) zero, since it goes straight
   d) $mvd$, always

> [!answer]- Check
> **d) $mvd$, always.** $r\sin\theta = d$ the whole way.

5. $\tau = 6t$ acts on a wheel at rest with $I = 3.0$ kg·m². At $t = 2$ s, $\omega$ is
   a) 2.0 rad/s
   b) 4.0 rad/s
   c) 12 rad/s
   d) 36 rad/s

> [!answer]- Check
> **b) 4.0 rad/s.** $\int_0^2 6t\,dt = 12$.

6. A child walks from the edge of a freely turning platform to its center.
   a) $L$ stays and $K$ grows
   b) $L$ and $K$ both stay
   c) Both shrink
   d) $L$ grows and $K$ stays

> [!answer]- Check
> **a) $L$ stays and $K$ grows.** The child does work, walking inward.

7. A disk drops onto an identical spinning one, and they turn together. The kinetic energy is
   a) a quarter
   b) the same
   c) half of what it was
   d) double

> [!answer]- Check
> **c) half of what it was.** $K = \frac{L^2}{2I}$, with twice the $I$.

8. A rod on a smooth table is hit at one end, at a right angle. It
   a) only spins
   b) spins around the end that was hit
   c) only moves
   d) moves and spins

> [!answer]- Check
> **d) moves and spins.** The hit gives it both linear and angular momentum.

9. A bowling ball slides without spinning, on a rough lane. While it slides, friction
   a) slows it down and makes it spin
   b) only slows it down
   c) does nothing
   d) speeds it up

> [!answer]- Check
> **a) slows it down and makes it spin.** Until $v = R\omega$. Then it rolls, and friction disappears.

10. A satellite in an oval orbit. Which stays the same?
   a) Its angular momentum and total energy
   b) Its linear momentum
   c) Its speed
   d) Its kinetic energy

> [!answer]- Check
> **a) Its angular momentum and total energy.** Gravity has no torque about the planet, and it's conservative.

## Free response, 7 points

A uniform rod $(M, L)$ hangs from a pivot at its top. A lump of clay (mass $m$, speed $v$, moving horizontally) hits its lower end and sticks. (a) Why is angular momentum about the pivot kept, but not linear momentum? (b) Derive $\omega$ just after. (c) Derive an expression for the greatest angle it swings to. (d) The clay hits the *middle* of the rod instead. Is $\omega$ bigger or smaller, if $m$ is much less than $M$?

## Solution

> [!answer]- Free response, scored
> **(a)** The pivot pushes on the rod during the hit, so there's an outside force **[1]**. But it acts *at* the pivot, so it has no torque **[1]**
> **(b)** $mvL = \left(\frac{1}{3}ML^2 + mL^2\right)\omega$ **[1]** $\to \omega = \frac{3mv}{(M + 3m)L}$ **[1]**
> **(c)** $\frac{1}{2}I\omega^2 = \left(Mg\frac{L}{2} + mgL\right)(1 - \cos\theta)$ **[1]**, with $I = \left(\frac{1}{3}M + m\right)L^2$ and $\omega$ from (b) **[1]**
> **(d)** **Smaller**, about half: the clay brings only half the angular momentum, and $I$ is nearly the same **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 7 Oscillations/Notes 1, Simple Harmonic Motion
> [!question] Warm up
> Which function is, up to a minus sign, its own second derivative?

> [!answer]- Check
> **Sine or cosine.** The second derivative of $\cos t$ is $-\cos t$.

## One equation behind all of it

A mass on a spring: $F = -kx$, so $m\left(\frac{d^{2}x}{dt^{2}}\right) = -kx$.

## Why springs give a wave

Pull a mass to the side and let go. The spring pulls it back, hardest when it's farthest out. It speeds up toward the middle. In the middle the spring pulls with nothing at all, but by now the mass is moving fast, so it **overshoots**. On the other side the spring slows it down, stops it and sends it back.

- **Bigger $k$:** a stronger pull at each point, so everything happens sooner. The period gets *shorter*.
- **Bigger m:** harder to turn around. The period gets *longer*.

> [!why] Why doesn't the period depend on how far you pull it?
> Pull twice as far, and it has twice as far to go. But the spring also pulls **twice as hard**, so it's twice as fast at every point. Twice the way at twice the speed takes the same time. That's what made pendulum clocks possible.

**Now as an equation.** The force is $-kx$, so $m\left(\frac{d^{2}x}{dt^{2}}\right) = -kx$. In words: *the second derivative of $x$ is $x$ again, times a negative number.* Which function does that? Differentiate $\cos\omega t$ twice, and you get $-\omega^{2} \cos\omega t$. So it's a cosine, and $\omega^{2}$ has to be $\frac{k}{m}$. Whenever you can bring an equation into this form, you already know the answer.

> [!key] The equation of simple harmonic motion
> **$\frac{d^{2}x}{dt^{2}} = -\omega^{2}x$**
> Its solution: **$x = A \cos(\omega t + \varphi)$**, with $T = \frac{2\pi}{\omega}$
> If you can get *any* problem into this shape, you've found $\omega$. Then you're done.

> [!question] Fill in the gaps
> For a spring, $\omega^{2} =$ ______ , so $T =$ ______ . The amplitude makes ______ difference to $T$.

> [!answer]- Check
> **$\frac{k}{m}$**; **$2\pi\sqrt{\frac{m}{k}}$**; **no**

![[shm.svg|Where it's fast, and where it's pushed hardest]]

> [!question] Example 1
> $x = A \cos(\omega t)$. Find $v$ and a. How big are the greatest speed and acceleration, and where?

> [!answer]- Check
> $v = -A\omega\sin(\omega t)$: greatest **$A\omega$**, in the **middle**
> $a = -A\omega^{2} \cos(\omega t)$: greatest **$A\omega^{2}$**, at the **ends**

**Example 2 (worked).** A 0.50 kg mass on a spring ($k = 200$ N/m) is pulled 0.10 m and let go.

- $\omega= \sqrt{\frac{200}{0.5}} = 20$ rad/s, so $T = \frac{2\pi}{20} =$ **0.31 s**
- $v_{\text{max}} = A\omega= 0.10(20) =$ **2.0 m/s**
- $x = 0.10 \cos(20t)$, since it starts at the end

## Energy

> [!key] Total energy
> $E = \frac{1}{2}kA^{2} = \frac{1}{2}mv^{2} + \frac{1}{2}kx^{2}$

> [!question] Example 3
> Where is the kinetic energy equal to the potential energy?

> [!answer]- Check
> $\frac{1}{2}kx^{2} = \frac{1}{2}\left(\frac{1}{2}kA^{2}\right) \to$ **$x = \frac{A}{\sqrt{2}}$**, about 0.71A. *Not* halfway.

> [!question] Example 4
> The mass hangs from the spring instead. Does that change the period?

> [!answer]- Check
> **No.** Gravity only moves the middle point down by $\frac{mg}{k}$. Measured from there, the equation is the same.

> [!question] Example 5
> Two springs $k_{1}$ and $k_{2}$ hold a mass, one on each side. Find $\omega$.

> [!answer]- Check
> Move it by $x$, and both push back: $F = -(k_{1} + k_{2})x$. **$\omega= \sqrt{\frac{k_{1} + k_{2}}{m}}$**

## More practice

> [!question] 1.
> Show that $x = A\cos(\omega t)$ solves $m\frac{d^2x}{dt^2} = -kx$, and find $\omega$.

> [!answer]- Check
> $\frac{d^2x}{dt^2} = -\omega^2x$, so $-m\omega^2x = -kx$: **$\omega = \sqrt{\frac{k}{m}}$**

> [!question] 2.
> At which $x$ is the energy half kinetic and half potential?
> a) $\frac{A}{\sqrt2}$
> b) $\frac{A}{4}$
> c) $\frac{A}{2}$
> d) 0

> [!answer]- Check
> **a) $\frac{A}{\sqrt2}$.** $\frac{1}{2}kx^2 = \frac{1}{2} \cdot \frac{1}{2}kA^2$.

> [!question] 3.
> A mass on a vertical spring stretches it 0.10 m at rest. Find the period.

> [!answer]- Check
> $mg = k(0.10)$, so $\frac{m}{k} = 0.010$: $2\pi\sqrt{0.010} =$ **0.63 s**. You don't need $m$ or $k$.
=== Unit 7 Oscillations/Notes 2, Pendulums
> [!question] Warm up
> You lengthen a pendulum. Does it swing faster or slower?

> [!answer]- Check
> **Slower.** A longer pendulum has a longer period.

> [!why] Why doesn't a pendulum's mass matter?
> A heavier bob is pulled harder by gravity, and is also harder to move, by the same factor. It's the same cancelling as in free fall. A spring isn't like that: its pull doesn't grow with the mass, so there the mass matters.

> [!why] Why only for small swings?
> The part of gravity that pulls it back is $mg \sin\theta$, which isn't proportional to $\theta$. But for small angles, $\sin\theta$ and $\theta$ (in radians) are nearly the same: $\sin0.10 = 0.0998$. So the swing is *almost* simple harmonic. For big swings the pull is weaker than that, and the period gets a bit longer.

> [!key] The method
> 1. Pull it a small angle $\theta$ from rest
> 2. Write $\sum\tau= I\left(\frac{d^{2}θ}{dt^{2}}\right)$. The torque pulls back, so it's *negative*.
> 3. Small angles: **$\sin\theta\approx\theta$**
> 4. Match it to $\frac{d^{2}θ}{dt^{2}} = -\omega^{2}\theta$ and read off $\omega$

**Example 1 (worked).** A simple pendulum: a mass m on a string $L$

- $-mgL \sin\theta= mL^{2}\left(\frac{d^{2}θ}{dt^{2}}\right)$
- $\frac{d^{2}θ}{dt^{2}} \approx-\frac{g}{L}\theta$
- $\omega^{2} = \frac{g}{L}$, so **$T = 2\pi\sqrt{\frac{L}{g}}$**

> [!question] Example 2
> Any solid object swinging around a pivot, a distance $d$ from its center of mass. (A *physical* pendulum.)

> [!answer]- Check
> $-Mgd \sin\theta= I\left(\frac{d^{2}θ}{dt^{2}}\right) \to\omega^{2} = \frac{Mgd}{I} \to$ **$T = 2\pi\sqrt{\frac{I}{Mgd}}$**

> [!question] Example 3
> A uniform rod of length $L$ swings around one end. Find $T$.

> [!answer]- Check
> $I = \frac{1}{3}ML^{2}$ and $d = \frac{L}{2}$: **$T = 2\pi\sqrt{\frac{2L}{3g}}$**

> [!question] Example 4
> A disk hangs from a wire that twists back with $\tau= -\kappa\theta$. Find $T$.

> [!answer]- Check
> $I\left(\frac{d^{2}θ}{dt^{2}}\right) = -\kappa\theta\to$ **$T = 2\pi\sqrt{\frac{I}{\kappa}}$**. A torsion pendulum needs no small-angle rule.

> [!question] Example 5. A strange one
> A tunnel runs straight through a uniform planet. A stone dropped in feels $F = -\left(\frac{GMm}{R^{3}}\right)r$. Show that it's simple harmonic, and find $T$.

> [!answer]- Check
> $\frac{d^{2}r}{dt^{2}} = -\left(\frac{GM}{R^{3}}\right)r$, so $\omega^{2} = \frac{GM}{R^{3}}$ and **$T = 2\pi\sqrt{\frac{R^{3}}{GM}}$**: the same as an orbit skimming the surface.

> [!mistake] What's wrong?
> "A heavier pendulum bob swings slower."

> [!answer]- Check
> For a simple pendulum, m cancels. Gravity pulls harder, but there's more to move. (For a *spring*, more mass does mean slower.)

## More practice

> [!question] 1.
> A meter stick swings from one end. Find its period.

> [!answer]- Check
> $2\pi\sqrt{\frac{I}{mgd}} = 2\pi\sqrt{\frac{\frac{1}{3}L^2}{g\frac{L}{2}}} = 2\pi\sqrt{\frac{2(1.0)}{3(10)}} =$ **1.6 s**

> [!question] 2.
> A simple pendulum's formula works only for small angles because
> a) the string stretches
> b) it takes $\sin\theta \approx \theta$
> c) gravity changes
> d) friction gets bigger

> [!answer]- Check
> **b) it takes $\sin\theta \approx \theta$.** At 10° the error in the period is about 0.2%, and at 45° about 4%.

> [!question] 3.
> A wire twists back with $\tau = -\kappa\theta$. What's the period of a disk with inertia $I$ hung from it?

> [!answer]- Check
> $I\frac{d^2\theta}{dt^2} = -\kappa\theta$ has the same shape as a spring's: **$2\pi\sqrt{\frac{I}{\kappa}}$**
=== Unit 7 Oscillations/Examples, Step by Step
One goal every time: get to **$a = -(\text{something})\,x$**. The something is $\omega^2$, and you're finished.

![[jl-spring-table.jpg|What each quantity does in one cycle]]

## 1. Starting in the middle of things

> A mass with $\omega = 10$ rad/s is at $x = 0.030$ m and moving *outward* at 0.40 m/s when $t = 0$. Find its amplitude, and write $x(t)$.

- $A = \sqrt{x^2 + \left(\frac{v}{\omega}\right)^2} = \sqrt{0.030^2 + 0.040^2} =$ **0.050 m**
- $x = 0.050\cos(10t + \varphi)$, with $\cos\varphi = 0.60$ and $v_0 = -A\omega\sin\varphi > 0$, so $\varphi = -0.93$ rad

## 2. Any valley is a spring

> $U(x) = x^3 - 12x$ has a valley at $x = 2$. A 3.0 kg particle sits there. You nudge it. Find $\omega$.

- Near the bottom, $U''$ plays the part of $k$: $U'' = 6x = 12$ N/m
- $\omega = \sqrt{\frac{12}{3.0}} =$ **2.0 rad/s**

> [!why] Why do so many different things swing in the same way?
> Zoom in on the bottom of *any* smooth valley, and it looks like a parabola. A parabola is a spring. So atoms, bridges, pendulums and boats all swing like a sine wave, as long as the swings are small.

## 3. Dropped onto a spring

![[jl-spring-drop.png|From first touch to the lowest point]]

> A 0.50 kg ball lands on an upright spring ($k = 100$ N/m) at 2.0 m/s. How far does it press it down?

- Lowest point: at rest. $\frac{1}{2}mv^2 + mgd = \frac{1}{2}kd^2$
- $1.0 + 5.0d = 50d^2 \to d = \frac{5.0 + \sqrt{25 + 200}}{100} =$ **0.20 m**
- Don't forget $mgd$. Gravity keeps working on the way down.

## 4. Anything that swings

![[jl-physical-pendulum.png|Gravity acts at the center of mass, a distance d from the pivot]]

> A hoop $(M, R)$ hangs on a nail. Find its period for small swings.

- $\tau = -Mgd\sin\theta \approx -Mgd\,\theta$, so $\omega = \sqrt{\frac{Mgd}{I}}$
- $d = R$, and about the rim $I = MR^2 + MR^2 = 2MR^2$
- **$T = 2\pi\sqrt{\frac{2R}{g}}$**, like a simple pendulum as long as the hoop is wide

> [!question] Your turn
> Now a solid disk $(M, R)$ on a nail at its rim. Is it quicker or slower?

> [!answer]- Check
> $I = \frac{3}{2}MR^2$, so $T = 2\pi\sqrt{\frac{3R}{2g}}$: **quicker**. More of its mass is near the nail.

## 5. When it dies away

![[jl-damped.png|Friction eats the height of the swings, but hardly changes their timing]]

A real swing loses a fixed *share* of its energy each time, so the peaks shrink like $e^{-t}$. The exam won't ask you to solve this, but it may show you the graph.
=== Unit 7 Oscillations/Practice
> [!question] 1.
> $x = 0.20 \cos(5t)$ (in m). Find the amplitude, period and greatest speed.

> [!answer]- Check
> **0.20 m** $\cdot\frac{2\pi}{5} =$ **1.3 s** $\cdot0.20(5) =$ **1.0 m/s**

> [!question] 2.
> A spring's mass is made 4 times bigger. What happens to $T$? To the greatest speed, with the same A?

> [!answer]- Check
> $T$ **doubles**. $v_{\text{max}} = A\omega$ **halves**.

> [!question] 3.
> A 2.0 kg mass has $a = -9x$ (in $\frac{m}{s^{2}}$). Find $\omega$ and $k$.

> [!answer]- Check
> $\omega=$ **3 rad/s**, and $k = m\omega^{2} =$ **18 N/m**

> [!question] 4.
> A clock's pendulum is taken to the Moon, where $g$ is $\frac{1}{6}$ as big. What happens to its period?

> [!answer]- Check
> **$\sqrt{6} \approx2.4$ times longer.** The clock runs slow.

> [!question] 5.
> A hoop $(M,\, R)$ hangs on a nail. Find its period.

> [!answer]- Check
> $I = MR^{2} + MR^{2} = 2MR^{2}$, $d = R$: **$T = 2\pi\sqrt{\frac{2R}{g}}$**

> [!question] 6.
> At $x = \frac{A}{2}$, what fraction of the energy is kinetic?

> [!answer]- Check
> $U$ is $\left(\frac{1}{2}\right)^{2} = \frac{1}{4}$, so $K$ is **¾**

> [!question] 7.
> A block of mass $M$ on a spring moves through the middle at $v$. A lump m drops straight onto it there and sticks. What happens to A?

> [!answer]- Check
> Sideways momentum: $V = \frac{Mv}{M + m}$. Energy: $\frac{1}{2}(M + m)V^{2} = \frac{1}{2}kA'^{2} \to$ **$A' = A\sqrt{\frac{M}{M + m}}$**, smaller
=== Unit 7 Oscillations/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (6 points)
> A uniform disk $(M,\, R)$ is pivoted at a point on its rim, and swings through small angles.
> (a) Find I. (b) Write the differential equation. (c) Find $T$.

> [!answer]- Solutions
> (a) 1 point: parallel axis. 1 point: **$\frac{3}{2}MR^{2}$**
> (b) 1 point: $-MgR \sin\theta= I\left(\frac{d^{2}θ}{dt^{2}}\right)$. 1 point: $\sin\theta\approx\theta$, giving **$\frac{d^{2}θ}{dt^{2}} = -\frac{2g}{3R}\theta$**
> (c) 1 point: $\omega^{2} = \frac{2g}{3R}$. 1 point: **$T = 2\pi\sqrt{\frac{3R}{2g}}$**

> [!question] 2. (6 points)
> A 1.0 kg block on a spring ($k = 100$ N/m) moves with amplitude 0.20 m.
> (a) Find the total energy. (b) Its speed at $x = 0.12$ m? (c) Write $x(t)$ if it starts at $x = 0$, moving in the + direction.

> [!answer]- Solutions
> (a) 1 point: $\frac{1}{2}kA^{2}$. 1 point: **2.0 J**
> (b) 1 point: $K = 2.0 - 0.72 = 1.28$. 1 point: **1.6 m/s**
> (c) 1 point: $\omega= 10$ rad/s. 1 point: **$x = 0.20 \sin(10t)$**

**11 or 12:** you've finished the course. Go to the exam review. **8 to 10:** redo what you missed tomorrow. **Under 8:** practice getting to "$\frac{d^{2}x}{dt^{2}} = -\omega^{2}x$". Everything else follows from that line.
=== Unit 7 Oscillations/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\frac{d^2x}{dt^2} = -25x$. The period is
   a) 0.25 s
   b) 1.3 s
   c) 5.0 s
   d) 31 s

> [!answer]- Check
> **b) 1.3 s.** $\omega = 5$, so $\frac{2\pi}{5}$.

2. $x = 0.20\cos(4t)$. The greatest speed is
   a) 0.050 m/s
   b) 0.20 m/s
   c) 0.80 m/s
   d) 3.2 m/s

> [!answer]- Check
> **c) 0.80 m/s.** $A\omega$.

3. And the greatest acceleration
   a) 0.20 m/s²
   b) 0.80 m/s²
   c) 3.2 m/s²
   d) 16 m/s²

> [!answer]- Check
> **c) 3.2 m/s².** $A\omega^2$.

4. A mass on two *identical* springs, one on each side, swings with $\omega =$
   a) $\sqrt{\frac{k}{m}}$
   b) $\sqrt{\frac{2k}{m}}$
   c) $\sqrt{\frac{k}{2m}}$
   d) $2\sqrt{\frac{k}{m}}$

> [!answer]- Check
> **b) $\sqrt{\frac{2k}{m}}$.** Both pull it back.

5. Where is $K = U$ for a mass on a spring?
   a) In the middle
   b) At $x = \frac{A}{\sqrt{2}}$
   c) At $x = \frac{A}{4}$
   d) At $x = \frac{A}{2}$

> [!answer]- Check
> **b) At $x = \frac{A}{\sqrt{2}}$.** $\frac{1}{2}kx^2$ must be half of $\frac{1}{2}kA^2$.

6. A uniform rod of length $L$ swings about one end. Its period is that of a simple pendulum with length
   a) $\frac{1}{2}L$
   b) $L$
   c) $\frac{3}{2}L$
   d) $\frac{2}{3}L$

> [!answer]- Check
> **d) $\frac{2}{3}L$.** $\frac{I}{Md} = \frac{L^2/3}{L/2}$.

7. A pendulum hangs in an elevator that accelerates *up*. Its period
   a) becomes infinite
   b) stays the same
   c) gets shorter
   d) gets longer

> [!answer]- Check
> **c) gets shorter.** It's as if $g$ were bigger.

8. Near a minimum of $U(x)$ at $x_0$, a mass $m$ swings with $\omega =$
   a) $\frac{U'(x_0)}{m}$
   b) $\sqrt{\frac{U(x_0)}{m}}$
   c) $\sqrt{\frac{U''(x_0)}{m}}$
   d) $\sqrt{\frac{m}{U''(x_0)}}$

> [!answer]- Check
> **c) $\sqrt{\frac{U''(x_0)}{m}}$.** $U''$ plays the part of $k$.

9. $x = A\cos(\omega t + \phi)$ and the mass starts in the middle, moving in the $+$ direction. $\phi$ is
   a) $\frac{\pi}{2}$
   b) $-\frac{\pi}{2}$
   c) $\pi$
   d) 0

> [!answer]- Check
> **b) $-\frac{\pi}{2}$.** $\cos\phi = 0$ and $-\sin\phi > 0$.

10. A pendulum's motion is simple harmonic only if
   a) the bob is heavy
   b) the string is long
   c) there's no gravity
   d) the angle is small

> [!answer]- Check
> **d) the angle is small.** Then $\sin\theta \approx \theta$.

## Free response, 7 points

A uniform disk $(M, R)$ is hung from a pin at a distance $\frac{R}{2}$ from its center, and swings with small angles. (a) Find its rotational inertia about the pin. (b) Write the equation of motion, and show that it's simple harmonic. (c) Find the period. (d) The pin is moved closer and closer to the center. What happens to the period, and why?

## Solution

> [!answer]- Free response, scored
> **(a)** $\frac{1}{2}MR^2 + M\frac{R^2}{4}$ **[1]** $= \frac{3}{4}MR^2$ **[1]**
> **(b)** $-Mg\frac{R}{2}\sin\theta = \frac{3}{4}MR^2\frac{d^2\theta}{dt^2}$ **[1]**. For small angles $\frac{d^2\theta}{dt^2} = -\frac{2g}{3R}\theta$, the form $-\omega^2\theta$ **[1]**
> **(c)** $T = 2\pi\sqrt{\frac{3R}{2g}}$ **[1]**
> **(d)** It grows without limit **[1]**, because gravity's torque goes to zero while $I$ doesn't **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== References/Best Places to Study
Pick **one to explain** and **one to practice**. Use the rest when you're stuck.

| Source | Best for | Use it when |
|---|---|---|
| [**Laufer Physics**, Physics C: Mechanics](https://sites.google.com/view/lauferphysics/ap-physics-c-mech) | Full notes with worked examples, the same notes with blanks to fill in, practice problems and tests with answers | every unit. Start here. |
| [Flipping Physics, Physics C](https://www.youtube.com/results?search_query=Flipping+Physics+AP+Physics+C+mechanics) | Topic reviews with calculus. More on [its site](https://www.flippingphysics.com/ap-physics-C-review.html). | every unit |
| [Dan Fullerton, APlusPhysics](https://aplusphysics.com) | A full set of C lessons with guide sheets | you want a second course |
| [Michel van Biezen](https://www.youtube.com/results?search_query=Michel+van+Biezen+mechanics+calculus) | Hundreds of short problems | rotation or inertia won't work |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+physics+rotational+motion) | Worked examples, mostly without calculus | the basics are shaky |
| [Walter Lewin, 8.01](https://www.youtube.com/results?search_query=Walter+Lewin+8.01+lectures) | Famous MIT lectures with real demonstrations | you want to love it |
| [MIT OpenCourseWare](https://ocw.mit.edu) | Problem sets with solutions, harder than AP | you're aiming for a 5 with room to spare |
| [3Blue1Brown](https://www.youtube.com/results?search_query=3Blue1Brown+differential+equations) | The calculus behind it, in pictures | the math feels like magic |
| [HyperPhysics](http://hyperphysics.phy-astr.gsu.edu) | A map of formulas and ideas | you forgot one |
| [AP Daily](https://www.youtube.com/results?search_query=AP+Daily+Physics+C+Mechanics+review) | Free-response practice with AP teachers | April and May |
| [OpenStax University Physics 1](https://openstax.org/details/books/university-physics-volume-1) | A free textbook with calculus | you need more problems |

**Do real ones:** the [College Board's Mechanics page](https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics/exam) has many years of past questions. The physics hasn't changed, so old ones are still excellent.

**Try before you watch.** Pause, name the law, set up the integral, and only then press play.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [College Board: the course](https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics) | The list of units and topics, in their order |
| [College Board: the exam](https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics/exam) | Times, number of questions, weights, and the kinds of free response |
| [The official equation sheet](https://apcentral.collegeboard.org/media/pdf/ap-physics-c-mechanics-equations-sheet.pdf) | The Formula Sheet note |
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
| [Cup of Russia 2010 - Yuko Kawaguti (2)](https://commons.wikimedia.org/wiki/File:Cup_of_Russia_2010_-_Yuko_Kawaguti_%282%29.jpg) | deerstop | CC0 |

Photographs were made smaller to fit the page. If you copy one into your own work, name its author and its license the same way.

Many of the diagrams in the example notes (20 of them) are by **Jeff Laufer**, from the course notes on [Laufer Physics](https://sites.google.com/view/lauferphysics/home), and are used with permission. A few were cropped or corrected for this world. The words, the problems and any mistakes in them are ours. For the full notes, blank versions to fill in and practice tests, go to that site.
