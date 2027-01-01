=== The Exam/How the Exam Works
Checked against the College Board's page for the **May 2027** exam (Wednesday, May 5). The times and the number of questions are new this year, so older books are out of date.

| Section | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 42 | **85 min** | 50% |
| Free response | 4 | **95 min** | 50% |

A calculator is allowed throughout, and there's an equation sheet. You handwrite the free response. It's a separate exam from Mechanics, with its own score.

## How much each unit counts

| Unit here | On the College Board's list | Share of the multiple choice |
|---|---|---|
| 1 Fields and Gauss's law | Unit 8 | 15 to 25% |
| 2 Potential | Unit 9 | 10 to 20% |
| 3 Conductors and capacitors | Unit 10 | 10 to 15% |
| 4 Circuits | Unit 11 | 15 to 25% |
| 5 Magnetic fields | Unit 12 | 10 to 20% |
| 6 Induction | Unit 13 | 10 to 20% |

## The four free-response questions

| Type | What you do |
|---|---|
| **Mathematical routines** | Derive with symbols and calculus, then calculate |
| **Translation between representations** | Draw a field or a graph, derive, and check that they agree |
| **Experimental design** | Plan an experiment, then graph data and use the line |
| **Qualitative/quantitative translation** | Predict in words, derive, then connect the two |

## Habits that earn points

1. **Start with a law**: write $\oint E \cdot dA = \frac{Q_{\text{enc}}}{\varepsilon_{0}}$, or $\mathcal{E} = -\frac{d\Phi}{dt}$, before anything else
2. **Draw your surface or loop**, and say why the field is the same along it
3. For circuits, redraw at **$t = 0$** and after a **long time**
4. Show the limits on integrals, and what $dq$, $dA$ or $dl$ becomes
5. For Lenz's law, say all three: the flux's direction, how it's changing, and what the loop does about it
=== The Exam/How to Answer the Free Response
Four questions, about 24 minutes each. Most E&M points are for **choosing the right surface, loop or slice**, and saying why.

## A derivation, scored

> A long solid cylinder of radius $R$ has charge spread evenly through it, $\rho$ in each cubic meter. Derive $E$ at a distance $r < R$ from its axis.

> [!question] Try it first
> Eight minutes.

> [!answer]- The answer, with its points
> $\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$ **[1: the law]**
> A cylinder of radius $r$ and length $L$ around the axis. By symmetry $E$ is the same all over its side and points straight out: $E(2\pi rL)$ **[1: surface, with the reason]**
> $Q_{\text{enc}} = \rho\pi r^2L$ **[1: only the charge inside]**
> $E = \frac{\rho r}{2\varepsilon_0}$ **[1]**

> [!mistake] The same question, 1 point
> "$E = \frac{\lambda}{2\pi\varepsilon_0r}$, from the equation for a line of charge."

> [!answer]- What went wrong?
> That's for **outside**. Inside, only *part* of the charge counts. "Derive" also means: begin with Gauss's law, not with a remembered result.

## Which tool?

| You see | Reach for |
|---|---|
| A ball, a long wire, a big sheet | **Gauss**: $\oint \vec{E}\cdot d\vec{A}$ |
| A ring, an arc, a short rod | **slices**: $dE = \frac{k\,dq}{r^2}$, symmetry first |
| Current in a long wire or a coil | **Ampere**: $\oint \vec{B}\cdot d\vec{l}$ |
| Something about flux *changing* | **Faraday**, then **Lenz** for the direction |
| A switch that closes | the two moments: *just after* and *long after* |
| "Show that the charge follows..." | loop rule → separate → integrate |

## Saying which way

A direction without a reason earns half at most. Use three steps: *the flux points..., and it's growing/shrinking, so the loop's own field points..., which needs a current...*

> [!why] Why do they ask "is it bigger, smaller or the same?" so often?
> To see if you know **what stays the same**. Battery connected: $V$. Taken off: $Q$. In series: $Q$ or $I$. In parallel: $V$. Say that first, and the rest follows.

## The other three kinds

- **Translation:** graphs that agree with equations. Give the starting value, the end value and the shape.
- **Experimental design:** see [[The Lab Question]]
- **Qualitative and quantitative:** words, then algebra, then point at the *part of the equation* that proves your words

**Stuck?** Write the law with its integral, name the surface, and use a letter for the answer in the next part.
=== The Exam/Formula Sheet
Everything here is printed on the sheet you get in the exam, checked against the [official one](https://apcentral.collegeboard.org/media/pdf/ap-physics-c-electricity-and-magnetism-equations-sheet.pdf). (It repeats the whole Mechanics page too.) The right column is ours: what each line *means*, and when to reach for it.

> [!why] Why study a sheet you're given?
> Because it has no labels saying which formula solves your problem. If you already know the sheet, you glance at it for a detail. If you don't, you lose ten minutes hunting. **Print it, and do every practice problem with it beside you.**

## Fields and potential

| Formula | What it says |
|---|---|
| $|\vec{F}_E| = \frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}$, $\vec{E} = \frac{\vec{F}_E}{q}$ | Point charges |
| $\vec{E} = \frac{1}{4\pi\varepsilon_0}\int\frac{dq}{r^2}\hat{r}$ | Rings, arcs, rods: slice it |
| $\Phi_E = \int\vec{E}\cdot d\vec{A}$, $\oint\vec{E}\cdot d\vec{A} = \frac{q_{enc}}{\varepsilon_0}$ | Gauss: balls, long cylinders, big sheets |
| $Q_{total} = \int\rho(r)\,dV$ | When the charge isn't even |
| $U_E = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}$, $V = \frac{1}{4\pi\varepsilon_0}\int\frac{dq}{r}$ | No directions, so often easier |
| $\Delta V = -\int_a^b\vec{E}\cdot d\vec{r}$, $E_x = -\frac{dV}{dx}$ | From $E$ to $V$, and back |
| $\Delta U_E = q\Delta V$ | Energy of a moved charge |

## Capacitors and circuits

| Formula | What it says |
|---|---|
| $C = \frac{Q}{\Delta V}$, $C = \frac{\kappa\varepsilon_0A}{d}$, $\kappa = \frac{\varepsilon}{\varepsilon_0}$ | Any capacitor, and flat plates |
| $U_C = \frac{1}{2}Q\Delta V$ | Also $\frac{Q^2}{2C}$ and $\frac{1}{2}C(\Delta V)^2$ |
| $I = \frac{dq}{dt} = \int\vec{J}\cdot d\vec{A}$, $\vec{E} = \rho\vec{J}$ | Current, and what drives it |
| $R = \frac{\rho\ell}{A}$, $I = \frac{\Delta V}{R}$, $P = I\Delta V$ | Resistors |
| $R_s = \sum R_i$, $\frac{1}{R_p} = \sum\frac{1}{R_i}$ | In a row, side by side |
| $\frac{1}{C_s} = \sum\frac{1}{C_i}$, $C_p = \sum C_i$ | The other way round |
| $\tau = R_{eq}C_{eq}$ | $R_{eq}$ as seen *from the capacitor* |

## Magnetism and induction

| Formula | What it says |
|---|---|
| $\oint\vec{B}\cdot d\vec{A} = 0$ | Field lines never end: no single poles |
| $\vec{F}_B = q(\vec{v} \times \vec{B})$, $\vec{F}_B = \int I(d\vec{\ell} \times \vec{B})$ | On a charge, on a wire |
| $d\vec{B} = \frac{\mu_0}{4\pi}\frac{I(d\vec{\ell} \times \hat{r})}{r^2}$ | Biot-Savart: arcs and short pieces |
| $\oint\vec{B}\cdot d\vec{\ell} = \mu_0I_{enc}$ | Ampere: long wires, thick wires, coils |
| $B_{sol} = \mu_0nI$ | $n$ is turns on each **meter** |

## Magnetism and induction, continued

| Formula | What it says |
|---|---|
| $\Phi_B = \int\vec{B}\cdot d\vec{A}$ | Slice the loop if $B$ changes across it |
| $\mathcal{E} = \oint\vec{E}\cdot d\vec{\ell} = -\frac{d\Phi_B}{dt}$, $|\mathcal{E}_{sol}| = N\left|\frac{d\Phi_B}{dt}\right|$ | Faraday. The minus is Lenz. |
| $L_{sol} = \frac{\mu_{core}N^2A}{\ell}$, $U_L = \frac{1}{2}LI^2$ | A coil, and its energy |
| $\mathcal{E} = -L\frac{dI}{dt}$, $\tau = \frac{L}{R_{eq}}$ | It fights *changes* of current |
| $\omega_{LC} = \frac{1}{\sqrt{LC}}$ | Charge swinging back and forth |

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

## Not on the sheet, so learn it

- Results you may have to *derive*: wire $\frac{\lambda}{2\pi\varepsilon_0r}$, sheet $\frac{\sigma}{2\varepsilon_0}$, inside an even ball $\frac{kQr}{R^3}$
- Long wire $B = \frac{\mu_0I}{2\pi r}$, center of a loop $\frac{\mu_0I}{2R}$
- Charging: $1 - e^{-t/\tau}$. Dying away: $e^{-t/\tau}$.
- Moving bar: $\mathcal{E} = B\ell v$. Circling charge: $r = \frac{mv}{qB}$.
- Energy in each cubic meter: $\frac{1}{2}\varepsilon_0E^2$ and $\frac{B^2}{2\mu_0}$
- Inside a conductor at rest, $E = 0$
=== The Exam/The Lab Question
The trick is nearly always the same: **get a straight line**, then say what its slope means.

> [!question] Example 1
> You time how a capacitor's voltage falls as it empties through a known $R$. What do you plot to get $C$?

> [!answer]- Check
> $V = V_{0}e^{-t/RC} \to\ln V = \ln V_{0} - \frac{t}{RC}$. Plot **$\ln V$ against $t$**. The slope is $-\frac{1}{RC}$.

> [!question] Example 2
> You measure a battery's end voltage $V$ for several currents I. How do you get $\mathcal{E}$ and $r$?

> [!answer]- Check
> $V = \mathcal{E} - Ir$. Plot **$V$ against I**: the intercept is **$\mathcal{E}$**, the slope is **$-r$**.

> [!question] Example 3
> How do you find a metal's resistivity from wires of different length?

> [!answer]- Check
> $R = \frac{\rho L}{A}$. Measure $V$ and I for each length, with the same thickness. Plot **$R$ against $L$**: the slope is $\frac{\rho}{A}$. Measure the width with a micrometer.

> [!question] Example 4
> You measure $B$ at several distances $r$ from a long wire. What's straight?

> [!answer]- Check
> **$B$ against $\frac{1}{r}$**, with slope $\frac{\mu_{0}I}{2\pi}$

> [!question] Example 5
> You vary the distance $d$ between a capacitor's plates and measure $C$. How do you find $\varepsilon_{0}$?

> [!answer]- Check
> Plot **$C$ against $\frac{1}{d}$**. The slope is $\varepsilon_{0}A$.

## Plan it so a stranger could do it

- What you measure, **with which meter, connected how**
- What you change, and what you keep the same
- **Several values, and several tries of each**
- One way to make the error smaller, and *why* it helps
=== The Exam/Quick Cards
Cover the right side and say it aloud. These also work as flashcards.

- **Gauss's law:** $\oint E \cdot dA = \frac{Q_{\text{enc}}}{\varepsilon_{0}}$
- **Field of a long wire of charge:** $E = \frac{\lambda}{2\pi\varepsilon_{0}r}$
- **Field of a big sheet:** $E = \frac{\sigma}{2\varepsilon_{0}}$
- **Field inside an evenly charged ball:** $E = \frac{kQr}{R^{3}}$
- **Potential of a point charge:** $V = \frac{kq}{r}$
- **Field from potential:** $E = -\frac{dV}{dx}$
- **Potential from field:** $\Delta V = -\int E\,dr$
- **Field just outside a conductor:** $E = \frac{\sigma}{\varepsilon_{0}}$
- **Capacitance of flat plates:** $C = \frac{\kappa\varepsilon_{0}A}{d}$
- **Energy in a capacitor:** $U = \frac{1}{2}CV^{2}$
- **Current:** $I = \frac{dQ}{dt}$
- **Resistance of a wire:** $R = \frac{\rho L}{A}$
- **Charging a capacitor:** $Q = C\mathcal{E}(1 - e^{-t/RC})$
- **Time constant of an $RC$ circuit:** $\tau= RC$
- **Radius of a charge's circle in a magnetic field:** $r = \frac{mv}{qB}$
- **Ampere's law:** $\oint B \cdot dl = \mu_{0}I_{\text{enc}}$
- **Field of a long current:** $B = \frac{\mu_{0}I}{2\pi r}$
- **Field in a solenoid:** $B = \mu_{0}$nI
- **Faraday's law:** $\mathcal{E} = -N\left(\frac{d\Phi}{dt}\right)$
- **Emf of a sliding bar:** $\mathcal{E} = BLv$
- **Emf of an inductor:** $\mathcal{E} = -L\left(\frac{dI}{dt}\right)$
- **Energy in an inductor:** $U = \frac{1}{2}LI^{2}$
- **Time constant of an RL circuit:** $\tau= \frac{L}{R}$
- **$LC$ circuit:** $\omega= \frac{1}{\sqrt{LC}}$
=== The Exam/Mixed Practice Test
Ten questions, 20 minutes. Do each on paper, then open it.

> [!question] 1.
> $E = 0$ all over a closed surface. What do you know about the charge inside?

> [!answer]- Check
> The **net** charge is 0. There can still be equal + and − charges. (Unit 1)

> [!question] 2.
> An evenly charged ball: at which two radii is $E$ half its greatest value?

> [!answer]- Check
> Inside at **$\frac{R}{2}$**, outside at **$\sqrt{2} \cdot R$**. (Unit 1)

> [!question] 3.
> $V = 100 - 5x^{2}$ (in volts). Which way is a positive charge at $x = 2$ pushed?

> [!answer]- Check
> $E = 10x = 20$ V/m: **toward $+x$**, downhill in $V$. (Unit 2)

> [!question] 4.
> A capacitor is charged and unplugged. Its plates are pushed together to half the distance. What happens to the energy?

> [!answer]- Check
> $Q$ is fixed and $C$ doubles, so $U = \frac{Q^{2}}{2C}$ **halves**. (Unit 3)

> [!question] 5.
> A 6 Ω and a 12 Ω resistor are in parallel on a battery. Which makes more heat?

> [!answer]- Check
> The same $V$, so $P = \frac{V^{2}}{R}$: the **6 Ω**, twice as much. (Unit 4)

> [!question] 6.
> A capacitor is charging. When does it take in energy fastest: at the start, the end or in between?

> [!answer]- Check
> **In between.** $P =$ IV_$c$. At the start $V_{\text{c}} = 0$, at the end $I = 0$. (Unit 4)

> [!question] 7.
> An electron moves east in a field that points north. Which way is the force?

> [!answer]- Check
> For a positive charge, east × north is up. For an electron: **down**. (Unit 5)

> [!question] 8.
> A thick wire's current doubles, and so does its radius. What happens to $B$ at its surface?

> [!answer]- Check
> $\frac{\mu_{0}I}{2\pi R}$: **the same**. (Unit 5)

> [!question] 9.
> A bar slides on rails at a steady $v$. You double $B$. How does the force you need change?

> [!answer]- Check
> $F = \frac{B^{2}L^{2}v}{R}$: **4 times**. (Unit 6)

> [!question] 10.
> In an $LC$ circuit, the capacitor is empty for an instant. Where's all the energy?

> [!answer]- Check
> In the **inductor**, as $\frac{1}{2}LI^{2}$. The current is at its greatest. (Unit 6)

**Score:** 9 or 10, start on real free-response questions. 6 to 8, go back to the units beside your misses. Under 6, redo each unit's quiz first.
=== Unit 1 Fields and Gauss's Law/Notes 1, Charge, Force and Field
**How to use these notes.** Fill in each gap on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours. On the College Board's list, this course is Units 8 to 13. Here it starts at 1.

> [!question] Warm up
> You rub a balloon on your hair and it sticks to a wall, though the wall isn't charged. How?

> [!answer]- Check
> The balloon pushes the wall's electrons slightly away. The nearer side is left with the opposite charge, and closer means stronger, so it pulls. That's **polarization**.

## What charge does

There are two kinds of charge, and people named them + and −. Like charges push apart, and opposite ones pull together. How strongly depends on two things.

**How much charge.** Double one of them, and it's as if there were two of them, each pulling as before: double the force. So the force goes with $q_{1}$ *times* $q_{2}$.

**How far apart.** The influence of a charge spreads out in every direction. At distance $r$, it's spread over a sphere of area $4\pi r^{2}$. Go twice as far, and it's spread over four times the area, so there's a quarter as much at each point. Bring them **closer**, and it grows fast: half the distance, four times the force.

> [!why] Why talk about a "field" at all?
> How does a charge "know" that another is there, across empty space? The best answer is that every charge changes the space around itself. That change is the **field**. A second charge feels the field *where it is*. If you wiggle the first one, the news travels outward at the speed of light. So the field is real, not just a trick for calculating.

> [!key] Coulomb's law
> $F = \frac{kq_{1}q_{2}}{r^{2}}$, with $k = \frac{1}{4\pi\varepsilon_{0}} = 9.0 \times10^{9}$. Like charges push apart, unlike pull together.

> [!question] Fill in the gaps
> The electric field is the force on each ______ of charge: $E =$ ______ . It points ______ positive charge and ______ negative charge.
> For a point charge, $E =$ ______ .

> [!answer]- Check
> **coulomb**; **$\frac{F}{q}$**; **away from**; **toward**; **$\frac{kq}{r^{2}}$**

![[field-lines.svg|Lines leave plus and end on minus. Closer together means stronger.]]

**Example 1 (worked).** Charges of $+4$ μC and $+1$ μC are 3.0 m apart. Where is the field zero?

It must be between them, since only there do the fields point opposite ways. Let $x$ be the distance from the 4 μC:

$\frac{4}{x^{2}} = \frac{1}{(3 - x)^{2}} \to\frac{2}{x} = \frac{1}{3 - x} \to x =$ **2.0 m**

*Closer to the smaller charge. That makes sense.*

> [!question] Example 2
> $+q$ sits at $(0,\, a)$ and another $+q$ at $(0,\, -a)$. Find $E$ on the $x$-axis at $x$.

> [!hint]- Symmetry first
> The up and down parts cancel. Only the $x$ parts add, each with $\cos\theta= \frac{x}{\sqrt{x^{2} + a^{2}}}$.

> [!answer]- Check
> $E = 2 \cdot\frac{kq}{x^{2} + a^{2}} \cdot\frac{x}{\sqrt{x^{2} + a^{2}}} =$ **$\frac{2kqx}{(x^{2} + a^{2})^{3/2}}$**, along $+x$

> [!question] Example 3
> Where on the $x$-axis is that field biggest?

> [!answer]- Check
> $\frac{dE}{dx} = 0$ gives $x^{2} + a^{2} - 3x^{2} = 0 \to$ **$x = \frac{a}{\sqrt{2}}$**

## Fields of solid shapes

Coulomb's law is only about *points*. A rod or a ring isn't a point. But a tiny piece of it is as good as one. So cut it into tiny pieces, write the field of one, and add them all up. Adding up infinitely many tiny pieces is an integral.

Before you integrate, look for **symmetry**. If each piece has a partner whose sideways push cancels its own, you never need to work out the sideways part at all.

> [!key] The method
> 1. Cut the shape into tiny charges $dq$
> 2. Write $dE = k\,\frac{dq}{r^{2}}$
> 3. Use **symmetry** to keep only one direction
> 4. Write $dq$ with $\lambda$, $\sigma$ or $\rho$, and integrate

**Example 4 (worked).** A ring (radius $R$, charge $Q$), at a point $x$ along its axis

- Every bit is the same distance away: $r = \sqrt{x^{2} + R^{2}}$
- Sideways parts cancel. Along the axis: $dE = \left(k\,\frac{dq}{r^{2}}\right)\left(\frac{x}{r}\right)$
- Nothing else changes around the ring, so $\int\,dq = Q$: **$E = \frac{kQx}{(x^{2} + R^{2})^{3/2}}$**

> [!question] Example 5
> A rod of length $L$ and charge $Q$ lies on the $x$-axis from 0 to $L$. Find $E$ at a point a distance $d$ past its end.

> [!answer]- Check
> $E = \int_{d}^{d + L} \frac{k\left(\dfrac{Q}{L}\right)}{r^{2}}\,dr = \frac{kQ}{L}\left[\frac{1}{d} - \frac{1}{d + L}\right] =$ **$\frac{kQ}{d(d + L)}$**

> [!question] Check the extreme
> What does that become when $d$ is much bigger than $L$?

> [!answer]- Check
> **$\frac{kQ}{d^{2}}$**, a point charge. From far away, everything looks like one.

## More practice

> [!question] 1.
> A ring of radius $R$ and charge $Q$: find the field on its axis, a distance $x$ away.

> [!answer]- Check
> Sideways parts cancel. Each bit gives $\frac{k\,dq}{r^2} \cdot \frac{x}{r}$, all with the same $r$: **$\frac{kQx}{(x^2 + R^2)^{3/2}}$**

> [!question] 2.
> At the center of that ring the field is
> a) $\frac{kQ}{R}$
> b) infinite
> c) $\frac{kQ}{R^2}$
> d) 0

> [!answer]- Check
> **d) 0.** Every bit has another bit straight across, pulling the other way.

> [!question] 3.
> A rod from $x = 0$ to $L$ has a charge $Q$. Set up the field at $x = L + a$.

> [!answer]- Check
> $dE = \frac{k\lambda\,dx}{(L + a - x)^2}$, with $\lambda = \frac{Q}{L}$. From 0 to $L$: $k\lambda\left(\frac{1}{a} - \frac{1}{L + a}\right) =$ **$\frac{kQ}{a(L + a)}$**
=== Unit 1 Fields and Gauss's Law/Notes 2, Gauss's Law
> [!question] Warm up
> Rain falls straight down. How do you hold a hoop so the most rain goes through it? The least?

> [!answer]- Check
> Flat gives the most. On its edge gives none. **Flux** counts how much *goes through*.

> [!question] Fill in the gaps
> For a flat surface, $\Phi=$ ______ , where $\theta$ is between the field and the line ______ to the surface.

> [!answer]- Check
> **$EA \cos\theta$**; **straight out of (normal)**

## Why Gauss's law is true

Think of field lines as water spraying out of a sprinkler. Put a bag around the sprinkler, of any shape. All the water has to pass through the bag, whether it's big or small, round or lumpy. So **the total flow out tells you how much is being made inside**, and nothing else.

For a point charge, check it on a sphere: the field is $\frac{kq}{r^{2}}$, and the area is $4\pi r^{2}$. Multiply, and the $r^{2}$ cancels: $4\pi kq$, for *any* radius. That's where the $\frac{1}{r^{2}}$ matters. If the force fell off in any other way, Gauss's law would be false.

Charges outside the bag send lines *through* it: in one side, out the other. Total: zero.

> [!key] Gauss's law
> **$\oint E \cdot dA = \frac{Q_{\text{enc}}}{\varepsilon_{0}}$**
> The total flux out of any *closed* surface depends only on the charge **inside**.

> [!question] Think
> A point charge sits outside a closed box. What's the total flux through the box?

> [!answer]- Check
> **Zero.** Every line that goes in comes out. $E$ isn't zero there, but the *flux* is.

## Using it

> [!key] It only gives you $E$ when there's symmetry
> Choose a surface where $E$ is the **same size** all over and **straight through** (or runs along it, giving no flux).
> Ball: a sphere. Long wire: a cylinder. Big sheet: a box or pillbox.

> [!why] Why do you need symmetry, if the law is always true?
> The law gives you the *total* flow. To get $E$ at one point, the flow must be spread **evenly** over your surface, so that total is $E$ times the area. Pick a surface where that's true: a sphere around a ball, a can around a wire, a box through a flat sheet.

**Example 1 (worked).** A long wire with charge $\lambda$ on each meter

- Surface: a cylinder of radius $r$ and length $L$. No flux through the ends.
- $E(2\pi rL) = \frac{\lambda L}{\varepsilon_0}$
- **$E = \frac{\lambda}{2\pi\varepsilon_{0}r}$**

> [!question] Example 2
> A big flat sheet with charge $\sigma$ on each square meter

> [!hint]- Pillbox
> A small box through the sheet. Flux leaves through *two* faces.

> [!answer]- Check
> $2EA = \frac{\sigma A}{\varepsilon_{0}} \to$ **$E = \frac{\sigma}{2\varepsilon_{0}}$**, the same at any distance

**Example 3.** A solid ball (R) with charge $Q$ spread evenly through it

> [!question] Do both parts
> Find $E$ (a) outside, $r > R$ (b) inside, $r < R$.

> [!hint]- For (b)
> The charge inside $r$ is the same share as the volume: $Q_{\text{enc}} = Q\left(\frac{r^{3}}{R^{3}}\right)$.

> [!answer]- Check
> (a) $E(4\pi r^{2}) = \frac{Q}{\varepsilon_{0}} \to$ **$E = \frac{kQ}{r^{2}}$**
> (b) $E(4\pi r^{2}) = \frac{Qr^{3}}{\varepsilon_{0}R^{3}} \to$ **$E = \frac{kQr}{R^{3}}$**
> At $r = R$ both give $\frac{kQ}{R^{2}}$ ✓

![[gauss-sphere.svg|Inside, E grows with r. Outside, it falls off like a point charge.]]

> [!why] Why does the field *grow* with $r$ inside?
> Go farther out inside the ball, and your sphere's area grows as $r^{2}$, but the charge inside it grows as $r^{3}$. The charge wins, so $E$ grows like $\frac{r^{3}}{r^{2}} = r$. Outside, no more charge is added, only area. So it falls.

> [!question] Example 4. When the charge isn't even
> A ball of radius $R$ has $\rho(r) = br$. Find $E$ inside.

> [!hint]- Shells
> $dq = \rho\,dV$, with $dV = 4\pi r^{2}\,dr$.

> [!answer]- Check
> $Q_{\text{enc}} = \int_{0}^{r} (bs)(4\pi s^{2})\,ds = \pi br^{4}$. $E(4\pi r^{2}) = \frac{\pi br^{4}}{\varepsilon_{0}} \to$ **$E = \frac{br^{2}}{4\varepsilon_{0}}$**

> [!mistake] What's wrong?
> "$Q_{\text{enc}} = \rho V$, so for $\rho= br$, $Q_{\text{enc}} = (br)\left(\frac{4}{3}\right)\pi r^{3}$."

> [!answer]- Check
> That works only when $\rho$ is **constant**. When it changes, you must integrate over shells.

## More practice

> [!question] 1.
> A solid insulating ball ($Q$, radius $R$) is charged evenly. Find $E$ at $r < R$.

> [!answer]- Check
> Inside: $Q\frac{r^3}{R^3}$. $E(4\pi r^2) = \frac{Qr^3}{\varepsilon_0R^3}$: **$\frac{kQr}{R^3}$**

> [!question] 2.
> A closed surface has no net charge inside. The *flux* through it is
> a) it depends on its shape
> b) 0, so the field is 0 everywhere on it
> c) 0, although the field needn't be
> d) positive

> [!answer]- Check
> **c) 0, although the field needn't be.** What goes in comes out again. Zero flux doesn't mean zero field.

> [!question] 3.
> A charge $q$ sits at the center of a cube. Find the flux through one face.

> [!answer]- Check
> All six share it equally: **$\frac{q}{6\varepsilon_0}$**
=== Unit 1 Fields and Gauss's Law/Examples, Step by Step
Choose the tool first. **Ball, long cylinder, big sheet: Gauss. Anything else: slices**, and look for what cancels before you integrate.

## 1. A ring

![[jl-ring.jpg|Each piece is equally far from P]]

> A ring $(Q, R)$. Find $E$ at a point P on its axis, and where it's strongest.

- Pieces opposite each other cancel sideways, so keep only $\cos\theta = \frac{x}{\sqrt{x^2 + R^2}}$
- Every piece has the same $r$, so nothing is left to integrate but $dQ$: **$E = \frac{kQx}{(x^2 + R^2)^{3/2}}$**
- $\frac{dE}{dx} = 0$ gives $x = \frac{R}{\sqrt{2}}$
- **Check:** in the middle, 0. Far away, $\frac{kQ}{x^2}$, like a point.

## 2. Half a ring

> A half ring $(Q, R)$. Find $E$ at its center.

- $dQ = \lambda R\,d\theta$, with $\lambda = \frac{Q}{\pi R}$. Only the part along the symmetry line survives:
- $E = \int_0^\pi \frac{k\lambda}{R}\sin\theta\,d\theta = \frac{2k\lambda}{R} =$ **$\frac{2kQ}{\pi R^2}$**

![[jl-wire-slices.jpg|For a straight wire, r and θ both change from slice to slice, so choose one of them as your variable]]

## 3. Why Gauss works

![[jl-gauss-point.jpg|E and dA point the same way at every spot]]

> [!why] Why choose a sphere around a point charge?
> Because then $E$ is the same all over it, and always at a right angle to it. So $\oint \vec{E}\cdot d\vec{A}$ is only $E$ times the area. The law is true for a potato as well. But for a potato you couldn't take $E$ out of the integral.

## 4. A big sheet

![[jl-gauss-sheet.jpg|The field goes out through both caps, and none through the side]]

> A sheet has $\sigma = 1.77 \times 10^{-8}$ C/m². Find $E$ near it, and between two such sheets with opposite charges.

- $E(2A) = \frac{\sigma A}{\varepsilon_0} \to E = \frac{\sigma}{2\varepsilon_0} = \frac{1.77 \times 10^{-8}}{2(8.85 \times 10^{-12})} =$ **1000 N/C**
- Between the two both fields point the same way: **2000 N/C**. Outside they cancel.

## 5. A ball inside a metal shell

![[jl-gauss-shell.jpg|The red circle is a Gaussian surface inside the metal]]

> An insulating ball (radius $R$, charge $+Q$ spread evenly) sits inside a metal shell (from $2R$ to $3R$) that carries $+2Q$. Find $E$ everywhere, and the charge on each face of the shell.

- $r < R$: only part of the charge counts, $Q\frac{r^3}{R^3}$, so $E = \frac{kQr}{R^3}$
- $R < r < 2R$: $E = \frac{kQ}{r^2}$
- **In the metal, $E = 0$.** So the red circle must enclose nothing: the inner face carries **$-Q$**.
- The shell has $+2Q$ in all, so its outer face has **$+3Q$**
- $r > 3R$: $E = \frac{3kQ}{r^2}$

> [!question] Your turn
> The shell is now connected to the ground. What changes outside, and what changes inside?

> [!answer]- Check
> Outside, $E$ becomes **0**: charge flows until the outer face is empty. Inside, **nothing changes**: the $-Q$ on the inner face stays, held by the ball.
=== Unit 1 Fields and Gauss's Law/Practice
> [!question] 1.
> An electron and a proton are a distance $r$ apart. Compare the electric and gravitational pull, if $r$ doubles.

> [!answer]- Check
> Both become **4 times smaller**, so their ratio doesn't change. (The electric one is about $10^{39}$ times bigger.)

> [!question] 2.
> An electron enters a uniform field $E$, moving at right angles to it. What path does it follow?

> [!answer]- Check
> **A parabola**, like a projectile. It bends *against* $E$, with $a =$ eE/m.

> [!question] 3.
> Two big sheets have $+\sigma$ and $-\sigma$. Find $E$ between them, and outside.

> [!answer]- Check
> Between: they add, **$\frac{\sigma}{\varepsilon_{0}}$**. Outside: they cancel, **$0$**.

> [!question] 4.
> A cube has a charge $q$ at its center. What's the flux through one face?

> [!answer]- Check
> Six equal faces: **$\frac{q}{6\varepsilon_{0}}$**

> [!question] 5.
> A half circle of radius $R$ has charge $Q$ spread evenly. Find $E$ at its center.

> [!hint]- Angles
> $dq = \frac{Q}{\pi}\,d\theta$. Keep the part with $\sin\theta$.

> [!answer]- Check
> $E = \int_{0}^{\pi} k\left(\frac{Q}{\pi}\right) \frac{\sin\theta}{R^{2}}\,d\theta=$ **$\frac{2kQ}{\pi R^{2}}$**

> [!question] 6.
> A thin hollow ball (R) has charge $Q$ on it. Find $E$ inside and outside.

> [!answer]- Check
> Inside: no charge enclosed, **$0$**. Outside: **$\frac{kQ}{r^{2}}$**.

> [!question] 7. Explain
> Can two electric field lines cross?

> [!answer]- Check
> **No.** At the crossing, the field would point two ways at once.
=== Unit 1 Fields and Gauss's Law/Quiz, 13 Points
**25 minutes. Notes closed.** Only count points for what's on your paper.

> [!question] 1. (6 points)
> A very long solid cylinder of radius $R$ has a constant charge density $\rho$.
> (a) Find $E$ for $r < R$. (b) Find $E$ for $r > R$. (c) Sketch $E$ against $r$.

> [!answer]- Solutions
> (a) 1 point: $E$($2\pi$rL). 1 point: $Q_{\text{enc}} = \rho\pi r^{2}L$. 1 point: **$E = \frac{\rho r}{2\varepsilon_{0}}$**
> (b) 1 point: $Q_{\text{enc}} = \rho\pi R^{2}L$. 1 point: **$E = \frac{\rho R^{2}}{2\varepsilon_{0}r}$**
> (c) 1 point: a straight line up to $R$, then falling like $\frac{1}{r}$, with no jump

> [!question] 2. (4 points)
> A rod of length $L$, charge $Q$, lies along the $y$-axis with its middle at the origin. Set up the integral for $E$ at a point $(x,\, 0)$. Say which part cancels, and why.

> [!answer]- Solutions
> 1 point: $dq = \frac{Q}{L}\,dy$. 1 point: $r = \sqrt{x^{2} + y^{2}}$. 1 point: the $y$ parts cancel by symmetry.
> 1 point: **$E = \int_{-L/2}^{L/2} \frac{k\left(\dfrac{Q}{L}\right)x}{(x^{2} + y^{2})^{3/2}}\,dy$**

> [!question] 3. (3 points)
> A charge $Q$ sits at the center of an uncharged metal shell. What are the charges on its inner and outer surfaces? Why?

> [!answer]- Solutions
> 1 point: $E = 0$ inside the metal, so the charge enclosed there is 0. 1 point: **inner $-Q$**. 1 point: **outer $+Q$**

**12 or 13:** go on. **9 to 11:** redo what you missed tomorrow. **Under 9:** practice only the first step: draw the surface, and say why $E$ is the same all over it.
=== Unit 1 Fields and Gauss's Law/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A ring of charge. The field at its center is
   a) along the axis
   b) greatest
   c) $\frac{kQ}{R^2}$
   d) zero

> [!answer]- Check
> **d) zero.** Every piece has one opposite it that cancels it.

2. A box contains $+3q$ and $-1q$. The electric flux out of it is
   a) $\frac{2q}{\varepsilon_0}$
   b) $\frac{4q}{\varepsilon_0}$
   c) It depends on the box's shape
   d) $\frac{3q}{\varepsilon_0}$

> [!answer]- Check
> **a) $\frac{2q}{\varepsilon_0}$.** Only the net charge inside counts.

3. A charge sits just *outside* a closed surface. The net flux through the surface is
   a) negative
   b) $\frac{q}{\varepsilon_0}$
   c) zero
   d) $\frac{q}{2\varepsilon_0}$

> [!answer]- Check
> **c) zero.** What goes in comes out on the other side.

4. An insulating ball has charge spread evenly. Inside, $E$ grows like
   a) $r^2$
   b) $r$
   c) $\frac{1}{r^2}$
   d) it's zero

> [!answer]- Check
> **b) $r$.** $\frac{r^3}{r^2}$.

5. Around a very long charged wire, $E$ falls off like
   a) $\frac{1}{r^2}$
   b) it's constant
   c) $\frac{1}{r}$
   d) $\frac{1}{r^3}$

> [!answer]- Check
> **c) $\frac{1}{r}$.** $E(2\pi rL) = \frac{\lambda L}{\varepsilon_0}$.

6. You move from 1 cm to 2 cm away from a *huge* charged sheet. $E$
   a) doubles
   b) stays the same
   c) becomes a quarter
   d) becomes half

> [!answer]- Check
> **b) stays the same.** $\frac{\sigma}{2\varepsilon_0}$ has no distance in it.

7. A metal shell carries $+Q$, and a charge $-Q$ sits at its center. Outside the shell, $E$ is
   a) $\frac{kQ}{2r^2}$
   b) $\frac{2kQ}{r^2}$
   c) zero
   d) $\frac{kQ}{r^2}$

> [!answer]- Check
> **c) zero.** The total inside is zero.

8. And the charge on the shell's *inner* face is
   a) 0
   b) $\frac{Q}{2}$
   c) $-Q$
   d) $+Q$

> [!answer]- Check
> **d) $+Q$.** It must cancel the $-Q$ for the metal's own Gaussian surface.

9. For which shape can you find $E$ with Gauss's law *alone*?
   a) A short rod
   b) A ring
   c) A very long cylinder
   d) A cube

> [!answer]- Check
> **c) A very long cylinder.** $E$ must be the same all over your surface.

10. On the axis of a ring, far away $(x \gg R)$, the field is nearly
   a) 0
   b) $\frac{kQx}{R^3}$
   c) $\frac{kQ}{x^2}$
   d) $\frac{kQ}{x}$

> [!answer]- Check
> **c) $\frac{kQ}{x^2}$.** From far away it looks like a point.

## Free response, 8 points

A solid insulating ball of radius $R$ has $\rho(r) = \rho_0\frac{r}{R}$. (a) Find its total charge. (b) Derive $E$ for $r < R$. (c) Derive $E$ for $r > R$, and check that both agree at $r = R$. (d) Sketch $E$ against $r$.

## Solution

> [!answer]- Free response, scored
> **(a)** $Q = \int_0^R \rho_0\frac{r}{R}4\pi r^2dr$ **[1]** $= \pi\rho_0R^3$ **[1]**
> **(b)** $q_{enc} = \frac{\pi\rho_0r^4}{R}$ **[1]**, $E(4\pi r^2) = \frac{q_{enc}}{\varepsilon_0}$ **[1]**, $E = \frac{\rho_0r^2}{4\varepsilon_0R}$ **[1]**
> **(c)** $E = \frac{\rho_0R^3}{4\varepsilon_0r^2}$ **[1]**. At $r = R$ both give $\frac{\rho_0R}{4\varepsilon_0}$ **[1]**
> **(d)** A curve that rises like $r^2$ to $R$, then falls like $\frac{1}{r^2}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 2 Electric Potential/Notes 1, Energy and Voltage
> [!question] Warm up
> You push two positive charges together. Where does your work go?

> [!answer]- Check
> Into **potential energy**. Let go, and it turns into kinetic energy. It's like lifting a stone.

## Voltage is electrical height

A ball on a hill has energy because gravity could pull it down. A charge near another has energy because the field could push it away. Potential $V$ is like *height*: it belongs to the **place**, not to what you put there. Put a charge $q$ there, and its energy is $qV$, just as a mass $m$ at height $h$ has $mgh$.

Positive charges "roll downhill", toward lower $V$. Negative ones are odd: they roll *up*.

> [!why] Why is a 10,000 V shock from a carpet harmless, but 120 V from the wall can kill?
> Voltage is energy for **each coulomb**. The carpet gives you a few billionths of a coulomb, so the total is tiny. The wall keeps delivering, coulomb after coulomb. A high cliff isn't dangerous if only a grain of sand falls off it.

> [!question] Fill in the gaps
> Potential is the potential energy of each ______ : $V =$ ______ . It's measured in ______ . It has ______ direction.

> [!answer]- Check
> **coulomb**; **$\frac{U}{q}$**; **volts $\left(\frac{J}{C}\right)$**; **no**. It's just a number, so potentials simply add.

> [!key] Two pairs to keep apart
> Point charge: **$V = \frac{kq}{r}$** and $E = \frac{kq}{r^{2}}$
> Two charges: **$U = \frac{kq_{1}q_{2}}{r}$** and $F = \frac{kq_{1}q_{2}}{r^{2}}$
> Keep the *signs* of the charges in $V$ and $U$.

**Example 1 (worked).** $+2.0$ μC and $-2.0$ μC sit at two corners of a triangle with 3.0 m sides. Find $V$ at the third corner.

$V = 9 \times\frac{10^{9}(2 \times10^{-6})}{3} - 9 \times\frac{10^{9}(2 \times10^{-6})}{3} =$ **$0$**

*$V$ is zero there, but $E$ isn't.*

> [!question] Example 2
> Four charges $+q$ sit at the corners of a square with side $s$. Find $V$ at the center, and $E$ at the center.

> [!answer]- Check
> Each is $\frac{s}{\sqrt{2}}$ away: **$V = 4\sqrt{2} \cdot\frac{kq}{s}$**. The fields cancel: **$E = 0$**.

> [!question] Example 3
> A proton is let go from rest and moves through a drop of 500 V. How fast is it going? ($m = 1.67 \times10^{-27}$ kg, $e = 1.6 \times10^{-19} C$)

> [!answer]- Check
> $q\Delta V = \frac{1}{2}mv^{2} \to v = \sqrt{\frac{2(1.6 \times10^{-19})(500)}{1.67 \times10^{-27}}} \approx$ **$3.1 \times10^{5} \frac{m}{s}$**

> [!question] Example 4
> How much work does it take to bring three charges $+q$ to the corners of a triangle with side $s$?

> [!answer]- Check
> One term for each *pair*: **$\frac{3kq^{2}}{s}$**

## More practice

> [!question] 1.
> Three charges $+q$ are at the corners of a triangle with sides $a$. Find the energy to bring them together.

> [!answer]- Check
> Three pairs: **$\frac{3kq^2}{a}$**

> [!question] 2.
> Two charges, $+q$ and $-q$. Halfway between them,
> a) both aren't zero
> b) $V = 0$ and $E \neq 0$
> c) $V \neq 0$ and $E = 0$
> d) $V = 0$ and $E = 0$

> [!answer]- Check
> **b) $V = 0$ and $E \neq 0$.** Potentials are numbers and cancel. Fields are arrows, and here both point toward the negative one.

> [!question] 3.
> A proton comes from far away at $v$ toward a fixed charge $+Q$. How close does it get?

> [!answer]- Check
> All its energy turns into potential energy: $\frac{1}{2}mv^2 = \frac{keQ}{r}$, so **$r = \frac{2keQ}{mv^2}$**
=== Unit 2 Electric Potential/Notes 2, From E to V and Back
> [!question] Warm up
> On a map, the lines of equal height are close together. What does that tell you?

> [!answer]- Check
> It's **steep** there. In the same way, equal-potential lines close together mean a **strong field**.

$E$ is how *steep* the potential is, and it points downhill. Walk along $E$, and $V$ drops. Walk at a right angle to it, and $V$ doesn't change, as when you walk along the side of a hill at one height. That's why the lines of equal $V$ always cross the field at right angles, and why they crowd together where the field is strong.

> [!key] The bridge
> **$\Delta V = -\int E\,dr$** and **$E = -\frac{dV}{dx}$**
> $E$ points *downhill*, from high $V$ to low $V$, and meets the equipotentials at a right angle.

![[equipotentials.svg|Field lines cross the lines of equal potential at right angles]]

> [!question] Fill in the gaps
> Between flat plates $E$ is the same everywhere, so $V =$ ______ .
> Moving along an equipotential takes ______ work.

> [!answer]- Check
> **Ed**; **no**

**Example 1 (worked).** $V(x) = 3x^{2} - 12x$ (in volts). Find $E$, and where it's zero.

$E = -\frac{dV}{dx} =$ **$12 - 6x$**, zero at **$x = 2$ m**

> [!question] Example 2. A ring
> Find $V$ on the axis of a ring $(Q,\, R)$, at a distance $x$. Then get $E$ from it.

> [!answer]- Check
> Every $dq$ is the same distance away: **$V = \frac{kQ}{\sqrt{x^{2} + R^{2}}}$**
> $E = -\frac{dV}{dx} =$ **$\frac{kQx}{(x^{2} + R^{2})^{3/2}}$** ✓ the same as Unit 1, with no angles needed

**Example 3.** The solid ball again ($Q$ spread evenly, radius $R$).

> [!question] Work inward from infinity
> Find $V$ at the surface, then at the center.

> [!hint]- In two pieces
> Outside $E = \frac{kQ}{r^{2}}$. Inside $E = \frac{kQr}{R^{3}}$. Going in, $V$ keeps rising.

> [!answer]- Check
> Surface: **$\frac{kQ}{R}$**
> Center: $\frac{kQ}{R} + \int_{0}^{R} \left(\frac{kQr}{R^{3}}\right)\,dr = \frac{kQ}{R} + \frac{kQ}{2R} =$ **$\frac{3kQ}{2R}$**

> [!question] Example 4
> Find the potential difference between $r = a$ and $r = b$ outside a long wire $(\lambda)$.

> [!answer]- Check
> $\int_{a}^{b} \frac{\lambda}{2\pi\varepsilon_{0}r}\,dr =$ **$\left[\frac{\lambda}{2\pi\varepsilon_{0}}\right] \ln\left(\frac{b}{a}\right)$**

> [!mistake] What's wrong?
> "$E = 0$ at that point, so $V = 0$ there."

> [!answer]- Check
> $E$ is the *slope* of $V$. A flat place can be at any height. In the middle of the square, $E = 0$ but $V$ isn't.

## More practice

> [!question] 1.
> $V(x) = 5x^2 - 20x$ V. Where's the field zero? What's it at $x = 1$ m?

> [!answer]- Check
> $E = -\frac{dV}{dx} = 20 - 10x$: zero at **2 m**, and **+10 V/m** at 1 m.

> [!question] 2.
> $E = \frac{C}{r}$ outside a long charged wire. The potential difference from $a$ to $b$ is
> a) $\frac{C}{b} - \frac{C}{a}$
> b) $\frac{C}{b^2} - \frac{C}{a^2}$
> c) $-C\ln\frac{b}{a}$
> d) $-C(b - a)$

> [!answer]- Check
> **c) $-C\ln\frac{b}{a}$.** $-\int_a^b \frac{C}{r}dr$. It keeps growing forever, so you can't put zero at infinity.

> [!question] 3.
> On a map of equipotentials, how do you see where the field is strongest, and which way it points?

> [!answer]- Check
> Where the lines are **closest together**. It points **across** them at right angles, from high to low.
=== Unit 2 Electric Potential/Examples, Step by Step
$V$ has no direction, so it's often the easier way in: **add up $V$, then take its slope to get $E$.**

![[jl-equipotential.jpg|The field points from high V to low, straight across the lines]]

## 1. From $V$ to $E$

> $V(x, y) = 4x^2 - 3y$ (in volts). Find $\vec{E}$ at $(1, 2)$.

- $E_x = -\frac{\partial V}{\partial x} = -8x = -8$, and $E_y = -\frac{\partial V}{\partial y} = +3$
- **$\vec{E} = -8\hat{i} + 3\hat{j}$ V/m**

> [!why] Why the minus sign?
> A positive charge rolls *downhill*, toward lower $V$. The derivative points uphill. The minus turns it around.

## 2. A charged disk

> Find $V$ on the axis of a disk $(\sigma, R)$, at a distance $x$.

- Slice it into rings: $dQ = \sigma2\pi r\,dr$, each at the same distance $\sqrt{x^2 + r^2}$
- $V = \int_0^R \frac{k\sigma2\pi r\,dr}{\sqrt{x^2 + r^2}} =$ **$2\pi k\sigma\left(\sqrt{x^2 + R^2} - x\right)$**
- Differentiate, and let $R$ become huge: $E = 2\pi k\sigma = \frac{\sigma}{2\varepsilon_0}$, the big sheet again

## 3. Inside a charged ball

> An insulating ball $(Q, R)$, charged evenly. Find $V$ at its center, with $V = 0$ far away.

- Come in from far away. To the surface: $\frac{kQ}{R}$. Then on inward, with $E = \frac{kQr}{R^3}$: $\int_0^R \frac{kQr}{R^3}\,dr = \frac{kQ}{2R}$
- Together: **$\frac{3kQ}{2R}$**, half again as much as at the surface

> [!mistake] "Inside, use the inside formula"
> $V$ is added up along the *whole* way in. You must go through the outside first. Starting your integral at the surface forgets $\frac{kQ}{R}$.

## 4. How close can it get?

> An alpha particle ($+2e$) with 5.0 MeV flies straight at a gold nucleus ($+79e$). How close does it come? ($ke^2 = 1.44$ eV·nm)

- At the closest point it's stopped, so all its energy is electric: $K = \frac{k(2e)(79e)}{r}$
- $r = \frac{1.44(2)(79)}{5.0 \times 10^6} = 4.6 \times 10^{-5}$ nm = **$4.6 \times 10^{-14}$ m**
- That's how Rutherford learned that the nucleus must be tiny

> [!question] Your turn
> A hollow metal ball has 500 V on its surface. What are $V$ and $E$ at its center?

> [!answer]- Check
> $E = 0$, so walking inward costs nothing: $V$ is **still 500 V**. Zero field doesn't mean zero voltage. It means *flat*.
=== Unit 2 Electric Potential/Practice
> [!question] 1.
> An electron is let go from rest in a field. Does it move toward higher or lower potential?

> [!answer]- Check
> **Higher.** It's negative, so its potential *energy* goes down as $V$ goes up.

> [!question] 2.
> Plates 2.0 mm apart are at 100 V and 0 V. Find $E$ between them.

> [!answer]- Check
> $\frac{100}{0.002} =$ **50,000 V/m**

> [!question] 3.
> $V = 5xy$ (in volts). Find $E_{x}$ and $E_{y}$ at $(2,\, 1)$.

> [!answer]- Check
> $E_{x} = -5y =$ **$-5$ V/m**, $E_{y} = -5x =$ **$-10$ V/m**

> [!question] 4.
> Two protons start very far apart, each moving at $v$ toward the other. How close do they get?

> [!answer]- Check
> $2\left(\frac{1}{2}mv^{2}\right) = \frac{ke^{2}}{r} \to$ **$r = \frac{ke^{2}}{mv^{2}}$**

> [!question] 5.
> A rod of length $L$ (charge $Q$) lies on the $x$-axis from 0 to $L$. Find $V$ at a distance $d$ past its end.

> [!answer]- Check
> $\int_{d}^{d + L} \frac{k\left(\dfrac{Q}{L}\right)}{r}\,dr =$ **$\frac{kQ}{L} \ln\left[\frac{d + L}{d}\right]$**

> [!question] 6.
> Which has more potential energy: $+q$ near $+Q$, or $-q$ near $+Q$?

> [!answer]- Check
> **$+q$ near $+Q$** (positive). The other pair's energy is negative: you'd have to *add* energy to pull them apart.

> [!question] 7. Explain
> A bird sits on one high-voltage wire and isn't hurt. Why?

> [!answer]- Check
> Both feet are at almost the **same potential**. Current needs a *difference*.
=== Unit 2 Electric Potential/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (6 points)
> A hollow ball of radius $R$ carries charge $Q$ on its surface.
> (a) Find $V$ for $r > R$. (b) Find $V$ inside. (c) Sketch $V$ and $E$ against $r$.

> [!answer]- Solutions
> (a) 1 point: integrating $E$ from infinity. 1 point: **$\frac{kQ}{r}$**
> (b) 1 point: $E = 0$ inside, so $V$ doesn't change. 1 point: **$\frac{kQ}{R}$ everywhere inside**
> (c) 1 point: $V$ flat, then falling like $\frac{1}{r}$, with no jump. 1 point: $E$ zero, then a jump to $\frac{kQ}{R^{2}}$, then falling like $\frac{1}{r^{2}}$

> [!question] 2. (3 points)
> $V(x) = 6 - 2x^{3}$ (in volts). A charge of $-3.0$ μC is at $x = 1$ m. Find the force on it.

> [!answer]- Solutions
> 1 point: $E = -\frac{dV}{dx} = 6x^{2}$. 1 point: $E = 6$ V/m. 1 point: **$1.8 \times10^{-5} N$, in the $-x$ direction**

> [!question] 3. (3 points)
> A particle $(m,\, +q)$ moves straight at a fixed charge $+Q$ from far away at $v_{0}$. How close does it get?

> [!answer]- Solutions
> 1 point: energy is kept. 1 point: $\frac{1}{2}mv_{0}^{2} = \frac{kQq}{r}$. 1 point: **$r = \frac{2kQq}{mv_{0}^{2}}$**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** make a table of $E$ and $V$ for a point, a ball, a ring, a wire and a sheet, from memory.
=== Unit 2 Electric Potential/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $V(x) = 3x^2 - 6x$. The field at $x = 2$ m is
   a) $-12$ V/m
   b) $-6$ V/m
   c) 0
   d) $+6$ V/m

> [!answer]- Check
> **b) $-6$ V/m.** $E = -(6x - 6)$.

2. The potential at the center of a ring $(Q, R)$ is
   a) $\frac{kQ}{R^2}$
   b) 0
   c) $\frac{kQ}{R}$
   d) $\frac{kQ}{2R}$

> [!answer]- Check
> **c) $\frac{kQ}{R}$.** Every piece is $R$ away, and voltages have no direction to cancel.

3. Where the potential is constant over a region, the field there is
   a) impossible to know
   b) constant, but not zero
   c) zero
   d) greatest

> [!answer]- Check
> **c) zero.** $E$ is the slope of $V$.

4. A proton and an alpha particle ($+2e$) are sped up from rest through the same voltage. The alpha's kinetic energy is
   a) 4 times
   b) half
   c) 2 times the proton's
   d) the same

> [!answer]- Check
> **c) 2 times the proton's.** $q\Delta V$. The mass doesn't matter for the energy.

5. How much work does it take to bring three charges $q$ from far away to the corners of a triangle with side $a$?
   a) $\frac{kq^2}{a}$
   b) $\frac{3kq^2}{a}$
   c) $\frac{3kq^2}{a^2}$
   d) $\frac{6kq^2}{a}$

> [!answer]- Check
> **b) $\frac{3kq^2}{a}$.** Three pairs.

6. Equipotential surfaces are always
   a) parallel to the field lines
   b) equally spaced
   c) at right angles to the field lines
   d) spheres

> [!answer]- Check
> **c) at right angles to the field lines.** No work is done along them.

7. Between $r = a$ and $r = b$ outside a long wire, $|\Delta V|$ is
   a) $\frac{\lambda}{2\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right)$
   b) $k\lambda ab$
   c) $\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{b}{a}$
   d) $\frac{\lambda}{2\pi\varepsilon_0}(b - a)$

> [!answer]- Check
> **c) $\frac{\lambda}{2\pi\varepsilon_0}\ln\frac{b}{a}$.** $\int\frac{dr}{r}$.

8. A metal shell of radius $R$ has charge $Q$. At $r = \frac{R}{2}$, $V$ is
   a) 0
   b) $\frac{kQ}{R}$
   c) $\frac{kQ}{2R}$
   d) $\frac{2kQ}{R}$

> [!answer]- Check
> **b) $\frac{kQ}{R}$.** $E = 0$ inside, so $V$ stays at its surface value.

9. The electric field points
   a) toward positive charges
   b) toward lower potential
   c) along equipotential lines
   d) toward higher potential

> [!answer]- Check
> **b) toward lower potential.** A positive charge rolls downhill.

10. Two metal balls, one twice as wide, are joined by a long wire. They end up with
   a) the same field at their surfaces
   b) the same charge
   c) the same charge on each square meter
   d) the same potential

> [!answer]- Check
> **d) the same potential.** Charge flows until $V$ is equal. The small one then has the *stronger* field.

## Free response, 7 points

A thin rod of length $L$ with charge $Q$ lies on the $x$-axis from $x = 0$ to $x = L$. Point P is at $x = L + d$. (a) Derive $V$ at P. (b) Use it to derive $E$ at P. (c) Show what $E$ becomes when $d$ is much bigger than $L$. (d) A charge $q$ is moved from far away to P. How much work does that take?

## Solution

> [!answer]- Free response, scored
> **(a)** $V = \int_0^L\frac{k\lambda\,dx}{L + d - x}$ **[1]** $= \frac{kQ}{L}\ln\frac{L + d}{d}$ **[1]**
> **(b)** $E = -\frac{dV}{dd}$ **[1]** $= \frac{kQ}{L}\left(\frac{1}{d} - \frac{1}{L + d}\right)$ **[1]** $= \frac{kQ}{d(L + d)}$ **[1]**
> **(c)** $\approx \frac{kQ}{d^2}$, a point charge **[1]**
> **(d)** $qV = \frac{kQq}{L}\ln\frac{L + d}{d}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 3 Conductors and Capacitors/Notes 1, Conductors
> [!question] Warm up
> Why is a car a safe place in a lightning storm?

> [!answer]- Check
> The charge stays on the **outside** of the metal, and the field inside is zero.

## Why the field inside metal is zero

Metals have electrons that are free to wander. Suppose there *were* a field inside. It would push those electrons, and they'd move. They'd pile up on one side and leave the other side positive. That builds a field of its own, pointing the **other way**. They keep moving until the two cancel completely, which takes less than a billionth of a second. Then there's no reason left to move.

Extra charges all repel each other, so they get as far apart as they can: onto the **outside surface**.

> [!why] Why does lightning choose sharp points?
> The whole piece of metal is at one potential. A sharp tip acts like a tiny ball, and a tiny ball needs far less charge to reach the same $V = \frac{kq}{r}$. But its field is $\frac{kq}{r^{2}} =$ **$\frac{V}{r}$**, and with a tiny $r$ that's huge. It can tear electrons off the air.

> [!question] Fill in the gaps, for a conductor with charges at rest
> 1. Inside the metal, $E =$ ______ .
> 2. Any extra charge sits on the ______ .
> 3. The whole conductor is at ______ potential.
> 4. Just outside, $E$ points ______ out, with size ______ .

> [!answer]- Check
> **$0$**; **surface**; **one**; **straight**; **$\frac{\sigma}{\varepsilon_{0}}$**

> [!question] Why must $E$ be zero inside?
> Say what would happen if it weren't.

> [!answer]- Check
> The free electrons would feel a force and **move**, until they'd cancelled it. "At rest" means they've finished.

**Example 1 (worked).** A metal ball with charge $+Q$ sits inside a thick metal shell (inner radius a, outer radius $b$) with charge $-3Q$.

- In the shell's metal $E = 0$, so a surface there encloses 0
- Inner surface: **$-Q$**. Outer surface: $-3Q + Q =$ **$-2Q$**
- Outside: $E = \frac{k(2Q)}{r^{2}}$, pointing **inward**

> [!question] Example 2
> Two metal balls (radii $R$ and $2R$) are joined by a long thin wire. Total charge $3Q$. How does it split? Which has the stronger field at its surface?

> [!hint]- What's equal?
> Joined conductors have the same *potential*.

> [!answer]- Check
> $\frac{kQ_{1}}{R} = \frac{kQ_{2}}{2R} \to Q_{2} = 2Q_{1}$: **$Q$ and $2Q$**
> $E = \frac{V}{R}$, so the **smaller** one's is twice as strong. That's why sparks jump from sharp points.

## More practice

> [!question] 1.
> A conducting shell has a net charge of +5 µC, with a −2 µC charge in the hollow. Find the charge on each surface.

> [!answer]- Check
> Inner: **+2 µC**, to make the field zero in the metal. Outer: $5 - 2 =$ **+3 µC**

> [!question] 2.
> Two metal balls, one with twice the radius, are joined by a long wire and charged. The **small** one has
> a) less charge but a stronger field at its surface
> b) more charge
> c) the same field
> d) a higher potential

> [!answer]- Check
> **a) less charge but a stronger field at its surface.** Same $V = \frac{kQ}{R}$, so $Q \propto R$. But $E = \frac{V}{R}$. That's why sharp points spark.

> [!question] 3.
> Why is your car a safe place in lightning?

> [!answer]- Check
> The charge stays on the **outside** of the metal, and the field inside is zero. (The rubber tires have nothing to do with it.)
=== Unit 3 Conductors and Capacitors/Notes 2, Capacitors
> [!question] Warm up
> A camera flash needs a lot of energy in a thousandth of a second. A battery can't do that. What can?

> [!answer]- Check
> A **capacitor**: it fills slowly and empties at once.

## What a capacitor is

Two metal plates, close but not touching. A battery pulls electrons off one and pushes them onto the other. They'd love to jump back, but there's a gap. So the charge waits: energy stored in the field between the plates.

- **Bigger plates:** more room for the charges to spread out, so they repel each other less. More charge fits for the same voltage.
- **Closer plates:** each + is nearer to a −, and that pull helps to hold it in place. More fits.
- **Something in between (a dielectric):** its molecules turn to face the plates and cancel part of the field. More fits.

> [!key] Capacitance
> **$C = \frac{Q}{V}$**. It depends on the *shape*, not on the charge or the voltage.
> Flat plates: **$C = \frac{\kappa\varepsilon_{0}A}{d}$**

**Example 1 (worked).** Derive $C$ for flat plates (area A, distance $d$).

1. Put $\pm Q$ on the plates: $\sigma= \frac{Q}{A}$
2. $E = \frac{\sigma}{\varepsilon_{0}} = \frac{Q}{\varepsilon_{0}A}$
3. $V =$ Ed $=$ Qd/$(\varepsilon_{0}A)$
4. $C = \frac{Q}{V} =$ **$\frac{\varepsilon_{0}A}{d}$**

*Every "derive $C$" question has these four steps: charge, field, voltage, divide.*

> [!question] Example 2
> Two long cylinders, one inside the other (radii $a$ and $b$, length $L$). Find $C$.

> [!answer]- Check
> $E = Q$/($2\pi\varepsilon_{0}$Lr). $V = \left[\frac{Q}{2\pi\varepsilon_{0}L}\right] \ln\left(\frac{b}{a}\right)$. **$C = \frac{2\pi\varepsilon_{0}L}{\ln\left(\dfrac{b}{a}\right)}$**

> [!question] Fill in the gaps
> In parallel, the ______ is the same, and $C =$ ______ .
> In series, the ______ is the same, and $\frac{1}{C} =$ ______ .

> [!answer]- Check
> **voltage**; **$C_{1} + C_{2}$**; **charge**; **$\frac{1}{C_{1}} + \frac{1}{C_{2}}$**

> [!question] Example 3
> 3.0 μF and 6.0 μF are in series on a 12 V battery. Find the charge and voltage of each.

> [!answer]- Check
> $C = 2.0$ μF, so $Q =$ **24 μC** on each. $V = \frac{24}{3} =$ **8.0 V** and $\frac{24}{6} =$ **4.0 V**.

## Energy

**Where the $\frac{1}{2}$ comes from.** The first bit of charge is easy to move, because the plates are still empty. The last bit has to be pushed against the full voltage $V$. On average each bit was pushed against **half** of $V$, so the total is $Q \times\frac{1}{2}V$.

> [!key] Stored energy
> **$U = \frac{1}{2}QV = \frac{1}{2}CV^{2} = \frac{Q^{2}}{2C}$**. In each cubic meter of field: $u = \frac{1}{2}\varepsilon_{0}E^{2}$

> [!question] Example 4. Battery on or off?
> The plates are pulled twice as far apart. What happens to $C$, $Q$, $V$ and $U$ if (a) the battery stays connected (b) it was taken off first?

> [!answer]- Check
> $C$ halves in both.
> (a) $V$ stays. **$Q$ halves, $U$ halves.** $\left(U = \frac{1}{2}CV^{2}\right)$
> (b) $Q$ stays. **$V$ doubles, $U$ doubles.** $\left(U = \frac{Q^{2}}{2C}\right)$ You did work pulling them apart.

> [!question] Example 5
> A slab with $\kappa= 3$ fills a charged capacitor that isn't connected to anything. What happens to $E$, $V$ and $U$?

> [!answer]- Check
> $Q$ stays and $C$ triples: **$E$, $V$ and $U$ are all 3 times smaller**. The slab gets pulled in.

## More practice

> [!question] 1.
> Find the capacitance per meter of a cable with radii $a$ and $b$.

> [!answer]- Check
> $V = \frac{\lambda}{2\pi\varepsilon_0}\ln\frac{b}{a}$, so **$\frac{C}{L} = \frac{2\pi\varepsilon_0}{\ln(b/a)}$**

> [!question] 2.
> A capacitor is charged and **disconnected**. You pull its plates apart to twice the distance. Its energy
> a) halves
> b) stays the same
> c) is 4 times as much
> d) doubles

> [!answer]- Check
> **d) doubles.** $U = \frac{Q^2}{2C}$: $Q$ is stuck and $C$ halves. The extra is your work, pulling them apart.

> [!question] 3.
> And if it had stayed **connected** to the battery?

> [!answer]- Check
> Now $V$ is fixed, and $U = \frac{1}{2}CV^2$ **halves**. Charge goes back to the battery.
=== Unit 3 Conductors and Capacitors/Examples, Step by Step
Finding $C$ is always four steps: **put $\pm Q$ on it → Gauss for $E$ → integrate for $V$ → $C = \frac{Q}{V}$.** $Q$ must cancel at the end. If it doesn't, look for a slip.

## 1. A cable

![[jl-cylinder-cap.jpg|Two cylinders seen from the end, with a Gaussian surface between them]]

> A cable 1.0 m long has an inner radius $R_1$ and an outer radius $R_2 = 4R_1$. Find its capacitance.

- Gauss: $E = \frac{\lambda}{2\pi\varepsilon_0r}$. Integrate: $V = \frac{\lambda}{2\pi\varepsilon_0}\ln\frac{R_2}{R_1}$
- $C = \frac{2\pi\varepsilon_0L}{\ln(R_2/R_1)} = \frac{5.56 \times 10^{-11}}{1.39} =$ **40 pF**

## 2. Ball in a ball

> A metal ball of radius $a$ sits in a thin shell of radius $b$. Find $C$. Then let $b$ go to infinity.

- $V = kQ\left(\frac{1}{a} - \frac{1}{b}\right) \to$ **$C = 4\pi\varepsilon_0\frac{ab}{b - a}$**
- $b \to \infty$: $C = 4\pi\varepsilon_0a$. Even one ball alone can store charge.

## 3. A slab between the plates

![[jl-dielectric.jpg|The slab's own charges shift a little, and weaken the field]]

> A slab with $\kappa = 2$ fills a capacitor. What happens to $C$, $Q$, $V$, $E$ and $U$?

| | Battery **removed** first | Battery stays **on** |
|---|---|---|
| $C$ | doubles | doubles |
| $Q$ | **same** | doubles |
| $V$ | half | **same** |
| $E$ | half | same |
| $U$ | half | doubles |

> [!why] Where does half the energy go when the battery is off?
> The plates *pull the slab in*. The field does work on it, and that's where the energy goes. To take it out again you'd have to pull.

## 4. Metal in between

> A metal sheet half as thick as the gap is slid between the plates, without touching. What happens to $C$?

- Inside metal the field is zero, so that half of the gap doesn't count
- It's as if the gap were half as wide: **$C$ doubles**. It doesn't matter where in the gap the sheet is.

> [!question] Your turn
> 4.0 μF is in series with a pair in parallel, 3.0 and 9.0 μF, on 24 V. Find the voltage of each.

> [!answer]- Check
> The pair is 12 μF. $\frac{4.0(12)}{16} = 3.0$ μF, so $Q = 72$ μC. The 4.0 gets **18 V**, the pair **6.0 V**. The *smaller* capacitor takes the bigger voltage.
=== Unit 3 Conductors and Capacitors/Practice
> [!question] 1.
> A metal shell has a charge of $+5Q$, with a charge $-2Q$ at the center of its hollow. Find the charge on each surface.

> [!answer]- Check
> Inner **$+2Q$**, outer **$+3Q$**

> [!question] 2.
> A 10 μF capacitor is charged to 100 V. How much energy does it store?

> [!answer]- Check
> $\frac{1}{2}(10^{-5})(10^{4}) =$ **0.050 J**

> [!question] 3.
> Find the capacitance of a single metal ball of radius $R$. (The other "plate" is infinitely far away.)

> [!answer]- Check
> $V = \frac{kQ}{R} \to C = \frac{R}{k} =$ **$4\pi\varepsilon_{0}R$**

> [!question] 4.
> A 4.0 μF capacitor at 50 V is joined to an empty 1.0 μF one. Find the final voltage.

> [!answer]- Check
> The charge is kept: 200 μC over 5.0 μF $=$ **40 V**

> [!question] 5.
> How much energy was lost in question 4?

> [!answer]- Check
> 5.0 mJ $-4.0$ mJ $=$ **1.0 mJ**, as heat in the wires

> [!question] 6.
> A metal slab of thickness $\frac{d}{2}$ slides between the plates, touching neither. What happens to $C$?

> [!answer]- Check
> $E = 0$ in the metal, so the gap is really $\frac{d}{2}$: $C$ **doubles**.

> [!question] 7. Explain
> Why can't you put as much charge as you like on a capacitor?

> [!answer]- Check
> Past a certain $E$, the material between the plates **breaks down** and conducts: a spark.
=== Unit 3 Conductors and Capacitors/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> Two metal spheres share a center: radius a inside, radius $b$ outside. Derive $C$.

> [!answer]- Solutions
> 1 point: charges $\pm Q$. 1 point: $E = \frac{kQ}{r^{2}}$ from Gauss's law. 1 point: $V = \int_{a}^{b} \frac{kQ}{r^{2}}\,dr$. 1 point: $V = kQ\left(\frac{1}{a} - \frac{1}{b}\right)$. 1 point: **$C = \frac{ab}{k(b - a)}$**

> [!question] 2. (4 points)
> 2.0 μF is in series with a pair in parallel (3.0 μF and 1.0 μF), on 12 V. Find the total capacitance and the charge on the 3.0 μF.

> [!answer]- Solutions
> 1 point: the pair is 4.0 μF. 1 point: total **$\frac{4}{3}$ μF**. 1 point: $Q = 16$ μC, so the pair is at 4.0 V. 1 point: **12 μC**

> [!question] 3. (3 points)
> A capacitor stays connected to its battery while a dielectric $(\kappa= 2)$ is put in. What happens to $V$, $Q$ and $U$?

> [!answer]- Solutions
> 1 point: **$V$ stays**. 1 point: **$Q$ doubles**. 1 point: **$U$ doubles** (the battery supplies it)

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** for each question, first ask: "what can't change here, $Q$ or $V$?"
=== Unit 3 Conductors and Capacitors/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A capacitor's plates are moved twice as far apart while the battery *stays connected*. The charge
   a) doubles
   b) stays the same
   c) becomes a quarter
   d) becomes half

> [!answer]- Check
> **d) becomes half.** $C$ is halved, and $V$ is fixed.

2. The same, but with the battery *removed* first. The voltage
   a) becomes half
   b) stays the same
   c) becomes 4 times as big
   d) doubles

> [!answer]- Check
> **d) doubles.** $Q$ is fixed.

3. And the energy, with the battery removed
   a) doubles
   b) becomes a quarter
   c) becomes half
   d) stays the same

> [!answer]- Check
> **a) doubles.** $\frac{Q^2}{2C}$. You did work, pulling them apart.

4. A slab with $\kappa = 3$ fills a capacitor that isn't connected to anything. The field inside becomes
   a) zero
   b) $\frac{1}{3}$ as strong
   c) the same
   d) 3 times as strong

> [!answer]- Check
> **b) $\frac{1}{3}$ as strong.** The slab's own charges push back.

5. 2.0 μF and 6.0 μF are in series on 16 V. The voltage across the 2.0 μF is
   a) 4.0 V
   b) 8.0 V
   c) 12 V
   d) 16 V

> [!answer]- Check
> **c) 12 V.** The same charge, 24 μC, on both. The smaller one takes more voltage.

6. The capacitance of one lone metal ball depends on
   a) its mass
   b) its charge
   c) its voltage
   d) its radius

> [!answer]- Check
> **d) its radius.** $4\pi\varepsilon_0R$. Only the shape counts.

7. The energy in each cubic meter of an electric field is
   a) $\frac{E^2}{2\varepsilon_0}$
   b) $\frac{1}{2}\varepsilon_0E$
   c) $\varepsilon_0E$
   d) $\frac{1}{2}\varepsilon_0E^2$

> [!answer]- Check
> **d) $\frac{1}{2}\varepsilon_0E^2$.** Field twice as strong, four times the energy.

8. The net charge of a conductor at rest sits
   a) evenly through its volume
   b) near the positive end
   c) at its center
   d) on its surface

> [!answer]- Check
> **d) on its surface.** Any inside would make a field, and move.

9. Just outside a conductor, the field is
   a) zero
   b) $\frac{\sigma}{\varepsilon_0}$, at a right angle to the surface
   c) $\frac{\sigma}{2\varepsilon_0}$, along the surface
   d) $\frac{\sigma}{2\varepsilon_0}$, at a right angle

> [!answer]- Check
> **b) $\frac{\sigma}{\varepsilon_0}$, at a right angle to the surface.** Twice that of a sheet, because all of it goes out on one side.

10. A metal sheet, a third as thick as the gap, is slid between the plates. $C$ becomes
   a) $\frac{2}{3}$ times
   b) 3 times
   c) $\frac{3}{2}$ times as big
   d) the same

> [!answer]- Check
> **c) $\frac{3}{2}$ times as big.** Two thirds of the gap is left.

## Free response, 8 points

A capacitor is made of a metal ball of radius $a$ inside a thin metal shell of radius $b$. The ball has $+Q$ and the shell $-Q$. (a) Derive $E$ between them. (b) Derive the potential difference. (c) Derive the capacitance. (d) Show that for a very small gap, $b - a = d$, it becomes the formula for flat plates. (e) The space is filled with oil $(\kappa = 2)$ while $Q$ stays. What happens to $V$ and to the energy?

## Solution

> [!answer]- Free response, scored
> **(a)** Gauss: $E(4\pi r^2) = \frac{Q}{\varepsilon_0}$ **[1]**, $E = \frac{Q}{4\pi\varepsilon_0r^2}$ **[1]**
> **(b)** $\int_a^bE\,dr$ **[1]** $= \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right)$ **[1]**
> **(c)** $C = \frac{4\pi\varepsilon_0ab}{b - a}$ **[1]**
> **(d)** $ab \approx a^2$, so $C \approx \frac{\varepsilon_0(4\pi a^2)}{d} = \frac{\varepsilon_0A}{d}$ **[1]**
> **(e)** Both become **half** **[1]**, because $C$ doubles while $Q$ stays: $V = \frac{Q}{C}$ and $U = \frac{Q^2}{2C}$ **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 4 Circuits/Notes 1, Current and Resistance
> [!question] Warm up
> Two bulbs are in series. Is the current smaller after the first bulb?

> [!answer]- Check
> **No, it's the same.** Charge isn't used up. *Energy* is.

## What moves in a wire

A wire is already full of electrons, like a pipe already full of water. Turn on the tap, and water comes out at once, not because it rushed from the reservoir, but because everything in the pipe moves together.

The battery makes one end of the wire "higher" (in volts) than the other, so there's a field along the wire, and all the electrons start to drift. They keep bumping into the metal's atoms, and that's **resistance**. Each bump hands over some energy, so the wire warms up.

- A **longer** wire has more to bump into: more resistance
- A **thicker** wire is like more lanes on a highway: less resistance

> [!why] Why do parallel resistors have *less* resistance together?
> You've opened another way through. Even a bad road beside a good one lets a few more cars pass. So the total is always less than the smallest one.

> [!why] Why is the current the same all along one loop?
> If more charge went into a bulb than came out, it would pile up there. The pile would push back at once, until in and out were equal. What gets used is not the charge but its **energy**.

> [!question] Fill in the gaps
> $I =$ ______ . Ohm's law: ______ . A wire's resistance: $R =$ ______ . Power: $P =$ ______ $=$ ______ $=$ ______ .

> [!answer]- Check
> **$\frac{dQ}{dt}$**; **$V = IR$**; **$\frac{\rho L}{A}$**; **IV**; **$I^{2}R$**; **$\frac{V^{2}}{R}$**

> [!key] What the electrons do
> $I = nqAv_{\text{d}}$. The drift speed $v_{\text{d}}$ is tiny, under a millimeter a second, but the field that pushes them starts everywhere at once.

**Example 1 (worked).** $Q(t) = 4t^{2} - t^{3}$ (in $C$) has passed a point by time $t$. When is the current greatest?

$I = 8t - 3t^{2}$. $\frac{dI}{dt} = 8 - 6t = 0 \to$ **$t = \frac{4}{3}$ s**

> [!question] Example 2
> A wire is stretched to twice its length. What happens to its resistance?

> [!answer]- Check
> The volume stays the same, so A halves: $R = \frac{\rho(2L)}{\dfrac{A}{2}} =$ **4 times**

## Series and parallel

> [!question] Fill in the gaps
> Series: the same ______ , $R =$ ______ . Parallel: the same ______ , $\frac{1}{R} =$ ______ .

> [!answer]- Check
> **current**; **$R_{1} + R_{2}$**; **voltage**; **$\frac{1}{R_{1}} + \frac{1}{R_{2}}$**. (The opposite of capacitors.)

> [!question] Example 3
> A 12 V battery feeds 2.0 Ω in series with a pair in parallel: 6.0 Ω and 3.0 Ω. Find the current in each.

> [!answer]- Check
> The pair is 2.0 Ω, so 4.0 Ω in all: **3.0 A** from the battery. The pair is at 6.0 V: **1.0 A** and **2.0 A**.

> [!question] Example 4. A real battery
> A battery ($\mathcal{E} = 9.0$ V, inside resistance $r = 0.50$ Ω) feeds a 4.0 Ω resistor. What's the voltage across its ends?

> [!answer]- Check
> $I = \frac{9}{4.5} = 2.0$ A. $V = \mathcal{E} - Ir = 9 - 1 =$ **8.0 V**

## Kirchhoff's rules

> [!key] For anything you can't simplify
> **Junction:** current in $=$ current out (charge is kept)
> **Loop:** the voltage changes around any loop add up to 0 (energy is kept)
> Going *with* the current through a resistor: $-IR$. From − to + through a battery: $+\mathcal{E}$.

> [!question] Example 5
> Two batteries, 10 V and 4 V, face each other in one loop with 2.0 Ω and 1.0 Ω. Find the current.

> [!answer]- Check
> $10 - 2I - 4 - I = 0 \to$ **2.0 A**, the way the 10 V battery pushes

## More practice

> [!question] 1.
> A 12 V battery with 0.50 Ω inside runs a 5.5 Ω bulb. Find the current, the voltage at its ends, and the power in the bulb.

> [!answer]- Check
> $\frac{12}{6.0} =$ **2.0 A**. $12 - 1.0 =$ **11 V**. $2.0^2(5.5) =$ **22 W**

> [!question] 2.
> A wire's stretched to twice its length, with the same volume. Its resistance is
> a) half
> b) twice as much
> c) 4 times as much
> d) the same

> [!answer]- Check
> **c) 4 times as much.** Twice as long *and* half as thick: $R = \frac{\rho L}{A}$.

> [!question] 3.
> A loop has 10 V and 4 V batteries facing each other, with 2 Ω and 4 Ω. Find the current.

> [!answer]- Check
> $10 - 4 = 6I$: **1.0 A**, pushed by the 10 V. The 4 V one is being charged.
=== Unit 4 Circuits/Notes 2, RC Circuits
> [!question] Warm up
> An empty capacitor is joined to a battery through a resistor. What's the current the very first instant? And after a long time?

> [!answer]- Check
> At first the capacitor acts like a **plain wire**: $I = \frac{\mathcal{E}}{R}$. In the end it's full and acts like a **break**: $I = 0$.

## Why it slows down as it fills

At first the plates are empty and nothing pushes back, so the current is only limited by $R$. But every charge that lands on the plate repels the next one. As it fills, the capacitor's own voltage grows and works *against* the battery. Less voltage is left to push current, so it fills more and more slowly. It never quite finishes.

- **Bigger $R$:** a thinner pipe, so filling takes longer
- **Bigger $C$:** a bigger tank, so it takes longer too

That's why the time constant is $R \times C$.

![[rc-curves.svg|Quick at first, then slower and slower]]

**Example 1 (worked).** Charging. Find $Q(t)$.

1. Loop: $\mathcal{E} - IR - \frac{Q}{C} = 0$, and $I = \frac{dQ}{dt}$
2. $R\left(\frac{dQ}{dt}\right) = \mathcal{E} - \frac{Q}{C}$
3. Separate: $\frac{dQ}{C\mathcal{E} - Q} = \frac{dt}{RC}$
4. Integrate from 0: $-\ln\left[\frac{C\mathcal{E} - Q}{C\mathcal{E}}\right] = \frac{t}{RC}$
5. **$Q = C\mathcal{E}(1 - e^{-t/RC})$**

> [!question] Example 2
> Find $I(t)$ from that. Then do the discharging case: a capacitor starts with $Q_{0}$ and empties through $R$.

> [!answer]- Check
> Charging: $I = \frac{dQ}{dt} =$ **$\left(\frac{\mathcal{E}}{R}\right)e^{-t/RC}$**
> Discharging: $-\frac{Q}{C} = R\left(\frac{dQ}{dt}\right) \to$ **$Q = Q_{0}e^{-t/RC}$**

> [!key] The time constant
> **$\tau= RC$.** After one $\tau$, charging is 63% done, and discharging has 37% left. After 5τ it's as good as finished.

> [!why] Why is it always an exponential?
> The current depends on how much room is *left*, and the room left shrinks because of the current. Whenever something changes at a rate proportional to what's still there, you get $e^{-t/\tau}$. It's the same math as radioactive decay, cooling coffee, and a ball falling through air.

> [!question] Example 3
> $R = 2.0 M$Ω and $C = 3.0$ μF. How long until the capacitor is half full?

> [!answer]- Check
> $\tau= 6.0$ s. $\frac{1}{2} = e^{-t/\tau} \to t = \tau\ln2 =$ **4.2 s**

> [!question] Example 4. No calculus needed
> A 12 V battery and a 2.0 kΩ resistor feed a 4.0 kΩ resistor and a capacitor, in parallel with each other. Find the battery's current (a) right after the switch closes (b) after a long time. (c) What's the capacitor's final voltage?

> [!hint]- Redraw it twice
> First with the capacitor as a wire, then as a break.

> [!answer]- Check
> (a) The capacitor short-circuits the 4.0 kΩ: $\frac{12}{2.0} =$ **6.0 mA**
> (b) No current in the capacitor: $\frac{12}{6.0} =$ **2.0 mA**
> (c) The same as the 4.0 kΩ: **8.0 V**

> [!question] Example 5
> A capacitor is charged through a resistor. How much of the battery's energy ends up as heat?

> [!answer]- Check
> The battery gives $Q\mathcal{E} = C\mathcal{E}^{2}$. The capacitor keeps $\frac{1}{2}C\mathcal{E}^{2}$. So **exactly half**, whatever $R$ is.

## More practice

> [!question] 1.
> A 5.0 µF capacitor charges through 200 kΩ from 10 V. Find $\tau$, and the voltage after 1.0 s.

> [!answer]- Check
> $\tau =$ **1.0 s**. $10(1 - e^{-1}) =$ **6.3 V**

> [!question] 2.
> At $t = \tau\ln2$ in a discharge, the charge is
> a) 37%
> b) half of what it was
> c) zero
> d) 63%

> [!answer]- Check
> **b) half of what it was.** $e^{-\ln2} = \frac{1}{2}$: it's the half-life of the circuit.

> [!question] 3.
> Write the differential equation for charging, and find the current at the very start.

> [!answer]- Check
> **$\varepsilon - R\frac{dq}{dt} - \frac{q}{C} = 0$**. With $q = 0$: **$\frac{\varepsilon}{R}$**
=== Unit 4 Circuits/Examples, Step by Step
With a capacitor, look only at two moments first. **At the start an empty capacitor is a plain wire. After a long time it's a gap.** Most of the points are there.

## 1. Charge from a current

> $I(t) = 6t^2 + 2$ (in amps). How much charge passes from 0 to 2 s?

- $\int_0^2 (6t^2 + 2)\,dt =$ **20 C**

## 2. Resistance that spreads out

> The space between two long cylinders ($a$ inside, $b$ outside, length $L$) is filled with a material of resistivity $\rho$. Current flows *outward*. Find $R$.

- One thin shell: length $dr$, area $2\pi rL$, so $dR = \frac{\rho\,dr}{2\pi rL}$
- They're in series: **$R = \frac{\rho}{2\pi L}\ln\frac{b}{a}$**

## 3. Two batteries

![[jl-two-loops.jpg|Choose directions, write one node and two loops]]

> Find the currents.

- $I_1 = I_2 + I_3$, $12 = 2I_2 + 4I_1$ and $6 = I_3 + 4I_1$
- **$I_1 = \frac{12}{7}$, $I_2 = \frac{18}{7}$, $I_3 = -\frac{6}{7}$ A**: 1.7, 2.6 and $-0.86$
- The outer loop (12 and 6 never in the same one) gives simpler equations than loop 2 in the picture. You may choose *any* loop.

## 4. A capacitor beside a resistor

![[jl-rc-circuit.jpg|Start and end first. The middle comes later.]]

> The switch closes at $t = 0$, with the capacitor empty. Find the battery's current at the start and at the end, the final charge, and the time constant.

- **Start:** the capacitor is a wire, so nothing goes through the 8 Ω: $\frac{120}{4} =$ **30 A**
- **End:** the capacitor is a gap: $\frac{120}{12} =$ **10 A**
- It's beside the 8 Ω, so $V_C = 10(8) = 80$ V, and $Q = (6 \times 10^{-6})(80) =$ **$4.8 \times 10^{-4}$ C**
- For $\tau$: replace the battery with a wire. The capacitor sees 4 and 8 Ω *in parallel*, 2.67 Ω. $\tau =$ **16 μs**

> [!why] Why in parallel, when they look as if they're in series?
> Stand on the capacitor's top plate and ask, "how can charge leave?" Through the 8 Ω, or back through the 4 Ω and the battery. Two ways out means parallel.

> [!question] Your turn
> A charged capacitor empties through a resistor. After how many time constants is a *quarter* of its charge left? And a quarter of its *energy*?

> [!answer]- Check
> $e^{-t/\tau} = \frac{1}{4} \to t = \tau\ln4 =$ **$1.39\tau$**. Energy goes with $Q^2$, so only half the charge must go: $\tau\ln2 =$ **$0.69\tau$**.
=== Unit 4 Circuits/Practice
> [!question] 1.
> A 60 W bulb and a 100 W bulb are made for the same voltage. Which has more resistance?

> [!answer]- Check
> $P = \frac{V^{2}}{R}$: the **60 W** one

> [!question] 2.
> Those bulbs are put in *series*. Which is brighter?

> [!answer]- Check
> The same current, so $P = I^{2}R$: the **60 W** one

> [!question] 3.
> Three equal bulbs: A in series with $B$ and $C$ in parallel. $B$ burns out. What happens to A and $C$?

> [!answer]- Check
> The total resistance goes up, so **A dims**. $C$ now gets half the voltage instead of a third: **$C$ gets brighter**.

> [!question] 4.
> How do you connect an ammeter? A voltmeter? What should the resistance of each be?

> [!answer]- Check
> Ammeter in **series**, close to **$0$**. Voltmeter in **parallel**, very **large**.

> [!question] 5.
> After how many time constants does a discharging capacitor have a quarter of its *energy*?

> [!answer]- Check
> $U \propto Q^{2}$, so $Q$ is half: **$\ln2 \approx0.69 \tau$**

> [!question] 6.
> Which outside resistance $R$ takes the most power from a battery with inside resistance $r$?

> [!answer]- Check
> $P = \frac{\mathcal{E}^{2}R}{(R + r)^{2}}$. $\frac{dP}{dR} = 0 \to$ **$R = r$**

> [!question] 7.
> $I(t) = 3e^{-2t}$ (in A). How much charge flows in all?

> [!answer]- Check
> $\int_{0}^{\infty} 3e^{-2t}\,dt =$ **1.5 C**
=== Unit 4 Circuits/Quiz, 13 Points
**25 minutes. Notes closed.**

> [!question] 1. (6 points)
> A capacitor $C$, charged to $V_{0}$, is joined to a resistor $R$ at $t = 0$.
> (a) Write the differential equation for $Q$. (b) Solve it. (c) Find the total heat made in the resistor by integrating.

> [!answer]- Solutions
> (a) 1 point: loop rule. 1 point: **$\frac{dQ}{dt} = -\frac{Q}{RC}$**
> (b) 1 point: separating. 1 point: **$Q = CV_{0}e^{-t/RC}$**
> (c) 1 point: $\int_{0}^{\infty} \left(\frac{V_{0}^{2}}{R}\right)e^{-2t/RC}\,dt$. 1 point: **$\frac{1}{2}CV_{0}^{2}$**, all the stored energy

> [!question] 2. (4 points)
> A 24 V battery, 4.0 Ω and 8.0 Ω are in series. A capacitor of 5.0 μF is in parallel with the 8.0 Ω. After a long time, find the current and the charge on the capacitor.

> [!answer]- Solutions
> 1 point: no current in the capacitor. 1 point: **2.0 A**. 1 point: its voltage is 16 V. 1 point: **80 μC**

> [!question] 3. (3 points)
> The switch in question 2 is opened, cutting off the battery. Find the time constant now, and the first instant's current in the 8.0 Ω.

> [!answer]- Solutions
> 1 point: it empties through the 8.0 Ω only. 1 point: **$\tau= 40 \mu s$**. 1 point: $\frac{16}{8} =$ **2.0 A**

**12 or 13:** go on. **9 to 11:** redo what you missed tomorrow. **Under 9:** for ten circuits, just redraw them at $t = 0$ and after a long time.
=== Unit 4 Circuits/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $q(t) = 4t^2 - 2t$ passes a point. The current at $t = 1$ s is
   a) 2 A
   b) 4 A
   c) 6 A
   d) 8 A

> [!answer]- Check
> **c) 6 A.** $8t - 2$.

2. A wire is stretched to twice its length, without losing any metal. Its resistance becomes
   a) 4 times as big
   b) 2 times as big
   c) half
   d) the same

> [!answer]- Check
> **a) 4 times as big.** Twice as long, and half the area.

3. $J$ is the same everywhere in a wire of radius $R$. Through the inner part, out to $\frac{R}{2}$, flows
   a) $\frac{1}{4}$ of the current
   b) $\frac{1}{8}$
   c) $\frac{1}{2}$
   d) all of it

> [!answer]- Check
> **a) $\frac{1}{4}$ of the current.** It goes with the area.

4. A battery ($\mathcal{E}$, $r$) gives the *most power* to an outside resistor of
   a) $2r$
   b) $r$
   c) as large as possible
   d) 0

> [!answer]- Check
> **b) $r$.** $\frac{d}{dR}\frac{\mathcal{E}^2R}{(R + r)^2} = 0$.

5. A capacitor charges through $R$. At $t = RC$ its charge is
   a) 50%
   b) 100%
   c) 37%
   d) 63% of the final

> [!answer]- Check
> **d) 63% of the final.** $1 - e^{-1}$.

6. At that moment, the current is
   a) 37% of what it was at the start
   b) zero
   c) 50%
   d) 63%

> [!answer]- Check
> **a) 37% of what it was at the start.** $e^{-1}$.

7. A capacitor empties through $R$. Its *energy* has fallen to half after
   a) $2RC\ln2$
   b) $\frac{RC\ln2}{2}$
   c) $RC\ln2$
   d) $RC$

> [!answer]- Check
> **b) $\frac{RC\ln2}{2}$.** $U \propto e^{-2t/RC}$.

8. A battery charges a capacitor through a resistor. Of the energy the battery gives, the resistor turns into heat
   a) all of it
   b) none, if $R$ is small
   c) more, if $R$ is big
   d) half, whatever $R$ is

> [!answer]- Check
> **d) half, whatever $R$ is.** The battery gives $QV$, and the capacitor keeps $\frac{1}{2}QV$.

9. A capacitor sits in parallel with $R_2$, both after $R_1$ and a battery. After a long time its voltage is
   a) $\mathcal{E}\frac{R_1}{R_1 + R_2}$
   b) $\mathcal{E}\frac{R_2}{R_1 + R_2}$
   c) $\mathcal{E}$
   d) 0

> [!answer]- Check
> **b) $\mathcal{E}\frac{R_2}{R_1 + R_2}$.** The same as that of $R_2$.

10. And its time constant is
   a) $R_2C$
   b) $(R_1 + R_2)C$
   c) $R_1C$
   d) $\frac{R_1R_2}{R_1 + R_2}C$

> [!answer]- Check
> **d) $\frac{R_1R_2}{R_1 + R_2}C$.** With the battery as a wire, the capacitor sees both in parallel.

## Free response, 8 points

A battery $\mathcal{E}$, a resistor $R$ and an empty capacitor $C$ are in series. The switch closes at $t = 0$. (a) Write Kirchhoff's loop rule as a differential equation for $q$. (b) Solve it. (c) Find $I(t)$. (d) At what time is the capacitor's voltage equal to the resistor's? (e) A second, identical capacitor is added in *series*. Does the circuit reach 63% sooner or later?

## Solution

> [!answer]- Free response, scored
> **(a)** $\mathcal{E} - R\frac{dq}{dt} - \frac{q}{C} = 0$ **[1]**
> **(b)** $\int_0^q\frac{dq}{C\mathcal{E} - q} = \int_0^t\frac{dt}{RC}$ **[1]** $\to -\ln\frac{C\mathcal{E} - q}{C\mathcal{E}} = \frac{t}{RC}$ **[1]** $\to q = C\mathcal{E}\left(1 - e^{-t/RC}\right)$ **[1]**
> **(c)** $I = \frac{\mathcal{E}}{R}e^{-t/RC}$ **[1]**
> **(d)** $1 - e^{-t/RC} = e^{-t/RC}$ **[1]** $\to t = RC\ln2$ **[1]**
> **(e)** **Sooner**: together they have $\frac{C}{2}$, so $\tau$ is half **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 5 Magnetic Fields/Notes 1, Magnetic Force
> [!question] Warm up
> A charge sits still next to a strong magnet. What force does it feel?

> [!answer]- Check
> **None.** Magnetic fields only push on *moving* charges.

## What's special about magnetism

An electric field pushes on every charge, moving or not, along the field. A magnetic field is stranger. It ignores a charge at rest, and it pushes a moving one **sideways**, at a right angle both to its motion and to the field.

A push that's always sideways can't speed you up or slow you down. It only turns you. If it stays equally strong, you turn by the same amount every moment, and that's a **circle**.

> [!why] Where does magnetism come from?
> From **moving charge**. A current in a wire is charge moving. In a bar magnet, each electron acts like a tiny loop of current. In most materials these point every way and cancel out. In iron, whole regions line up, and you get a magnet. That's also why you can't cut out a single pole: every loop has two faces.

> [!key] Magnetic force
> On a charge: **$F = qvB \sin\theta$**. On a wire: **$F = ILB \sin\theta$**.
> It's always at a right angle to *both* $v$ and $B$.

![[right-hand.svg|Fingers along v, curl toward B, thumb gives F. Flip it for a negative charge.]]

> [!question] Fill in the gap
> Because $F$ is always at a right angle to $v$, a magnetic field does ______ work. It can turn a charge, but never change its ______ .

> [!answer]- Check
> **no**; **speed**

**Example 1 (worked).** A charge $q$ moves at a right angle to a uniform $B$. Find its path.

- $qvB = \frac{mv^{2}}{r} \to a$ circle with **$r = \frac{mv}{qB}$**
- $T = \frac{2\pi r}{v} =$ **$\frac{2\pi m}{qB}$**, the same at any speed

> [!question] Example 2
> In a velocity selector, $E$ and $B$ are at right angles, and only some charges go straight. Which speed?

> [!answer]- Check
> $qE = qvB \to$ **$v = \frac{E}{B}$**, whatever the charge or mass

> [!question] Example 3
> A 0.20 m wire with 5.0 A and mass 0.010 kg floats in a sideways field. How big is $B$?

> [!answer]- Check
> $ILB = mg \to B = \frac{0.1}{5 \times0.2} =$ **0.10 T**

> [!question] Example 4. A loop
> A square loop (side a, current I) lies *in* the plane of a uniform $B$. Find the torque.

> [!answer]- Check
> Two sides feel IaB, in opposite directions, each with arm $\frac{a}{2}$: **$\tau= Ia^{2}B$**. In general **$\tau= NIAB \sin\theta$**. That's an electric motor.

## More practice

> [!question] 1.
> A proton is in a 0.20 T field at $4.0 \times 10^5$ m/s, at right angles. Find the radius of its circle.

> [!answer]- Check
> $\frac{mv}{qB} = \frac{1.67 \times 10^{-27}(4.0 \times 10^5)}{1.6 \times 10^{-19}(0.20)} =$ **0.021 m**

> [!question] 2.
> Make it go twice as fast, and the time for one circle
> a) halves
> b) stays the same
> c) doubles
> d) is 4 times as long

> [!answer]- Check
> **b) stays the same.** $T = \frac{2\pi m}{qB}$ has no $v$. The circle's twice as big, and it goes twice as fast. Cyclotrons need that.

> [!question] 3.
> A field $E$ points down and $B$ points into the page. Which speed goes straight through?

> [!answer]- Check
> The forces cancel when $qE = qvB$: **$v = \frac{E}{B}$**, whatever the charge.
=== Unit 5 Magnetic Fields/Notes 2, Where Fields Come From
> [!question] Warm up
> What did Oersted see when he turned on a current near a compass?

> [!answer]- Check
> The needle turned. **Currents make magnetic fields**, in circles around the wire.

A current makes a field that goes in circles around it. Walk once around the wire along such a circle and add up $B$ times each step. At twice the distance the field is half as strong, but your walk is twice as long. So you always get the same total, and it depends only on **how much current you walked around**. That's Ampere's law. As with Gauss, it's always true, but it only gives you $B$ when the field is equally strong all along your path.

> [!key] Ampere's law
> **$\oint B \cdot dl = \mu_{0}I_{\text{enc}}$**, with $\mu_{0} = 4\pi\times10^{-7}$
> Like Gauss's law, it needs symmetry. Choose a loop where $B$ is the same all along it.

**Example 1 (worked).** A long straight wire. The loop is a circle of radius $r$: $B(2\pi r) = \mu_{0}I \to$ **$B = \frac{\mu_{0}I}{2\pi r}$**

> [!question] Example 2
> A thick wire (radius $R$) carries I spread evenly. Find $B$ *inside*, at $r < R$.

> [!hint]- How much current is inside?
> The same share as the area: $\frac{r^{2}}{R^{2}}$.

> [!answer]- Check
> $B(2\pi r) = \mu_{0}I\left(\frac{r^{2}}{R^{2}}\right) \to$ **$B = \frac{\mu_{0}Ir}{2\pi R^{2}}$**

> [!question] Example 3
> A long solenoid with $n$ turns on each meter. Find $B$ inside.

> [!hint]- A rectangle
> One side inside, one outside, where $B$ is about 0.

> [!answer]- Check
> BL $= \mu_{0}$(nL)I $\to$ **$B = \mu_{0}$nI**, the same everywhere inside

## Biot-Savart

When there's no such symmetry, go back to tiny pieces. Each little bit of wire makes a little field that weakens with $r^{2}$, like everything that spreads out from a point. Add them all up.

When there's no symmetry, add up the pieces: $dB = \left(\frac{\mu_{0}}{4\pi}\right) \cdot I\,dl \frac{\sin\theta}{r^{2}}$

> [!question] Example 4
> Find $B$ at the center of a circular loop of radius $R$.

> [!answer]- Check
> Every piece is $R$ away, at $90^{\circ}$: $B = \left(\frac{\mu_{0}I}{4\pi R^{2}}\right)(2\pi R) =$ **$\frac{\mu_{0}I}{2R}$**

> [!question] Example 5. Two wires
> Parallel wires a distance $d$ apart carry $I_{1}$ and $I_{2}$ the same way. Find the force on each meter. Do they pull or push?

> [!answer]- Check
> $B$ at wire 2 is $\frac{\mu_{0}I_{1}}{2\pi d}$, so **$\frac{F}{L} = \frac{\mu_{0}I_{1}I_{2}}{2\pi d}$**. The same way: they **pull together**.

> [!mistake] What's wrong?
> "Like charges push apart, so currents the same way push apart."

> [!answer]- Check
> The wires are neutral. This is a *magnetic* force. Use the right-hand rule: they attract.

## More practice

> [!question] 1.
> A thick wire of radius $R$ carries $I$ evenly spread. Find $B$ at $r < R$.

> [!answer]- Check
> Current inside: $I\frac{r^2}{R^2}$. $B(2\pi r) = \mu_0I\frac{r^2}{R^2}$: **$\frac{\mu_0Ir}{2\pi R^2}$**

> [!question] 2.
> Two long parallel wires have currents in the same direction. They
> a) attract
> b) twist until they cross
> c) don't affect each other
> d) repel

> [!answer]- Check
> **a) attract.** Each is in the other's field, and the right-hand rule points them together. *Like currents attract*, unlike charges.

> [!question] 3.
> Find the field at the center of a half circle of wire, radius $R$, with a current $I$.

> [!answer]- Check
> A whole loop gives $\frac{\mu_0I}{2R}$, so half gives **$\frac{\mu_0I}{4R}$**.
=== Unit 5 Magnetic Fields/Examples, Step by Step
**Long wire, thick wire, coil: Ampere. Arcs and short pieces: Biot-Savart.** With arcs it's easy, because $r$ never changes.

## 1. Half a circle

![[jl-half-loop.jpg|On the straight parts, dl points along the line to P, so they give nothing]]

> $I = 5.0$ A and $R = 0.10$ m. Find $B$ at P.

- Straight parts: $d\vec{l} \times \hat{r} = 0$
- Arc: $B = \frac{\mu_0I}{4\pi R^2}(\pi R) = \frac{\mu_0I}{4R} =$ **$1.6 \times 10^{-5}$ T**
- Direction: at the top, $d\vec{l}$ is right and $\hat{r}$ is down: **into the page**

> [!question] A quarter
> ![[jl-quarter-loop.jpg|The same idea, with a quarter of a circle]]
> What's $B$ here, and which way does it point?

> [!answer]- Check
> A quarter of a full loop: **$\frac{\mu_0I}{8R}$**. $d\vec{l}$ goes down and right, and $\hat{r}$ up and right, so it points **out of the page**.

## 2. A wire with ends

![[jl-wire-field.jpg|Both r and θ change along the wire]]

> A wire runs from $y = -a$ to $y = +a$. Find $B$ at a distance $x$ from its middle.

- $dB = \frac{\mu_0I}{4\pi}\frac{dy\,\sin\theta}{r^2}$, where $\theta$ is the angle between $d\vec{l}$ and $\hat{r}$, so $\sin\theta = \frac{x}{\sqrt{x^2 + y^2}}$
- $B = \frac{\mu_0I}{4\pi}\int_{-a}^{a} \frac{x\,dy}{(x^2 + y^2)^{3/2}} =$ **$\frac{\mu_0I}{4\pi x}\frac{2a}{\sqrt{x^2 + a^2}}$**
- **Check:** a very long wire, $a \to \infty$, gives $\frac{\mu_0I}{2\pi x}$

## 3. Inside a thick wire

![[jl-b-inside.jpg|Growing inside, where you enclose more and more current. Fading outside.]]

> The current isn't even: $J = cr$. Find $B$ inside.

- $I_{\text{enc}} = \int_0^r (cr')(2\pi r')\,dr' = \frac{2\pi cr^3}{3}$
- $B(2\pi r) = \mu_0I_{\text{enc}} \to$ **$B = \frac{\mu_0cr^2}{3}$**

> [!mistake] Taking J out of the integral
> $I = JA$ only works if $J$ is the same everywhere. If it depends on $r$, add up rings: $dA = 2\pi r\,dr$.

## 4. A coaxial cable

![[jl-coax.jpg|I goes in through the core, and comes back through the shell]]

> Find $B$ between the two conductors, and outside the cable.

- Between: the loop encloses $I$, so $B = \frac{\mu_0I}{2\pi r}$
- Outside: $+I - I = 0$, so **$B = 0$**

> [!why] Why are signal cables made like this?
> No field gets out, and by the same reasoning, outside noise doesn't get into the signal. Your antenna cable is one.

## 5. Two wires

![[jl-wires-pull.jpg|Parallel currents attract]]

> [!question] Your turn
> Explain with the picture, in two steps, why wires with the same current direction pull together.

> [!answer]- Check
> **1.** The lower wire makes a field that comes *out* of the page at the upper one. **2.** The upper current goes right, and $\hat{i} \times \hat{k}$ points **down**, toward the other wire. By the third law, the lower one is pulled up.
=== Unit 5 Magnetic Fields/Practice
> [!question] 1.
> A proton and an electron enter the same field at the same speed. Compare their paths.

> [!answer]- Check
> They curve **opposite ways**, and the electron's circle is about **1800 times smaller**.

> [!question] 2.
> A charge enters a field at an angle, not at $90^{\circ}$. What's its path?

> [!answer]- Check
> **A spiral (helix)**: the part along $B$ doesn't change, and the rest goes in a circle.

> [!question] 3.
> A particle goes through 1000 V, then into a field $B$, making a circle of radius $r$. Find $\frac{m}{q}$.

> [!answer]- Check
> $qV = \frac{1}{2}mv^{2}$ and $r = \frac{mv}{qB} \to$ **$\frac{m}{q} = \frac{B^{2}r^{2}}{2V}$**. That's a mass spectrometer.

> [!question] 4.
> Two long wires 0.10 m apart each carry 10 A, in opposite directions. Find $B$ midway between them.

> [!answer]- Check
> They add: $\frac{2(4\pi\times10^{-7})(10)}{2\pi(0.05)} =$ **$8.0 \times10^{-5} T$**

> [!question] 5.
> Find $B$ at the center of a *half* circle of wire, with straight leads pointing at the center.

> [!answer]- Check
> The leads give nothing $(\sin0 = 0)$. Half a loop: **$\frac{\mu_{0}I}{4R}$**

> [!question] 6.
> A coaxial cable carries I out in the middle and I back in the outer shell. Find $B$ outside.

> [!answer]- Check
> $I_{\text{enc}} = 0$, so **$0$**. That's why it's built that way.

> [!question] 7.
> A wire has $J = br$ (current for each square meter), radius $R$. Find the total current.

> [!answer]- Check
> $\int_{0}^{R} (br)(2\pi r)\,dr =$ **$\frac{2}{3}\pi bR^{3}$**
=== Unit 5 Magnetic Fields/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> A long hollow wire has inner radius a and outer radius $b$, and carries I spread evenly. Find $B$ for (a) $r < a$ (b) a $< r < b$ (c) $r > b$.

> [!answer]- Solutions
> (a) 1 point: **$0$**
> (b) 1 point: Ampere's law. 1 point: $I_{\text{enc}} = \frac{I(r^{2} - a^{2})}{b^{2} - a^{2}}$. 1 point: **$B = \frac{\mu_{0}I(r^{2} - a^{2})}{2\pi r(b^{2} - a^{2})}$**
> (c) 1 point: **$\frac{\mu_{0}I}{2\pi r}$**

> [!question] 2. (4 points)
> An ion $(q,\, m)$ enters a field $B$ at a right angle, at speed $v$, and leaves after half a circle. Find how far it lands from where it entered, and how long it takes.

> [!answer]- Solutions
> 1 point: $qvB = \frac{mv^{2}}{r}$. 1 point: **$\frac{2mv}{qB}$**. 1 point: half a period. 1 point: **$\frac{\pi m}{qB}$**

> [!question] 3. (3 points)
> A square loop (side $s$, current $I_{2}$) lies a distance $s$ from a long wire with $I_{1}$, near side parallel to it. Find the net force on the loop.

> [!answer]- Solutions
> 1 point: near side $\frac{\mu_{0}I_{1}I_{2}s}{2\pi s}$. 1 point: far side, half as big and opposite. 1 point: **$\frac{\mu_{0}I_{1}I_{2}}{4\pi}$**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** practice the right-hand rule on twenty quick sketches. It's half of this unit.
=== Unit 5 Magnetic Fields/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\vec{v} = v\hat{i}$ and $\vec{B} = B\hat{j}$, for a *negative* charge. The force points along
   a) $+\hat{j}$
   b) $-\hat{k}$
   c) $+\hat{k}$
   d) $-\hat{i}$

> [!answer]- Check
> **b) $-\hat{k}$.** $\hat{i} \times \hat{j} = \hat{k}$, and the charge turns it around.

2. A charged particle's time for one circle in a magnetic field depends on
   a) $v$ and $B$
   b) its kinetic energy
   c) its radius
   d) $m$, $q$ and $B$, but not on $v$

> [!answer]- Check
> **d) $m$, $q$ and $B$, but not on $v$.** $T = \frac{2\pi m}{qB}$.

3. In a velocity selector, the charges that go straight have
   a) $v = \frac{B}{E}$
   b) $v = EB$
   c) $v = \frac{E}{B}$
   d) $v = \frac{qE}{m}$

> [!answer]- Check
> **c) $v = \frac{E}{B}$.** $qE = qvB$.

4. The field at the center of a loop $(I, R)$ is
   a) $\frac{\mu_0I}{4R}$
   b) $\frac{\mu_0I}{2R}$
   c) $\frac{\mu_0I}{2\pi R}$
   d) 0

> [!answer]- Check
> **b) $\frac{\mu_0I}{2R}$.** All pieces add up in the same direction.

5. A thick wire of radius $R$ carries an even current. $B$ is strongest
   a) far away
   b) at its surface
   c) at its center
   d) at $\frac{R}{2}$

> [!answer]- Check
> **b) at its surface.** It grows like $r$ inside, and falls like $\frac{1}{r}$ outside.

6. Outside a coaxial cable with equal and opposite currents, $B$ is
   a) $\frac{\mu_0I}{\pi r}$
   b) 0
   c) $\frac{\mu_0I}{2\pi r}$
   d) $\frac{\mu_0I}{4\pi r}$

> [!answer]- Check
> **b) 0.** The net current enclosed is zero.

7. A solenoid is stretched to twice its length, with the same number of turns and current. $B$ inside
   a) stays the same
   b) becomes a quarter
   c) doubles
   d) becomes half

> [!answer]- Check
> **d) becomes half.** $n$ is turns on each *meter*.

8. $\oint\vec{B}\cdot d\vec{A}$ over any closed surface is
   a) $\mu_0I$
   b) $\frac{q}{\varepsilon_0}$
   c) $\Phi_B$
   d) 0

> [!answer]- Check
> **d) 0.** There are no single magnetic poles.

9. Straight wire pieces that point *at* P make a field at P of
   a) $\frac{\mu_0I}{4\pi r}$
   b) $\frac{\mu_0I}{2\pi r}$
   c) infinity
   d) 0

> [!answer]- Check
> **d) 0.** $d\vec{\ell} \times \hat{r} = 0$.

10. A current loop in an even magnetic field feels
   a) a torque, but no net force
   b) both
   c) neither
   d) a net force, but no torque

> [!answer]- Check
> **a) a torque, but no net force.** The forces on opposite sides cancel, but can still turn it.

## Free response, 7 points

A long wire of radius $R$ has $J(r) = J_0\frac{r}{R}$. (a) Find the total current. (b) Derive $B$ for $r < R$. (c) Derive $B$ for $r > R$. (d) A second long wire with current $I_2$ in the same direction lies a distance $d$ away $(d > R)$. Find the force on each meter of it, and its direction.

## Solution

> [!answer]- Free response, scored
> **(a)** $I = \int_0^RJ_0\frac{r}{R}2\pi r\,dr$ **[1]** $= \frac{2}{3}\pi J_0R^2$ **[1]**
> **(b)** $I_{enc} = \frac{2\pi J_0r^3}{3R}$ **[1]**, $B(2\pi r) = \mu_0I_{enc} \to B = \frac{\mu_0J_0r^2}{3R}$ **[1]**
> **(c)** $B = \frac{\mu_0J_0R^2}{3r}$ **[1]**
> **(d)** $\frac{F}{\ell} = I_2B(d) = \frac{\mu_0J_0R^2I_2}{3d}$ **[1]**, **toward** the first wire **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 6 Induction/Notes 1, Faraday and Lenz
> [!question] Warm up
> You push a magnet into a coil, and a current flows. You hold it still inside. What happens?

> [!answer]- Check
> **Nothing.** Only a *changing* flux makes a current.

## Why a changing field makes a current

Move a wire through a magnetic field. The charges in it are moving, so the field pushes them sideways: *along the wire*. That's a current, with no battery.

Now keep the wire still and move the magnet instead. It must come out the same, because it's only a matter of who you say is moving. But now the charges are at rest, so what pushes them? The answer changed physics: **a changing magnetic field creates an electric field**.

What counts is the *change in flux*: how many field lines go through the loop, and how fast that number changes. A strong field that just sits there does nothing.

> [!why] Why must the induced current fight the change?
> Suppose it *helped*. You'd nudge a magnet toward a loop, the current would pull it in faster, which would make more current, and so on: free energy forever. Nature doesn't do that. So the current pushes **back**, and the work you do against that push is where the electrical energy comes from.

> [!key] Faraday's law
> **$\mathcal{E} = -N\left(\frac{d\Phi}{dt}\right)$**, with $\Phi= BA \cos\theta$
> There are three ways to change the flux: change **$B$**, change **A**, or change the **angle**.

> [!question] Fill in the gap
> Lenz's law, the minus sign: the induced current makes its own field that fights the ______ in flux.

> [!answer]- Check
> **change**. Not the field itself!

![[lenz.svg|The loop fights the change, not the field]]

> [!question] Example 1. Which way?
> A loop lies flat on a table. A field through it points up and is getting *weaker*. Seen from above, which way does the current flow?

> [!hint]- Three steps
> Which way is the flux? How is it changing? Which way must the loop's own field point?

> [!answer]- Check
> Up, and shrinking, so the loop adds *up*. Thumb up: **counterclockwise**.

**Example 2 (worked).** A coil of 100 turns, area 0.020 m², is at right angles to $B(t) = 0.5t^{2}$ (in $T$). Its resistance is 4.0 Ω. Find the current at $t = 2$ s.

$\mathcal{E} = 100(0.020)(t) = 2t = 4.0$ V $\to I =$ **1.0 A**

> [!question] Example 3. The sliding bar
> A bar of length $L$ slides at $v$ along two rails joined by a resistor $R$, in a field $B$ at right angles. Find the emf, the current, and the force you need to keep it moving.

> [!answer]- Check
> $\Phi=$ BLx, so **$\mathcal{E} = BLv$**. **$I = \frac{BLv}{R}$**. The field pulls back on the bar: **$F = ILB = \frac{B^{2}L^{2}v}{R}$**

> [!question] Check the energy
> Compare the power you put in with the heat in $R$.

> [!answer]- Check
> $Fv = \frac{B^{2}L^{2}v^{2}}{R}$, and $I^{2}R = \frac{B^{2}L^{2}v^{2}}{R}$. **The same.** Lenz's law is energy conservation.

> [!question] Example 4
> You let go of the bar (mass m) at speed $v_{0}$. Find $v(t)$.

> [!answer]- Check
> $m\left(\frac{dv}{dt}\right) = -\frac{B^{2}L^{2}v}{R} \to$ **$v = v_{0}e^{-B^{2}L^{2}t/mR}$**. It's the drag problem from Mechanics.

> [!question] Example 5. A generator
> A coil $(N,\, A)$ spins at $\omega$ in a uniform $B$. Find the emf.

> [!answer]- Check
> $\Phi= BA \cos(\omega t) \to$ **$\mathcal{E} = NBA\omega\sin(\omega t)$**

## More practice

> [!question] 1.
> $B(t) = 0.30t^2$ T goes straight through a 0.050 m² loop. Find the emf at $t = 2.0$ s.

> [!answer]- Check
> $\frac{d\Phi}{dt} = 0.050(0.60t) =$ **0.060 V**

> [!question] 2.
> A bar falls on rails in a field $B$, joined by $R$. Its terminal speed is
> a) $\frac{mgR}{BL}$
> b) $\frac{mg}{BL}$
> c) $\frac{mgR}{B^2L^2}$
> d) $\frac{B^2L^2}{mgR}$

> [!answer]- Check
> **c) $\frac{mgR}{B^2L^2}$.** $I = \frac{BLv}{R}$ and $BIL = mg$. Check it: more resistance means less current, less braking, more speed.

> [!question] 3.
> A loop is half in a field that suddenly ends. You pull it out. Why do you need a force?

> [!answer]- Check
> The flux falls, a current starts, and the part still in the field is **pulled back**. Your work becomes heat in the wire.
=== Unit 6 Induction/Notes 2, Inductors
> [!question] Warm up
> A coil's own current changes. Does the coil feel a changing flux?

> [!answer]- Check
> **Yes, its own.** So it makes an emf that fights the change in its own current.

## Current with inertia

A current makes a magnetic field. If the current changes, so does the field, and a changing field makes an emf. In the coil itself, that emf fights the change. So a coil doesn't mind a *steady* current at all. It only resists **change**, just as a mass doesn't resist moving, only being sped up or slowed down.

That's why the current can't jump. A sudden jump would be an infinitely fast change, which would need an infinite voltage. (Try to stop it suddenly by opening a switch, and the coil makes a voltage big enough to jump the gap: a spark.)

> [!key] Inductance
> **$\mathcal{E} = -L\left(\frac{dI}{dt}\right)$**, and **$U = \frac{1}{2}LI^{2}$**
> For a solenoid, $L = \frac{\mu_{0}N^{2}A}{l}$

> [!question] Fill in the gaps
> The first instant after a switch closes, an inductor acts like a ______ . After a long time it acts like a ______ .

> [!answer]- Check
> **break** (its current can't jump); **plain wire**. The opposite of a capacitor.

**Example 1 (worked).** A battery, $R$ and $L$ in series. Find $I(t)$.

1. $\mathcal{E} - IR - L\left(\frac{dI}{dt}\right) = 0$
2. $\frac{dI}{\dfrac{\mathcal{E}}{R} - I} = \frac{R}{L}\,dt$
3. **$I = \left(\frac{\mathcal{E}}{R}\right)(1 - e^{-Rt/L})$**, with **$\tau= \frac{L}{R}$**

> [!question] Example 2
> $\mathcal{E} = 12$ V, $R = 6.0$ Ω and $L = 3.0$ H. Find the final current, the time constant, and $\frac{dI}{dt}$ at the first instant.

> [!answer]- Check
> **2.0 A**; **0.50 s** $\cdot\mathcal{E} = L\left(\frac{dI}{dt}\right) \to$ **4.0 A/$s$**

> [!question] Example 3
> Two paths in parallel on a 10 V battery: a 5.0 Ω resistor alone, and 2.0 Ω in series with an inductor. Find the battery's current at the first instant, and after a long time.

> [!answer]- Check
> First: only the 5.0 Ω path, **2.0 A**. Later: $2.0 + 5.0 =$ **7.0 A**

## $LC$ circuits

A charged capacitor pushes current through the coil. The coil gets the current going slowly. When the capacitor is empty, you'd expect it to stop, but now the coil keeps the current **going**, and it charges the capacitor the other way round. Then it all runs backward. It's a mass on a spring: the capacitor is the spring, and the coil is the mass that overshoots.

> [!question] Example 4
> A charged capacitor is joined to an inductor, with no resistance. Show that $Q$ swings like a spring.

> [!answer]- Check
> $\frac{Q}{C} + L\left(\frac{d^{2}Q}{dt^{2}}\right) = 0 \to\frac{d^{2}Q}{dt^{2}} = -\frac{1}{LC}Q$. Simple harmonic, with **$\omega= \frac{1}{\sqrt{LC}}$**

| Spring | $LC$ circuit |
|---|---|
| $x$ | $Q$ |
| $v$ | I |
| m | $L$ |
| $k$ | $\frac{1}{C}$ |
| $\frac{1}{2}kx^{2}$ | $\frac{Q^{2}}{2C}$ |
| $\frac{1}{2}mv^{2}$ | $\frac{1}{2}LI^{2}$ |

> [!question] Example 5
> $C = 4.0$ μF is charged to 100 V, then joined to $L = 1.0$ H. Find the greatest current.

> [!answer]- Check
> $\frac{1}{2}CV^{2} = \frac{1}{2}LI^{2} \to I = V\sqrt{\frac{C}{L}} = 100(2.0 \times10^{-3}) =$ **0.20 A**

> [!mistake] What's wrong?
> "The current through the inductor is zero, so the voltage across it is zero."

> [!answer]- Check
> The voltage depends on how fast I *changes*, not on I. At the first instant $I = 0$, but $\frac{dI}{dt}$ is at its greatest.

## More practice

> [!question] 1.
> A 2.0 H inductor and 8.0 Ω go on a 16 V battery. Find the current at the start, after a long time, and $\tau$.

> [!answer]- Check
> **0**. **2.0 A**. $\frac{L}{R} =$ **0.25 s**

> [!question] 2.
> At the very start, all the battery's voltage is across
> a) the resistor
> b) the inductor
> c) the switch
> d) both equally

> [!answer]- Check
> **b) the inductor.** No current yet, so nothing across $R$. An inductor fights *change*, and change is greatest at the start.

> [!question] 3.
> A charged 20 µF capacitor (100 V) is joined to a 5.0 mH inductor. Find the greatest current.

> [!answer]- Check
> $\frac{1}{2}LI^2 = \frac{1}{2}CV^2$: $I = 100\sqrt{\frac{20 \times 10^{-6}}{5.0 \times 10^{-3}}} =$ **6.3 A**
=== Unit 6 Induction/Examples, Step by Step
For $\Phi = \int \vec{B}\cdot d\vec{A}$, ask if $B$ is the **same all over** the loop. If it isn't, slice the loop so that each strip has *one* value of $B$.

## 1. A loop beside a wire

![[jl-flux-strip.jpg|Along one thin strip, the distance to the wire is the same]]

> $I = 30$ A, $a = 0.10$ m, $w = 0.20$ m, $h = 0.50$ m. (a) Find the flux. (b) The current drops evenly to zero in 0.010 s. Find the emf, and the direction of the induced current.

- (a) $\Phi = \int_a^{a+w} \frac{\mu_0I}{2\pi x}h\,dx = \frac{\mu_0Ih}{2\pi}\ln\frac{a + w}{a} = (3.0 \times 10^{-6})\ln3 =$ **$3.3 \times 10^{-6}$ Wb**
- (b) $\frac{3.3 \times 10^{-6}}{0.010} =$ **0.33 mV**. The field goes into the page and is fading, so the loop makes more of it: **clockwise**.

## 2. A bar on rails

![[jl-rail.jpg|In a time Δt, the bar sweeps out the yellow area]]

> You pull the bar (mass $m$, length $l$) with a steady force $F$, from rest. Find its final speed, and how it gets there.

- $\mathcal{E} = Blv$, so $I = \frac{Blv}{R}$, and the field pulls back with $BIl = \frac{B^2l^2v}{R}$
- Final speed, when they balance: **$v_f = \frac{FR}{B^2l^2}$**
- $m\frac{dv}{dt} = F - \frac{B^2l^2}{R}v$ gives **$v = v_f\left(1 - e^{-t/\tau}\right)$**, with $\tau = \frac{mR}{B^2l^2}$

> [!why] You've seen this equation before
> It's a falling ball with drag, and it's a capacitor filling up. "Something steady pushes, and something that grows pushes back." Whenever you see that, the answer is $1 - e^{-t/\tau}$, and you only have to find the final value and $\tau$.

## 3. A coil in a circuit

![[jl-lr-graphs.jpg|The current can't jump. The coil's voltage can.]]

![[jl-lr-circuit.png|The switch S connects the coil]]

> The circuit has run for a long time with S open. Find the battery's current (a) now (b) just after S closes (c) a long time after. (d) How much energy is in the coil then?

- (a) $\frac{120}{20 + 40} =$ **2.0 A**
- (b) A coil won't let its current jump, so it's still 0 there: **2.0 A**
- (c) Now the coil is a plain wire, and no current goes through the 40 Ω: $\frac{120}{20} =$ **6.0 A**
- (d) $\frac{1}{2}LI^2 = \frac{1}{2}(2.5)(6.0)^2 =$ **45 J**

> [!question] Now open S again. What happens?
> And what's the time constant while the current builds up in (b) to (c)?

> [!answer]- Check
> The 6.0 A has nowhere to go, so the coil drives its voltage up as far as it takes: a **spark** jumps the switch. As for $\tau$, the coil sees 20 and 40 Ω in parallel, 13.3 Ω: $\frac{2.5}{13.3} =$ **0.19 s**.

> [!mistake] Capacitor and coil, mixed up
> | | Just after | Long after |
> |---|---|---|
> | Empty capacitor | wire | gap |
> | Coil | gap | wire |
=== Unit 6 Induction/Practice
> [!question] 1.
> A square loop moves at a steady speed through a region of uniform field. When does a current flow?

> [!answer]- Check
> Only while it's **going in** and **coming out**. Fully inside, the flux doesn't change.

> [!question] 2.
> Which way is the magnetic force on the loop, going in? And coming out?

> [!answer]- Check
> **Backward both times.** It always fights the motion.

> [!question] 3.
> A magnet falls through a copper pipe much slower than a piece of wood. Why?

> [!answer]- Check
> The changing flux makes currents in the copper, whose field **pushes back** on the magnet.

> [!question] 4.
> A loop of area A is next to a long wire. Its flux needs an integral. Set it up for a rectangle (height $h$) from $r = a$ to $r = b$.

> [!answer]- Check
> $\Phi= \int_{a}^{b} \left(\frac{\mu_{0}I}{2\pi r}\right)h\,dr =$ **($\mu_{0}$Ih/$(2\pi)$) $\ln\left(\frac{b}{a}\right)$**

> [!question] 5.
> In question 4 the current is $I = I_{0} \sin(\omega t)$. Find the emf's greatest value.

> [!answer]- Check
> **($\mu_{0}$hI₀$\frac{\omega}{2\pi}$) $\ln\left(\frac{b}{a}\right)$**

> [!question] 6.
> How long until an RL circuit has 90% of its final current?

> [!answer]- Check
> $0.1 = e^{-t/\tau} \to$ **$t = 2.3\tau$**

> [!question] 7. Explain
> You open the switch of a circuit with a big inductor, and a spark jumps. Why?

> [!answer]- Check
> The current drops very fast, so $\frac{dI}{dt}$ is huge, and so is **$L\left(\frac{dI}{dt}\right)$**: enough voltage to jump the gap.
=== Unit 6 Induction/Quiz, 13 Points
**25 minutes. Notes closed.**

> [!question] 1. (7 points)
> A bar (mass m, length $L$, resistance $R$) falls between two upright rails joined at the top, in a sideways field $B$.
> (a) Find the current when its speed is $v$. (b) Write Newton's second law. (c) Find its terminal speed. (d) Solve for $v(t)$.

> [!answer]- Solutions
> (a) 1 point: $\mathcal{E} = BLv$. 1 point: **$I = \frac{BLv}{R}$**
> (b) 1 point: magnetic force *up*. 1 point: **$mg - \frac{B^{2}L^{2}v}{R} = m\left(\frac{dv}{dt}\right)$**
> (c) 1 point: **$v_{\text{T}} = \frac{mgR}{B^{2}L^{2}}$**
> (d) 1 point: separating. 1 point: **$v = v_{\text{T}}(1 - e^{-B^{2}L^{2}t/mR})$**

> [!question] 2. (3 points)
> $B$ through a circular loop (radius $r$) grows as $B = bt$. Find the electric field in the wire.

> [!answer]- Solutions
> 1 point: $\oint E \cdot dl = -\frac{d\Phi}{dt}$. 1 point: $E(2\pi r) = \pi r^{2}b$. 1 point: **$E = \frac{br}{2}$**

> [!question] 3. (3 points)
> A 2.0 H inductor carries 3.0 A, and its battery is switched out, leaving a 10 Ω resistor. Find the heat made, and the current after 0.20 s.

> [!answer]- Solutions
> 1 point: $\frac{1}{2}LI^{2} =$ **9.0 J**. 1 point: $\tau= 0.20$ s. 1 point: $\frac{3.0}{e} =$ **1.1 A**

**12 or 13:** you've finished the course. Go to the exam review. **9 to 11:** redo what you missed tomorrow. **Under 9:** do the sliding bar again, from the flux to $v(t)$. It has the whole unit in it.
=== Unit 6 Induction/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. $\Phi_B = 3t^2 - 6t$ (in Wb) through one loop. The emf is zero at
   a) $t = 1$ s
   b) $t = 2$ s
   c) $t = 3$ s
   d) $t = 0$

> [!answer]- Check
> **a) $t = 1$ s.** $\frac{d\Phi}{dt} = 6t - 6$.

2. A bar slides along rails across a field. You pull so that its speed is steady. If you want twice the speed, the *power* you need is
   a) 4 times as big
   b) 8 times
   c) the same
   d) 2 times

> [!answer]- Check
> **a) 4 times as big.** $\frac{(B\ell v)^2}{R}$.

3. Just after a switch closes, an inductor with no current acts like
   a) a capacitor
   b) a gap
   c) a wire
   d) a battery that helps

> [!answer]- Check
> **b) a gap.** It won't let the current jump.

4. After a long time it acts like
   a) a capacitor
   b) a gap
   c) a resistor
   d) a wire

> [!answer]- Check
> **d) a wire.** The current is steady, so there's no emf.

5. $L = 4.0$ H and $R = 2.0$ Ω. The time constant is
   a) 0.50 s
   b) 2.0 s
   c) 4.0 s
   d) 8.0 s

> [!answer]- Check
> **b) 2.0 s.** $\frac{L}{R}$.

6. An inductor's current doubles. Its stored energy becomes
   a) 4 times as big
   b) 2 times
   c) the same
   d) half

> [!answer]- Check
> **a) 4 times as big.** $\frac{1}{2}LI^2$.

7. In an $LC$ circuit, when the capacitor is *empty*
   a) the current is zero
   b) everything stops
   c) the current is greatest
   d) the coil has no energy

> [!answer]- Check
> **c) the current is greatest.** All the energy is in the coil.

8. A coil gets twice as many turns, with the same length and area. $L$ becomes
   a) the same
   b) 2 times
   c) half
   d) 4 times as big

> [!answer]- Check
> **d) 4 times as big.** $N^2$.

9. A loop beside a long wire, whose current grows. The current in the loop's nearer side flows
   a) the same way as the wire's current
   b) back and forth
   c) There's none
   d) opposite to the wire's current

> [!answer]- Check
> **d) opposite to the wire's current.** It must weaken the growing flux, so it's pushed *away* from the wire.

10. A rod falls through a magnetic field on rails joined by a resistor. After a while it
   a) swings up and down
   b) falls with $a = g$
   c) falls at a steady speed
   d) stops

> [!answer]- Check
> **c) falls at a steady speed.** Terminal speed, where $BI\ell = mg$.

## Free response, 8 points

A battery $\mathcal{E}$, a resistor $R$ and a coil $L$ are in series. The switch closes at $t = 0$. (a) Write the loop rule. (b) Solve for $I(t)$. (c) Find the coil's voltage as a function of time. (d) How much energy is in the coil after a long time? (e) At what time is the current half of its final value? (f) The switch is suddenly opened, and a spark jumps. Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** $\mathcal{E} - IR - L\frac{dI}{dt} = 0$ **[1]**
> **(b)** Separate: $\frac{dI}{\mathcal{E}/R - I} = \frac{R}{L}dt$ **[1]** $\to I = \frac{\mathcal{E}}{R}\left(1 - e^{-Rt/L}\right)$ **[1]**
> **(c)** $V_L = L\frac{dI}{dt} = \mathcal{E}e^{-Rt/L}$ **[1]**
> **(d)** $\frac{1}{2}L\frac{\mathcal{E}^2}{R^2}$ **[1]**
> **(e)** $t = \frac{L}{R}\ln2$ **[1]**
> **(f)** The current must fall to zero almost at once, so $\frac{dI}{dt}$ is huge **[1]**, and so is the emf $L\frac{dI}{dt}$, enough to break through the air **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== References/Best Places to Study
Pick **one to explain** and **one to practice**. Use the rest when you're stuck.

| Source | Best for | Use it when |
|---|---|---|
| [**Laufer Physics**, Physics C: E&M](https://sites.google.com/view/lauferphysics/ap-physics-c-em) | Full notes with worked examples, the same notes with blanks to fill in, practice problems and tests with answers | every unit. Start here. |
| [Flipping Physics, E&M](https://www.youtube.com/results?search_query=Flipping+Physics+AP+Physics+C+electricity+magnetism) | Careful AP reviews with calculus | every unit |
| [Dan Fullerton, APlusPhysics](https://aplusphysics.com) | A full set of E&M lessons with guide sheets | you want a second course |
| [Michel van Biezen](https://www.youtube.com/results?search_query=Michel+van+Biezen+Gauss+law+electricity) | Many short problems on Gauss, Ampere and circuits | the integrals won't set up |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+RC+circuits+capacitors) | Circuits and capacitors, step by step | the basics are shaky |
| [Walter Lewin, 8.02](https://www.youtube.com/results?search_query=Walter+Lewin+8.02+lectures) | Famous MIT lectures with real sparks | you want to *see* it |
| [3Blue1Brown](https://www.youtube.com/results?search_query=3Blue1Brown+divergence+curl) | Flux and fields as moving pictures | Gauss's law feels like magic |
| [MIT OpenCourseWare](https://ocw.mit.edu) | Problem sets with solutions, harder than AP | you want a challenge |
| [PhET](https://phet.colorado.edu) | Fields, circuits and Faraday's magnet | you can't picture it |
| [AP Daily](https://www.youtube.com/results?search_query=AP+Daily+Physics+C+E+and+M+review) | Free-response practice with AP teachers | April and May |
| [OpenStax University Physics 2](https://openstax.org/details/books/university-physics-volume-2) | A free textbook with calculus | you need more problems |

**Do real ones:** the [College Board's E&M page](https://apcentral.collegeboard.org/courses/ap-physics-c-electricity-and-magnetism/exam) has many years of past questions, and old ones are still excellent.

**Try before you watch.** Pause, choose your surface or loop, and only then press play.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [College Board: the course](https://apcentral.collegeboard.org/courses/ap-physics-c-electricity-and-magnetism) | The list of units and topics, in their order |
| [College Board: the exam](https://apcentral.collegeboard.org/courses/ap-physics-c-electricity-and-magnetism/exam) | Times, number of questions, weights, and the kinds of free response |
| [The official equation sheet](https://apcentral.collegeboard.org/media/pdf/ap-physics-c-electricity-and-magnetism-equations-sheet.pdf) | The Formula Sheet note |
| [Laufer Physics](https://sites.google.com/view/lauferphysics/home) | The style of the worked examples, and many of the diagrams, by Jeff Laufer and used with permission |

## Who wrote the rest

An AI assistant wrote these notes for the game. The sources above set the facts about the exam. The explanations, the examples and the practice problems came from the AI's own general knowledge, in its own words. None of it is copied from a textbook.

> [!key] So check it
> An AI can sound sure and still be wrong. If a note disagrees with your teacher or textbook, **trust them**, and fix the note: press Edit, and the change is yours to keep.

## Using these in your own work

Cite the *original* source, not this game. Open the link, read the part you need, and name that page.
=== References/Picture Credits
Many of the diagrams in the example notes (20 of them) are by **Jeff Laufer**, from the course notes on [Laufer Physics](https://sites.google.com/view/lauferphysics/home), and are used with permission. A few were cropped or corrected for this world. The words, the problems and any mistakes in them are ours. For the full notes, blank versions to fill in and practice tests, go to that site.

The other diagrams were drawn for this world.
