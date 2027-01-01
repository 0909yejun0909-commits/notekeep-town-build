=== The Exam/How the Exam Works
Checked against the College Board's page for the **May 2027** exam (Thursday, May 6). The times and the number of questions are new this year, so older books are out of date.

| Section | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 42 | **85 min** | 50% |
| Free response | 4 | **95 min** | 50% |

A calculator is allowed throughout, and there's an equation sheet. You handwrite the free response.

## Where each unit is on the College Board's list

| Unit here | Theirs |
|---|---|
| 1 Thermodynamics | Unit 9 |
| 2 Electric force, field and potential | Unit 10 |
| 3 Circuits | Unit 11 |
| 4 Magnetism | Unit 12 |
| 5 Geometric optics | Unit 13 |
| 6 Waves and physical optics | Unit 14 |
| 7 Modern physics | Unit 15 |

They count about the same, each between 12 and 18% of the multiple choice. So there's no unit you can skip.

## The four free-response questions

| Type | What you do |
|---|---|
| **Mathematical routines** | Derive with symbols, calculate, explain |
| **Translation between representations** | Draw a diagram or graph, derive, and check that they agree |
| **Experimental design** | Plan an experiment, then graph data and use the line |
| **Qualitative/quantitative translation** | Predict in words, derive, then connect the two |

## Explaining without equations

Claim, evidence, reason. Use *because* and *so*, and name what stays the same.

> "Bulb $C$ gets brighter **because** taking out $B$ raises the total resistance, **so** the current through A drops and A takes less voltage, **leaving** more of the battery's voltage for $C$."

Never write "it". Name the thing: *the capacitor's charge*, *the gas's temperature*.
=== The Exam/How to Answer the Free Response
There are always the same four kinds of question. Here's what each one wants, with a small example.

## 1. Mathematical routines

> A gas expands at a steady pressure $P$ from $V$ to $3V$ while taking in heat $Q$. Derive its change in internal energy.

> [!answer]- The answer, with its points
> $\Delta U = Q + W$ **[1: a law from the sheet]**. $W = -P(3V - V) = -2PV$ **[1]**. So $\Delta U = Q - 2PV$ **[1: allowed letters only]**

## 2. Translation between representations

You draw (field lines, rays, a PV path), derive, then check that they agree.

> [!why] Why do they ask whether two answers "are consistent"?
> A physicist trusts a result when two different ways give the same thing. So point at *one feature* of each: "my ray diagram shows the image **farther** than the object, and my equation gives $d_i > d_o$."

## 3. Experimental design

What, with which tool, what's kept the same, several values. Then make a straight line and use its slope. See [[The Lab Question]].

## 4. Qualitative and quantitative

> A capacitor is charged and taken off its battery. The plates are then pulled apart to twice the distance. (a) Without equations, does its stored energy go up or down? (b) Derive the new energy in terms of the old one, $U$. (c) Connect the two.

> [!question] Try it first

> [!answer]- The answer, with its points
> **(a)** **Up.** The plates attract, so pulling them apart takes work, and that energy is stored **[2]**
> **(b)** $Q$ stays the same and $C$ halves. $U = \frac{Q^2}{2C}$, so it becomes **$2U$** **[2]**
> **(c)** $C$ is in the bottom of the fraction. Halving it doubles the energy, and the extra $U$ is the work I described **[1]**

> [!mistake] The same question, 0 points
> "(a) Down, because the charges are farther apart. (b) $U = \frac{1}{2}CV^2$, so half. (c) Both say down."

> [!answer]- What went wrong?
> $\frac{1}{2}CV^2$ is right, but $V$ **changed** too. Before you choose a formula, ask: *what stays the same?* Off the battery it's $Q$, so use the formula with $Q$ in it.

## Three questions to ask before you write

1. **What stays the same?** (charge, voltage, temperature, frequency)
2. **Which way does it point?** (field, force, current, image)
3. **Compared with what?** "Brighter" than *before*, or than *bulb B*? Say it.

**Time:** about 24 minutes each. If you can't do (a), make up a value, say so, and use it in (b).
=== The Exam/Formula Sheet
Everything here is printed on the sheet you get in the exam, checked against the [official one](https://apcentral.collegeboard.org/media/pdf/ap-physics-2-equations-sheet.pdf). (It repeats the whole Physics 1 page too.) The right column is ours: what each line *means*, and when to reach for it.

> [!why] Why study a sheet you're given?
> Because it has no labels saying which formula solves your problem. If you already know the sheet, you glance at it for a detail. If you don't, you lose ten minutes hunting. **Print it, and do every practice problem with it beside you.**

## Heat and gases

| Formula | What it says |
|---|---|
| $P = \frac{F_{\perp}}{A}$ | Pressure on a wall or piston |
| $K_{avg} = \frac{3}{2}k_BT = \frac{1}{2}mv_{rms}^2$ | Temperature *is* the average energy of a molecule |
| $PV = nRT = Nk_BT$ | $n$ moles or $N$ molecules, $T$ in kelvins |
| $U = \frac{3}{2}nRT$ | Internal energy depends **only** on $T$ |
| $W = -P\Delta V$ | Work done **on** the gas, at constant pressure |
| $\Delta U = Q + W$ | The first law. Expanding: $W$ is negative. |
| $Q = mc\Delta T$ | Warming something up |
| $\frac{Q}{\Delta t} = \frac{kA\Delta T}{L}$ | Heat through a wall |

## Charges and fields

| Formula | What it says |
|---|---|
| $|\vec{F}_E| = \frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2} = k\frac{|q_1q_2|}{r^2}$ | Size only. Find the direction with a sketch. |
| $\vec{E} = \frac{\vec{F}_E}{q}$, $|\vec{E}| = k\frac{|q|}{r^2}$ | Force for each coulomb, and the field of a point |
| $U_E = k\frac{q_1q_2}{r}$, $V = k\sum\frac{q_i}{r_i}$ | **Keep the signs**, no directions |
| $\Delta U_E = q\Delta V$ | For anything sped up by a voltage |
| $|\vec{E}| = \left|\frac{\Delta V}{\Delta r}\right|$ | Closer lines, stronger field |

## Circuits

| Formula | What it says |
|---|---|
| $C = \frac{Q}{\Delta V}$, $C = \kappa\varepsilon_0\frac{A}{d}$ | What it holds, and how it's built |
| $E_C = \frac{Q}{\kappa\varepsilon_0A}$, $U_C = \frac{1}{2}Q\Delta V$ | Field and energy inside |
| $I = \frac{\Delta q}{\Delta t}$, $R = \frac{\rho\ell}{A}$ | Long and thin means more resistance |
| $I = \frac{\Delta V}{R}$, $P = I\Delta V$ | Ohm, and power |
| $R_s = \sum R_i$, $\frac{1}{R_p} = \sum\frac{1}{R_i}$ | Resistors |
| $\frac{1}{C_s} = \sum\frac{1}{C_i}$, $C_p = \sum C_i$ | Capacitors: the other way round |
| $\tau = R_{eq}C_{eq}$ | After one $\tau$, 63% of the way |

## Magnetism

| Formula | What it says |
|---|---|
| $F_B = qvB\sin\theta$, $F_B = I\ell B\sin\theta$ | On a charge, and on a wire. Zero along the field. |
| $B = \frac{\mu_0I}{2\pi r}$ | Around a long wire |
| $\Phi_B = BA\cos\theta$ | $\theta$ is from the *normal* of the loop |
| $|\mathcal{E}| = \left|\frac{\Delta\Phi_B}{\Delta t}\right|$, $\mathcal{E} = B\ell v$ | A changing flux, and a moving bar |

## Waves and light

| Formula | What it says |
|---|---|
| $\lambda = \frac{v}{f}$, $n = \frac{c}{v}$ | $f$ never changes at a border |
| $n_1\sin\theta_1 = n_2\sin\theta_2$ | Angles from the normal |
| $\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}$, $|M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|$ | Lenses and mirrors |
| $\Delta D = m\lambda$ | Extra path of whole waves: bright |
| $d\left(\frac{y_{max}}{L}\right) \approx m\lambda$ | Two slits: **bright** places |

## Waves and light, continued

| Formula | What it says |
|---|---|
| $a\left(\frac{y_{min}}{L}\right) \approx m\lambda$ | One slit: **dark** places |
| $v_{string} = \sqrt{\frac{F_T}{m/\ell}}$ | Tighter or lighter is faster |
| $|f_{beat}| = |f_1 - f_2|$ | Beats |
| $y = A\cos\left(2\pi\frac{x}{\lambda}\right)$ | A snapshot of a wave |

## Modern physics

| Formula | What it says |
|---|---|
| $E = hf$, $\lambda = \frac{h}{p}$ | A photon's energy, a particle's wave |
| $K_{max} = hf - \phi$ | Photoelectric effect |
| $\lambda_{max} = \frac{b}{T}$, $P = A\sigma T^4$ | Hotter: bluer, and *much* brighter |
| $\Delta\lambda = \frac{h}{m_ec}(1 - \cos\theta)$ | A photon that bounced off an electron |
| $E = mc^2$ | Mass that's missing |
| $N = N_0e^{-\lambda t}$, $\lambda = \frac{\ln2}{t_{1/2}}$ | Decay |

## Constants worth recognizing

$hc = 1240$ eV·nm, $k = 9.0 \times 10^9$ N·m²/C², $e = 1.6 \times 10^{-19}$ C, $c = 3.0 \times 10^8$ m/s, $1$ u $= 931$ MeV/$c^2$. The rest are printed too.

## Not on the sheet, so learn it

- Radius of a circling charge: $r = \frac{mv}{qB}$
- Signs for lenses and mirrors: $f > 0$ if it converges, $s_i < 0$ if virtual
- Strings and open pipes: $\lambda = \frac{2L}{n}$. One closed end: $\lambda = \frac{4L}{n}$, $n$ odd.
- Thin films: count the flips (a flip going into *higher* $n$)
- The names: isothermal, adiabatic, isobaric, isochoric
- What an empty and a full capacitor do in a circuit
=== The Exam/The Lab Question
The trick is nearly always the same: **get a straight line**, then say what its slope means.

> [!question] Example 1
> You measure a gas's pressure at several volumes, at a steady temperature. What's straight?

> [!answer]- Check
> $P = nRT\left(\frac{1}{V}\right)$: plot **$P$ against $\frac{1}{V}$**, slope nRT

> [!question] Example 2
> You shine light into a plastic block at several angles. How do you get its $n$?

> [!answer]- Check
> $\sin\theta_{1} = n \sin\theta_{2}$: plot **$\sin\theta_{1}$ against $\sin\theta_{2}$**, slope $n$

> [!question] Example 3
> You measure the spacing of bright spots $x$ for several slit-to-screen distances $L$. How do you find $\lambda$?

> [!answer]- Check
> $x = \frac{\lambda}{d}L$: plot **$x$ against $L$**, slope $\frac{\lambda}{d}$. Then multiply by $d$.

> [!question] Example 4
> You measure $K_{\text{max}}$ for light of several frequencies. How do you find Planck's constant and $\varphi$?

> [!answer]- Check
> $K_{\text{max}} = hf - \varphi$: plot **$K_{\text{max}}$ against $f$**. Slope **$h$**, intercept **$-\varphi$**.

> [!question] Example 5
> You have wires of the same metal and length, but different thickness. How do you find the resistivity?

> [!answer]- Check
> $R = \frac{\rho L}{A}$: plot **$R$ against $\frac{1}{A}$**, slope ρL. Measure each diameter with a micrometer, and $R$ from $\frac{V}{I}$.

## Plan it so a stranger could do it

- What you measure, **with which tool**
- What you change, and what you keep the same
- **Several values, and several tries of each**
- One way to make the error smaller, and *why* it helps

A best-fit line goes *through the middle* of the points. For its slope, use two spots **on the line**, far apart, and give units.
=== The Exam/Quick Cards
Cover the right side and say it aloud. These also work as flashcards.

- **Ideal gas law:** $PV = nRT$
- **Average kinetic energy of a gas molecule:** $K_{\text{avg}} = \frac{3}{2}k_{\text{B}} T$
- **First law of thermodynamics:** $\Delta U = Q + W$
- **Work on a gas at a steady pressure:** $W = -P\Delta V$
- **Heat to warm something:** $Q = mc\Delta T$
- **Force between charges:** $F = \frac{kq_{1}q_{2}}{r^{2}}$
- **Field of a point charge:** $E = \frac{kq}{r^{2}}$
- **Potential of a point charge:** $V = \frac{kq}{r}$
- **Field between flat plates:** $E = \frac{V}{d}$
- **Capacitance of flat plates:** $C = \frac{\kappa\varepsilon_{0}A}{d}$
- **Energy in a capacitor:** $U = \frac{1}{2}CV^{2}$
- **Resistance of a wire:** $R = \frac{\rho L}{A}$
- **Power in a resistor:** $P =$ IV $= I^{2}R = \frac{V^{2}}{R}$
- **Force on a moving charge:** $F = qvB \sin\theta$
- **Field of a long wire:** $B = \frac{\mu_{0}I}{2\pi r}$
- **Faraday's law:** $\mathcal{E} = -N\left(\frac{\Delta\Phi}{\Delta t}\right)$
- **Emf of a sliding bar:** $\mathcal{E} = BLv$
- **Snell's law:** $n_{1} \sin\theta_{1} = n_{2} \sin\theta_{2}$
- **Lens and mirror equation:** $\frac{1}{f} = \frac{1}{d_{o}} + \frac{1}{d_{i}}$
- **Magnification:** $M = -\frac{d_{i}}{d_{o}}$
- **Any wave:** $v = f\lambda$
- **Two slits, bright:** $d \sin\theta= m\lambda$
- **Photon energy:** $E = hf = \frac{hc}{\lambda}$
- **Photoelectric effect:** $K_{\text{max}} = hf - \varphi$
- **Wavelength of a particle:** $\lambda= \frac{h}{p}$
- **Mass and energy:** $E = mc^{2}$
=== The Exam/Mixed Practice Test
Ten questions, 20 minutes. Do each on paper, then open it.

> [!question] 1.
> A gas is squeezed at a steady temperature. What are the signs of $W$, $Q$ and $\Delta U$?

> [!answer]- Check
> $W$ **+**, $\Delta U$ **$0$**, so $Q$ is **−**: heat flows out. (Unit 1)

> [!question] 2.
> Two charges are moved to 3 times the distance. What happens to the force, and to their potential energy?

> [!answer]- Check
> $F$: **a ninth**. $U$: **a third**. (Unit 2)

> [!question] 3.
> A capacitor stays connected to its battery while its plates move closer. What happens to its charge?

> [!answer]- Check
> $C$ grows and $V$ stays: $Q$ **grows**. (Unit 2)

> [!question] 4.
> Two identical bulbs in series, then in parallel, on the same battery. In which case is the total power greater, and how much?

> [!answer]- Check
> Series: $\frac{V^{2}}{2R}$. Parallel: $\frac{2V^{2}}{R}$. **Parallel, 4 times.** (Unit 3)

> [!question] 5.
> A loop is squashed to a smaller area in a steady field pointing into the page. Which way does the current flow?

> [!answer]- Check
> The inward flux shrinks, so the loop adds inward field: **clockwise**. (Unit 4)

> [!question] 6.
> Light goes from glass into water. Does it bend toward or away from the normal? ($n$: 1.5 and 1.33)

> [!answer]- Check
> **Away.** It speeds up. (Unit 5)

> [!question] 7.
> An image is upright and smaller. Which kinds of lens and mirror could have made it?

> [!answer]- Check
> A **diverging lens** or a **convex mirror**. (Unit 5)

> [!question] 8.
> You replace a two-slit card with a grating that has the same spacing. What changes?

> [!answer]- Check
> The bright lines are in the **same places**, but much **sharper and brighter**. (Unit 6)

> [!question] 9.
> Light just above the cutoff frequency hits a metal. The frequency is doubled. Does $K_{\text{max}}$ double?

> [!answer]- Check
> **No, far more than that.** It was nearly 0, and becomes about $\varphi$. (Unit 7)

> [!question] 10.
> A nucleus gives off a gamma ray. How do its mass number and charge change?

> [!answer]- Check
> **They don't.** It only loses energy. (Unit 7)

**Score:** 9 or 10, start on real free-response questions. 6 to 8, go back to the units beside your misses. Under 6, redo each unit's quiz first.
=== Unit 1 Thermodynamics/Notes 1, Gases and Temperature
**How to use these notes.** Fill in each gap on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours. On the College Board's list, this course is Units 9 to 15. Here it starts at 1.

> [!question] Warm up
> You leave a full balloon in a freezer overnight. What happens to it, and why?

> [!answer]- Check
> It **shrinks**. The air's molecules move slower and hit the walls less hard and less often.

## Gas is a crowd of bouncing balls

Picture billions of tiny balls flying around in a box. Two ideas explain nearly everything:

- **Temperature** is how much kinetic energy they have *on average*. Hotter means faster.
- **Pressure** is their hits on the walls, added up. Each hit is a tiny push, but there are so many that it feels steady.

Now change one thing. **More molecules:** more hits. **Hotter:** they hit harder *and* more often. **A bigger box:** longer flights between walls, so fewer hits. Put that together and you have $PV = nRT$, without memorizing anything.

> [!why] Why must you use kelvins?
> 0 K is where the molecules have no more energy to give. So 400 K is truly twice as much motion as 200 K. But 0 °C is just where water happens to freeze, so "twice as many degrees Celsius" means nothing.

> [!question] Fill in the gaps
> Temperature measures the average ______ of the molecules. Always use ______ , never °$C$, in gas laws.
> Gas pressure comes from molecules ______ the walls.

> [!answer]- Check
> **kinetic energy**: $K_{\text{avg}} = \frac{3}{2}k_{\text{B}} T$; **kelvins** (°$C + 273$); **hitting**

> [!key] Ideal gas law
> **$PV = nRT =$ Nk_B T**, with $P$ in Pa, $V$ in $m^{3}$, $T$ in $K$, $R = 8.31$

**Example 1 (worked).** A sealed, stiff tank of gas goes from 27 °C to 127 °C. How does its pressure change?

$V$ and $n$ don't change, so $P$ goes with $T$: $\frac{400}{300} =$ **$\frac{4}{3}$ as much**. *(Not $\frac{127}{27!}$)*

> [!question] Example 2
> A gas is squeezed to half its volume while its temperature doubles, in kelvins. What happens to its pressure?

> [!answer]- Check
> $P = \frac{nRT}{V}$: $\frac{2}{\dfrac{1}{2}} =$ **4 times**

> [!question] Example 3
> Helium and oxygen are at the same temperature. Compare their molecules' average kinetic energy, and speed.

> [!answer]- Check
> **The same** kinetic energy. Helium is lighter, so it's **faster**.

> [!question] Example 4. In words
> Use molecules to explain why squeezing a gas at a steady temperature raises its pressure.

> [!answer]- Check
> They move at the same speeds, but have **less distance to cross**, so they hit each part of the wall **more often**.

> [!why] Why are light molecules faster at the same temperature?
> The same temperature means the same average $\frac{1}{2}mv^{2}$. Smaller $m$, so $v$ must be bigger.

## Heat on the move

Why does heat go from hot to cold? Where they touch, fast molecules hit slow ones. In a collision, the fast one usually loses energy and the slow one gains it. That goes on until both sides have the same average, and then as much passes one way as the other.

> [!question] Fill in the gaps
> Through touching: ______ . Carried by a moving fluid: ______ . By light or infrared: ______ .

> [!answer]- Check
> **conduction**; **convection**; **radiation**

> [!key] Two equations
> Warming up: **$Q = mc\Delta T$**
> Through a wall: **$\frac{Q}{t} = \frac{kA\Delta T}{L}$** (thicker means slower)

> [!question] Example 5
> 0.20 kg of water at 80 °C is mixed with 0.30 kg at 20 °C. Find the final temperature.

> [!answer]- Check
> Heat lost $=$ heat gained: $0.2(80 - T) = 0.3(T - 20) \to22 = 0.5T \to$ **44 °C**

## More practice

> [!question] 1.
> A gas at 300 K and 1.0 atm is heated in a sealed can to 450 K. Find the pressure.

> [!answer]- Check
> Same volume: $\frac{450}{300} =$ **1.5 atm**. Use kelvins, always.

> [!question] 2.
> In two boxes at the same temperature are helium and neon. Which is the same for both?
> a) pressure
> b) average speed
> c) mass
> d) average kinetic energy

> [!answer]- Check
> **d) average kinetic energy.** Temperature *is* average kinetic energy. The lighter helium has to go faster to have as much.

> [!question] 3.
> A window is 2.0 m² and 4.0 mm thick, $k = 0.80$ W/(m·K), 20 °C inside and 0 °C outside. How much heat goes out each second?

> [!answer]- Check
> $\frac{0.80(2.0)(20)}{0.0040} =$ **8000 W**. (Really much less, since a thin layer of still air on each side also insulates.)
=== Unit 1 Thermodynamics/Notes 2, The Laws and PV Diagrams
> [!question] Warm up
> You pump up a bike tire, and the pump gets hot. Where did that energy come from?

> [!answer]- Check
> From **your work**. You pushed on the gas, and its molecules sped up.

A gas's inner energy is a bank account. There are only two ways to change it: **heat** (energy passed on by jostling molecules) and **work** (energy passed on by pushing a wall). Add them up, and that's the change.

> [!why] Why does pushing a piston in heat the gas?
> Molecules hit a wall that's coming *toward* them, and bounce off faster, like a tennis ball off a swinging racket. Pull the piston out, and they bounce off a wall that's running away, and lose speed. So a gas that expands on its own gets colder.

> [!key] First law: energy is kept
> **$\Delta U = Q + W$**
> $Q$ is heat *into* the gas. $W$ is work done *on* the gas. For an ideal gas (one kind of atom), $U = \frac{3}{2}nRT$.

> [!question] Fill in the gaps
> The gas expands: it pushes outward, so $W$ is ______ . It's squeezed: $W$ is ______ .
> $\Delta U$ depends only on the change in ______ .

> [!answer]- Check
> **negative**; **positive**; **temperature**

![[pv-diagram.svg|The area under the path is the work]]

**Why the work is the area.** Work is force times distance. The force on a piston is $P$ × area, and area × distance is the change in volume. So the work is $P \times\Delta V$: the height times the width of the graph.

| Process | What stays the same | So |
|---|---|---|
| Isobaric | $P$ | $W = -P\Delta V$ |
| Isochoric | $V$ | $W = 0$, $\Delta U = Q$ |
| Isothermal | $T$ | $\Delta U = 0$, $Q = -W$ |
| Adiabatic | no heat flows | $Q = 0$, $\Delta U = W$ |

**Example 1 (worked).** A gas at a steady $2.0 \times10^{5}$ Pa expands from 0.010 to 0.030 m³ while taking in 10,000 J of heat.

- $W = -2.0 \times10^{5}(0.020) = -4000$ J
- $\Delta U = 10{,}000 - 4000 =$ **$+6000$ J**: it gets hotter

> [!question] Example 2
> A gas goes around a closed loop on a $PV$ diagram, clockwise. What's $\Delta U$ for the whole loop? What does the area inside mean?

> [!answer]- Check
> **$0$**: it's back at the same temperature. The area is the **net work the gas does** each time around. That's an engine.

> [!question] Example 3
> A gas expands quickly in a spray can. Why does the can feel cold?

> [!answer]- Check
> There's no time for heat to flow: **adiabatic**. The gas does work, so its own energy drops, and so does $T$.

> [!question] Example 4
> A gas can go from state A to state $B$ by two different paths. Which of $Q$, $W$ and $\Delta U$ are the same for both?

> [!answer]- Check
> **Only $\Delta U$.** $Q$ and $W$ depend on the path.

## The second law

## Why time has a direction

Shake a box with 50 red balls on the left and 50 blue ones on the right. Soon they're mixed. Keep shaking, and they'll never sort themselves again. No law forbids it. It's just that there are a few ways to be sorted, and **astronomically many** ways to be mixed. Random shaking takes you to what's most common.

Energy is the same. There are far more ways to have it spread out than gathered in one place. Entropy counts those ways. That's all the second law is: things end up in the state that can happen in the most ways.

> [!key] Entropy
> Heat flows by itself from **hot to cold**. The total entropy of a closed system never goes **down**.
> No engine can turn *all* its heat into work.

> [!mistake] What's wrong?
> "Water freezes into neat ice, so its entropy goes down. That breaks the second law."

> [!answer]- Check
> The water's does go down, but the heat it gives off raises the *surroundings'* entropy by **more**. The total goes up.

## More practice

> [!question] 1.
> A gas takes in 500 J and does 200 J of work. How does its internal energy change?

> [!answer]- Check
> $500 - 200 =$ **+300 J**

> [!question] 2.
> A gas goes around a clockwise loop on a PV diagram and back to the start. For the loop,
> a) no heat goes in or out
> b) no work is done
> c) $\Delta U = 0$, and the gas does work equal to the area
> d) $\Delta U$ is the area

> [!answer]- Check
> **c) $\Delta U = 0$, and the gas does work equal to the area.** Same state, same temperature, so the same $U$. The net heat in became work.

> [!question] 3.
> At a constant $2.0 \times 10^5$ Pa, a gas grows from 0.010 to 0.025 m³. Find the work it does.

> [!answer]- Check
> $2.0 \times 10^5(0.015) =$ **3000 J**
=== Unit 1 Thermodynamics/Examples, Step by Step
Two warnings before you start: temperatures go in **kelvins**, and $W$ here is the work done **on** the gas, so it's *negative* when the gas expands.

## 1. Squeeze and heat

![[jl-gas-volume.jpg|Less room, more hits on the walls]]

> A gas at pressure $P$ is squeezed to half its volume, and its temperature is tripled (in kelvins). What's the new pressure?

- $\frac{PV}{T}$ stays the same: half the volume gives $\times2$, three times the temperature gives $\times3$
- **$6P$**. In molecules: they hit twice as often because there's less room, and harder and more often because they're faster.

## 2. Four ways to change a gas

![[jl-pv-paths.jpg|All four start from the same point]]

| Path | What stays the same | So |
|---|---|---|
| Isobaric | $P$ | $W = -P\Delta V$ |
| Isochoric | $V$ | $W = 0$, and $\Delta U = Q$ |
| Isothermal | $T$ | $\Delta U = 0$, and $Q = -W$ |
| Adiabatic | no heat flows | $Q = 0$, and $\Delta U = W$ |

> [!why] Why is the adiabatic curve steeper than the isothermal one?
> In both, the gas expands and pushes something, which costs energy. On the isothermal path, heat flows in to pay for it, so it stays warm. On the adiabatic path nobody pays, so the gas **cools**, and its pressure falls for *two* reasons.

## 3. Where does the heat go?

> At a steady $2.0 \times 10^5$ Pa, a gas grows from 0.010 to 0.030 m³ while taking in 10,000 J of heat. By how much does its internal energy change?

- $W = -P\Delta V = -(2.0 \times 10^5)(0.020) = -4000$ J
- $\Delta U = Q + W = 10000 - 4000 =$ **+6000 J**. It gets hotter.

## 4. Mixing

> 0.40 kg of water at 80 °C is poured into 0.60 kg at 30 °C. Where does it settle?

- Heat lost = heat gained: $0.40(80 - T) = 0.60(T - 30)$. The specific heat cancels.
- $32 + 18 = 1.00T \to$ **50 °C**
- **Check:** the halfway point is 55. There's more *cold* water, so it's a little under.

## 5. Heat through a window

> A window has an area of 1.5 m² and is 4.0 mm thick, with $k = 0.80$ W/(m·K). One side is 10 °C warmer. How much heat escapes each second?

- $\frac{Q}{t} = \frac{kA\Delta T}{L} = \frac{0.80(1.5)(10)}{0.0040} =$ **3000 W**

> [!question] Your turn
> Two panes with *air* between them ($k = 0.025$, 1.0 cm) replace it. Ignore the glass. How much now?

> [!answer]- Check
> $\frac{0.025(1.5)(10)}{0.010} =$ **38 W**, about eighty times less. That's why windows are double.
=== Unit 1 Thermodynamics/Practice
> [!question] 1.
> 2.0 mol of gas at 300 K fills 0.050 m³. Find its pressure.

> [!answer]- Check
> $\frac{2(8.31)(300)}{0.05} =$ **$1.0 \times10^{5}$ Pa**

> [!question] 2.
> Molecules' average speed doubles. What happens to the temperature in kelvins?

> [!answer]- Check
> $K$ goes with $v^{2}$: **4 times**

> [!question] 3.
> A gas takes in 500 J of heat and does 200 J of work. Find $\Delta U$.

> [!answer]- Check
> $W = -200$, so **$+300$ J**

> [!question] 4.
> A metal chair and a wooden chair are in the same cold room. Why does the metal one feel colder?

> [!answer]- Check
> They're at the *same* temperature, but metal **conducts heat** out of your hand faster.

> [!question] 5.
> A window is made twice as thick and twice as big. How does the heat loss change?

> [!answer]- Check
> $\frac{kA\Delta T}{L}$: **no change**

> [!question] 6.
> A gas expands to twice its volume, once at a steady pressure, once at a steady temperature. Which does more work?

> [!answer]- Check
> **Steady pressure.** At a steady temperature the pressure falls, so there's less area under the curve.

> [!question] 7. Explain
> Can you cool a kitchen by leaving the refrigerator's door open?

> [!answer]- Check
> **No.** It moves heat from inside to its back, and its motor adds more. The room gets **warmer**.
=== Unit 1 Thermodynamics/Quiz, 12 Points
**20 minutes. Notes closed.** Only count points for what's on your paper.

> [!question] 1. (6 points)
> A gas goes from A ($P = 3.0 \times10^{5}$ Pa, $V = 0.010$ m³) to $B$ ($3.0 \times10^{5}$ Pa, 0.020 m³), then to $C$ ($1.5 \times10^{5}$ Pa, 0.020 m³).
> (a) Find the work done on the gas from A to $C$. (b) Compare the temperatures at A and $C$. (c) Find $Q$ for the whole trip.

> [!answer]- Solutions
> (a) 1 point: $-P\Delta V$ from A to $B$. 1 point: 0 from $B$ to $C$. 1 point: **$-3000$ J**
> (b) 1 point: $PV$ is 3000 at both, so **the same temperature**
> (c) 1 point: $\Delta U = 0$. 1 point: **$+3000$ J**

> [!question] 2. (3 points)
> 0.10 kg of metal at 200 °C goes into 0.20 kg of water at 20 °C, ending at 25 °C. Find the metal's specific heat. (Water: 4200 J/(kg$\cdot K$))

> [!answer]- Solutions
> 1 point: heat gained $= 0.2(4200)(5) = 4200$ J. 1 point: $= 0.1c(175)$. 1 point: **240 J/(kg$\cdot K$)**

> [!question] 3. (3 points)
> Using molecules, explain why a gas gets hotter when a piston is pushed in quickly.

> [!answer]- Solutions
> 1 point: molecules hit a wall that's moving *toward* them. 1 point: they bounce off faster. 1 point: a higher average kinetic energy is a higher temperature

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** fill in the table of four processes from memory until it's automatic.
=== Unit 1 Thermodynamics/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Helium and argon are at the same temperature. Compare the *average kinetic energy* of their atoms.
   a) Argon's is bigger
   b) It depends on the pressure
   c) Helium's is bigger
   d) They're equal

> [!answer]- Check
> **d) They're equal.** That's what temperature measures. Helium's atoms are *faster*, because they're lighter.

2. A gas is heated from 27 °C to 327 °C in a closed steel tank. Its pressure
   a) becomes 12 times as big
   b) doubles
   c) becomes 4 times as big
   d) stays the same

> [!answer]- Check
> **b) doubles.** 300 K to 600 K. Always use kelvins.

3. A gas expands and pushes a piston out. The work done *on* the gas is
   a) equal to $Q$
   b) zero
   c) negative
   d) positive

> [!answer]- Check
> **c) negative.** The gas does work on the piston, so it loses that energy.

4. 500 J of heat goes into a gas, and it does 200 J of work on its surroundings. $\Delta U$ is
   a) $-300$ J
   b) $+200$ J
   c) $+300$ J
   d) $+700$ J

> [!answer]- Check
> **c) $+300$ J.** $\Delta U = Q + W = 500 - 200$.

5. In which process does the temperature stay the same?
   a) Isothermal
   b) Adiabatic
   c) Isochoric
   d) Isobaric

> [!answer]- Check
> **a) Isothermal.** So $\Delta U = 0$.

6. A gas is squeezed so fast that no heat can escape. Its temperature
   a) rises
   b) stays the same
   c) falls
   d) becomes zero

> [!answer]- Check
> **a) rises.** Work goes in and nothing goes out. A bicycle pump gets warm like this.

7. For a full cycle on a $PV$ diagram, which is always zero?
   a) $Q$
   b) $\Delta U$
   c) $W$
   d) The area inside

> [!answer]- Check
> **b) $\Delta U$.** It's back in its first state.

8. Two blocks touch. Heat flows
   a) from the one with more thermal energy
   b) from the bigger to the smaller
   c) both ways equally
   d) from the hotter to the colder

> [!answer]- Check
> **d) from the hotter to the colder.** Temperature decides, not the amount of energy. A match can heat a swimming pool.

9. A wall is made twice as thick. The heat lost each second
   a) stays the same
   b) becomes half
   c) doubles
   d) becomes a quarter

> [!answer]- Check
> **b) becomes half.** $\frac{kA\Delta T}{L}$.

10. 0.50 kg of water at 90 °C is mixed with 1.0 kg at 30 °C. The final temperature is
   a) 40 °C
   b) 50 °C
   c) 60 °C
   d) 70 °C

> [!answer]- Check
> **b) 50 °C.** $0.50(90 - T) = 1.0(T - 30)$.

## Free response, 8 points

One mole of an ideal gas goes around this cycle. A to B: the pressure stays at $2.0 \times 10^5$ Pa while the volume grows from 0.010 to 0.030 m³. B to C: the volume stays the same while the pressure falls to $1.0 \times 10^5$ Pa. C to A: a straight line back. (a) Sketch it. (b) At which point is the gas hottest? Justify. (c) Find the work done on the gas from A to B, and from C to A. (d) Find the net heat added in one full cycle.

## Solution

> [!answer]- Free response, scored
> **(a)** A right-angled triangle, with labeled axes and arrows **[1]**
> **(b)** **B** **[1]**: $T$ goes with $PV$, which is 2000 at A, 6000 at B and 3000 J at C **[1]**
> **(c)** A to B: $-(2.0 \times 10^5)(0.020) =$ **$-4000$ J** **[1]**. C to A: the average pressure is $1.5 \times 10^5$ Pa and the gas is squeezed **[1]**: **$+3000$ J** **[1]**
> **(d)** In total $W = -1000$ J, and $\Delta U = 0$ **[1]**, so $Q =$ **$+1000$ J** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 2 Electric Force, Field and Potential/Notes 1, Force and Field
> [!question] Warm up
> You shuffle across a carpet and touch a doorknob. Zap. What moved?

> [!answer]- Check
> **Electrons.** They rubbed off onto you, then jumped to the metal. Protons stay put.

## What charge does

There are two kinds of charge, and people named them + and −. Like charges push apart, and opposite ones pull together. How strongly depends on two things.

**How much charge.** Double one of them, and it's as if there were two of them, each pulling as before: double the force. So the force goes with $q_{1}$ *times* $q_{2}$.

**How far apart.** The influence of a charge spreads out in every direction. At distance $r$, it's spread over a sphere of area $4\pi r^{2}$. Go twice as far, and it's spread over four times the area, so there's a quarter as much at each point. Bring them **closer**, and it grows fast: half the distance, four times the force.

> [!why] Why talk about a "field" at all?
> How does a charge "know" that another is there, across empty space? The best answer is that every charge changes the space around itself. That change is the **field**. A second charge feels the field *where it is*. If you wiggle the first one, the news travels outward at the speed of light. So the field is real, not just a trick for calculating.

> [!question] Fill in the gaps
> Charge is never ______ or ______ , only moved. It comes in lumps of $e =$ ______ .
> Charging by touching gives the ______ sign. By induction, without touching: the ______ sign.

> [!answer]- Check
> **made**, **destroyed**; **$1.6 \times10^{-19} C$**; **same**; **opposite**

> [!key] Force and field
> **$F = \frac{kq_{1}q_{2}}{r^{2}}$**, with $k = 9.0 \times10^{9}$
> **$E = \frac{F}{q}$**
> Point charge: **$E = \frac{kq}{r^{2}}$**
> $E$ points away from + and toward −.

![[field-lines.svg|Closer lines mean a stronger field]]

**Example 1 (worked).** Two charges pull on each other with 12 N. One is doubled, and the distance is doubled too. Find the new force.

$12 \times\frac{2}{2^{2}} =$ **6.0 N**

> [!question] Example 2
> $+3.0$ μC and $-3.0$ μC are 0.30 m apart. Find the force, and the field midway between them.

> [!answer]- Check
> $F = 9 \times\frac{10^{9}(9 \times10^{-12})}{0.09} =$ **0.90 N**, pulling
> Midway, both fields point toward the −: $2 \times9 \times\frac{10^{9}(3 \times10^{-6})}{0.0225} =$ **$2.4 \times10^{6} \frac{N}{C}$**

> [!question] Example 3
> A charged comb picks up bits of neutral paper. How?

> [!answer]- Check
> **Polarization**: the paper's charges shift a little, so the opposite charge is nearer. The pull on it beats the push on the farther one.

> [!question] Example 4
> A proton and an electron are let go in the same field. Compare the forces on them, and their accelerations.

> [!answer]- Check
> **Equal sizes, opposite ways.** The electron's acceleration is about 1800 times bigger.

## More practice

> [!question] 1.
> Two 3.0 µC charges are 0.30 m apart. Find the force on each.

> [!answer]- Check
> $\frac{9.0 \times 10^9(3.0 \times 10^{-6})^2}{0.30^2} =$ **0.90 N**, pushing apart

> [!question] 2.
> Move them to 0.60 m, and the force is
> a) the same
> b) twice
> c) half
> d) one quarter

> [!answer]- Check
> **d) one quarter.** Twice the distance spreads it over 4 times the area.

> [!question] 3.
> +4 µC sits at $x = 0$ and +1 µC at $x = 0.30$ m. Where between them is the field zero?

> [!answer]- Check
> $\frac{4}{x^2} = \frac{1}{(0.30 - x)^2}$, so $x = 2(0.30 - x)$: **$x = 0.20$ m**, nearer the small one
=== Unit 2 Electric Force, Field and Potential/Notes 2, Energy and Potential
> [!question] Warm up
> On a hiking map, what does it mean when the height lines are close together?

> [!answer]- Check
> **Steep.** On a map of electric potential, close lines mean a **strong field**.

## Voltage is electrical height

A ball on a hill has energy because gravity could pull it down. A charge near another has energy because the field could push it away. Potential $V$ is like *height*: it belongs to the **place**, not to what you put there. Put a charge $q$ there, and its energy is $qV$, just as a mass $m$ at height $h$ has $mgh$.

Positive charges "roll downhill", toward lower $V$. Negative ones are odd: they roll *up*.

> [!why] Why is a 10,000 V shock from a carpet harmless, but 120 V from the wall can kill?
> Voltage is energy for **each coulomb**. The carpet gives you a few billionths of a coulomb, so the total is tiny. The wall keeps delivering, coulomb after coulomb. A high cliff isn't dangerous if only a grain of sand falls off it.

> [!key] Four formulas, two of a kind
> | | Force kind (arrow) | Energy kind (number) |
> |---|---|---|
> | Two charges | $F = \frac{kq_{1}q_{2}}{r^{2}}$ | $U = \frac{kq_{1}q_{2}}{r}$ |
> | One charge's effect | $E = \frac{kq}{r^{2}}$ | $V = \frac{kq}{r}$ |

> [!question] Fill in the gaps
> $U =$ ______ . Between flat plates, $V =$ ______ . Along an equipotential line, the field does ______ work. $E$ points from ______ $V$ to ______ $V$.

> [!answer]- Check
> **$qV$**; **Ed**; **no**; **high**; **low**

![[equipotentials.svg|Field lines cross the equipotentials at right angles]]

**Why field lines and equipotentials cross at right angles.** Along an equipotential, $V$ doesn't change, so the field does no work on you as you walk. If the field had any part *along* your path, it would. So it can't: it must point straight across.

**Example 1 (worked).** An electron goes from rest through 100 V. Find the energy it gains.

$q\Delta V = 1.6 \times10^{-19}(100) =$ **$1.6 \times10^{-17} J$**, or simply **100 eV**

> [!question] Example 2
> Two charges, $+q$ and $-q$. At the point midway between them, find $V$. Is $E$ zero there too?

> [!answer]- Check
> $V$: $\frac{kq}{r} - \frac{kq}{r} =$ **$0$**. But $E$ isn't: both fields point the **same way**, toward $-q$.

> [!question] Example 3
> Which way does a positive charge move when it's let go? A negative one?

> [!answer]- Check
> Positive: toward **lower** $V$. Negative: toward **higher** $V$. Both lose potential *energy*.

## Conductors and capacitors

## Why the field inside metal is zero

Metals have electrons that are free to wander. Suppose there *were* a field inside. It would push those electrons, and they'd move. They'd pile up on one side and leave the other side positive. That builds a field of its own, pointing the **other way**. They keep moving until the two cancel completely, which takes less than a billionth of a second. Then there's no reason left to move.

Extra charges all repel each other, so they get as far apart as they can: onto the **outside surface**.

> [!question] Fill in the gaps, for metal with charges at rest
> Inside, $E =$ ______ . Extra charge sits on the ______ . The whole piece is at ______ potential.

> [!answer]- Check
> **$0$**; **outside surface**; **one**

## What a capacitor is

Two metal plates, close but not touching. A battery pulls electrons off one and pushes them onto the other. They'd love to jump back, but there's a gap. So the charge waits: energy stored in the field between the plates.

- **Bigger plates:** more room for the charges to spread out, so they repel each other less. More charge fits for the same voltage.
- **Closer plates:** each + is nearer to a −, and that pull helps to hold it in place. More fits.
- **Something in between (a dielectric):** its molecules turn to face the plates and cancel part of the field. More fits.

> [!key] Capacitors
> **$C = \frac{Q}{V} = \frac{\kappa\varepsilon_{0}A}{d}$**
> **$U = \frac{1}{2}QV = \frac{1}{2}CV^{2}$**

> [!question] Example 4
> A capacitor is charged, then taken off its battery. Its plates are pulled apart to twice the distance. What happens to $C$, $Q$, $V$ and the energy?

> [!answer]- Check
> $C$ **halves**. $Q$ **stays**: it has nowhere to go. $V = \frac{Q}{C}$ **doubles**. The energy **doubles**, from your work pulling them apart.

> [!question] Example 5
> What would happen if the battery had stayed connected?

> [!answer]- Check
> $V$ stays, $C$ halves, so $Q$ **halves** and the energy **halves**.

## More practice

> [!question] 1.
> Find the potential 0.50 m from a +2.0 nC charge.

> [!answer]- Check
> $\frac{9.0 \times 10^9(2.0 \times 10^{-9})}{0.50} =$ **36 V**

> [!question] 2.
> A proton is let go in an electric field. It moves toward
> a) lower potential, and speeds up
> b) lower potential, and slows down
> c) higher potential, and speeds up
> d) it doesn't move

> [!answer]- Check
> **a) lower potential, and speeds up.** It's like a ball rolling downhill. An electron would roll *uphill*.

> [!question] 3.
> Two plates 2.0 cm apart have 100 V between them. Find the field, and the kinetic energy an electron gains going across.

> [!answer]- Check
> $\frac{100}{0.020} =$ **5000 V/m**. **100 eV**, or $1.6 \times 10^{-17}$ J
=== Unit 2 Electric Force, Field and Potential/Examples, Step by Step
For **forces and fields**, draw arrows first, and use the sizes of the charges without signs. For **potential and energy**, no arrows at all, but *keep* the signs.

## 1. Two charges

> $+4.0$ μC and $-2.0$ μC are 0.30 m apart. Find the force on each.

- $F = \frac{(9.0 \times 10^9)(4.0 \times 10^{-6})(2.0 \times 10^{-6})}{(0.30)^2} =$ **0.80 N**, pulling them together
- It's the **same** on both, though one charge is twice as big. That's the third law.

## 2. Where's the field zero?

> $+4Q$ and $+Q$ are 0.30 m apart. Where is the field zero?

- Between them the two fields point opposite ways, so somewhere they cancel
- At a distance $x$ from the big one: $\frac{4Q}{x^2} = \frac{Q}{(0.30 - x)^2}$. Take roots: $\frac{2}{x} = \frac{1}{0.30 - x}$
- **$x = 0.20$ m** from $+4Q$. Nearer to the *weak* one, which makes sense.

![[jl-dipole.png|Lines leave plus and end on minus. Close together means strong.]]

## 3. Reading a voltage map

![[jl-equipotential.jpg|Gray lines: the field. Yellow dashes: places with the same voltage.]]

> The plates are 0.20 m apart. (a) How strong is the field? (b) How much work must you do to move $+2.0$ μC from D to A? (c) And from A to B?

- (a) From 30 V to $-20$ V is 50 V: $E = \frac{50}{0.20} =$ **250 V/m**, downward
- (b) $W = q\Delta V = (2.0 \times 10^{-6})(20 - (-10)) =$ **$6.0 \times 10^{-5}$ J**
- (c) A and B are at the same voltage: **0**, however far apart

> [!why] Why is there no work along a yellow line?
> It's like walking around a hill at the same height. You get tired, but you gain nothing. The field pushes *across* that line, never along it.

## 4. Speeding up an electron

> An electron starts at rest and passes through 200 V. How fast is it?

- $qV = \frac{1}{2}mv^2 \to v = \sqrt{\frac{2(1.6 \times 10^{-19})(200)}{9.11 \times 10^{-31}}} =$ **$8.4 \times 10^6$ m/s**

## 5. A pointed conductor

![[jl-conductor.jpg|Where the metal curves most, the charges crowd]]

> [!question] Your turn
> (a) What's the field *inside* the metal? (b) Which end has the higher voltage? (c) Where would a spark jump first?

> [!answer]- Check
> (a) **Zero**. If it weren't, charges would move until it was. (b) **Neither**: the whole conductor is at one voltage. (c) At the **pointed end**. The charges are crowded there, so the field outside is strongest. That's how a lightning rod works.
=== Unit 2 Electric Force, Field and Potential/Practice
> [!question] 1.
> A small ball with $-4.0 \times10^{-6} C$ feels 0.020 N to the east. Find the field.

> [!answer]- Check
> $\frac{0.02}{4 \times10^{-6}} =$ **5000 N/C, west** (it's a negative charge)

> [!question] 2.
> Two identical metal balls with $+8$ μC and $-2$ μC touch and separate. What's on each?

> [!answer]- Check
> They share the total of $+6$: **$+3$ μC each**

> [!question] 3.
> Plates 0.010 m apart have 200 V between them. Find $E$, and the force on an electron.

> [!answer]- Check
> **20,000 V/m**, and **$3.2 \times10^{-15} N$**

> [!question] 4.
> How much energy does a 100 μF capacitor hold at 300 V?

> [!answer]- Check
> $\frac{1}{2}(10^{-4})(90{,}000) =$ **4.5 J**

> [!question] 5.
> Two equal positive charges. Where between them is $E = 0$? Is $V = 0$ there?

> [!answer]- Check
> **In the middle.** $V$ **isn't** zero: two positive numbers add.

> [!question] 6.
> An oil drop (mass $3.2 \times10^{-15}$ kg) floats still in a field of 100,000 N/C. How many extra electrons does it have?

> [!answer]- Check
> $q = \frac{mg}{E} = 3.2 \times10^{-19} C$: **2 electrons**

> [!question] 7. Explain
> Why are you safe in a metal car when lightning strikes it?

> [!answer]- Check
> The charge stays on the **outside**, and the field inside the metal box is zero.
=== Unit 2 Electric Force, Field and Potential/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> Charges of $+2q$ and $-q$ sit a distance $d$ apart on a line. (a) On which side of which charge can $E$ be zero? Explain without solving. (b) Find a place between them where $V = 0$.

> [!answer]- Solutions
> (a) 1 point: not between, because both fields point the same way. 1 point: **beyond the $-q$**. 1 point: there it's nearer to the smaller charge, so the two can balance
> (b) 1 point: $\frac{2kq}{x} = \frac{kq}{d - x}$. 1 point: **$x = \frac{2d}{3}$ from the $+2q$**

> [!question] 2. (4 points)
> A proton is let go at the + plate, 0.020 m from the − plate, with 500 V between them. (a) Find $E$. (b) Find the proton's energy when it arrives, in eV and in J.

> [!answer]- Solutions
> (a) 1 point: $\frac{V}{d}$. 1 point: **25,000 V/m**
> (b) 1 point: **500 eV**. 1 point: **$8.0 \times10^{-17} J$**

> [!question] 3. (3 points)
> A plastic slab slides into a charged capacitor that isn't connected. What happens to the charge, the voltage and the energy?

> [!answer]- Solutions
> 1 point: **$Q$ stays**. 1 point: $C$ grows, so **$V$ drops**. 1 point: **the energy drops**, because the field pulls the slab in

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** draw the table of four formulas from memory, and say which are arrows.
=== Unit 2 Electric Force, Field and Potential/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Two charges are moved 3 times as far apart. The force becomes
   a) $\frac{1}{9}$ as strong
   b) 3 times as strong
   c) 9 times as strong
   d) $\frac{1}{3}$ as strong

> [!answer]- Check
> **a) $\frac{1}{9}$ as strong.** $\frac{1}{r^2}$.

2. A charged rod is held near a neutral metal ball, without touching. The ball is
   a) repelled
   b) attracted
   c) attracted only if the rod is positive
   d) not affected

> [!answer]- Check
> **b) attracted.** Charges in it shift, and the opposite ones are nearer.

3. Metal balls with $+6$ and $-2$ μC are the same size. They touch and are pulled apart. Each now has
   a) 0
   b) $+4$ μC
   c) $+2$ μC
   d) $+3$ and $-1$ μC

> [!answer]- Check
> **c) $+2$ μC.** The total, $+4$, is shared equally.

4. Electric field lines
   a) show the path of every moving charge
   b) can cross
   c) start on positive charges and end on negative ones
   d) form closed loops

> [!answer]- Check
> **c) start on positive charges and end on negative ones.** Where lines are closer, the field is stronger.

5. Inside a charged metal ball, the field is
   a) pointing outward
   b) the same as at the surface
   c) zero
   d) strongest at the center

> [!answer]- Check
> **c) zero.** Otherwise the free charges would still be moving.

6. And the potential inside that ball is
   a) highest at the center
   b) lowest at the center
   c) the same as at the surface
   d) zero

> [!answer]- Check
> **c) the same as at the surface.** No field, so no change of voltage.

7. A $+2.0$ μC charge moves from 100 V to 40 V. Its electric potential energy
   a) stays the same
   b) rises by 120 μJ
   c) falls by 120 μJ
   d) falls by 60 μJ

> [!answer]- Check
> **c) falls by 120 μJ.** $q\Delta V = 2.0(-60)$.

8. An *electron* is let go in an electric field. It moves
   a) against the field, toward higher potential
   b) against the field, toward lower potential
   c) along an equipotential line
   d) along the field, toward lower potential

> [!answer]- Check
> **a) against the field, toward higher potential.** Negative charges do everything the other way round.

9. Plates 0.020 m apart have 100 V between them. The field is
   a) 2.0 V/m
   b) 50 V/m
   c) 200 V/m
   d) 5000 V/m

> [!answer]- Check
> **d) 5000 V/m.** $\frac{\Delta V}{d}$.

10. At the point midway between $+q$ and $-q$
   a) $V = 0$ but $E \ne 0$
   b) $E = 0$ but $V \ne 0$
   c) neither is zero
   d) both are zero

> [!answer]- Check
> **a) $V = 0$ but $E \ne 0$.** The voltages cancel. The two fields point the same way, so they add.

## Free response, 7 points

Two charges, each $+3.0$ μC, are fixed at $(0, 0.30)$ and $(0, -0.30)$ m. Point P is at $(0.40, 0)$. (a) Find the field at P, with its direction. (b) Find the potential at P. (c) A $-1.0$ μC charge is let go at P. Describe its motion in words.

## Solution

> [!answer]- Free response, scored
> **(a)** Each is 0.50 m away **[1]**, with a field of $\frac{(9.0 \times 10^9)(3.0 \times 10^{-6})}{0.25} = 1.08 \times 10^5$ N/C **[1]**. The vertical parts cancel **[1]**: $2(1.08 \times 10^5)(0.80) =$ **$1.7 \times 10^5$ N/C, away from the charges** ($+x$) **[1]**
> **(b)** $2\frac{(9.0 \times 10^9)(3.0 \times 10^{-6})}{0.50} =$ **$1.1 \times 10^5$ V** **[1]**
> **(c)** It's pulled toward the origin and speeds up **[1]**, passes it at top speed, slows on the other side, and turns around at $x = -0.40$ m. It swings back and forth **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 3 Circuits/Notes 1, Resistors
> [!question] Warm up
> In a loop with two bulbs, is there less current after the first bulb than before it?

> [!answer]- Check
> **No.** The same charge flows all the way around. What gets used is *energy*.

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
> $I =$ ______ . $V =$ ______ . $R$ of a wire $=$ ______ . $P =$ ______ .

> [!answer]- Check
> **$\frac{\Delta Q}{\Delta t}$**; **$IR$**; **$\frac{\rho L}{A}$**; **IV $= I^{2}R = \frac{V^{2}}{R}$**

| | Series | Parallel |
|---|---|---|
| The same for each | current | voltage |
| What adds up | voltages | currents |
| Total $R$ | $R_{1} + R_{2}$ | $\frac{1}{R} = \frac{1}{R_{1}} + \frac{1}{R_{2}}$ |

**Example 1 (worked).** 12 V across 2.0 Ω in series with (6.0 Ω and 3.0 Ω in parallel).

- The pair: $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$, so 2.0 Ω. Total 4.0 Ω.
- Battery's current: $\frac{12}{4} =$ **3.0 A**
- The pair gets $12 - 3(2) = 6.0$ V: **1.0 A** and **2.0 A**

> [!question] Example 2. In words
> You add another bulb in parallel. What happens to the battery's current, and to the other bulbs? (The battery is ideal.)

> [!answer]- Check
> The total resistance **drops**, so the battery gives **more** current. The others are **just as bright**: they still get the full voltage.

> [!question] Example 3
> Three identical bulbs: A is in series with $B$ and $C$, which are in parallel. Rank their brightness. Then $B$ burns out. What happens?

> [!answer]- Check
> **A, then $B$ and $C$ equally.** When $B$ burns out, the total resistance rises: **A dims**, and **$C$ gets brighter** (half the voltage now, instead of a third).

> [!question] Example 4. A real battery
> A 9.0 V battery with 0.50 Ω inside feeds 4.0 Ω. What's the voltage at its ends?

> [!answer]- Check
> $I = \frac{9}{4.5} = 2.0$ A $\to9 - 2(0.5) =$ **8.0 V**

> [!key] Kirchhoff's rules
> **Junction:** current in $=$ current out (charge is kept)
> **Loop:** the voltage changes add up to 0 (energy is kept)

## More practice

> [!question] 1.
> A 6 Ω and a 3 Ω resistor are in parallel, with a 4 Ω in series, on a 12 V battery. Find the current from the battery.

> [!answer]- Check
> Parallel part: 2 Ω. Total: 6 Ω. **2.0 A**

> [!question] 2.
> In that circuit, the current in the 3 Ω resistor is
> a) 0.67 A
> b) 1.3 A
> c) 2.0 A
> d) 4.0 A

> [!answer]- Check
> **b) 1.3 A.** The pair has $2.0(2) = 4$ V. $\frac{4}{3}$. It takes twice as much as the 6 Ω does.

> [!question] 3.
> Two equal bulbs are in series. One is taken out of its socket. What happens to the other? And if they're in parallel?

> [!answer]- Check
> In series the path is broken, so it **goes out**. In parallel it has its own path, so it **stays just as bright**.
=== Unit 3 Circuits/Notes 2, Capacitors in Circuits
> [!question] Warm up
> Why does a camera's flash take a few seconds to be ready again?

> [!answer]- Check
> Its **capacitor** is filling up through a resistor.

## Why it slows down as it fills

At first the plates are empty and nothing pushes back, so the current is only limited by $R$. But every charge that lands on the plate repels the next one. As it fills, the capacitor's own voltage grows and works *against* the battery. Less voltage is left to push current, so it fills more and more slowly. It never quite finishes.

- **Bigger $R$:** a thinner pipe, so filling takes longer
- **Bigger $C$:** a bigger tank, so it takes longer too

That's why the time constant is $R \times C$.

> [!key] The two moments
> Right after the switch closes, an *empty* capacitor acts like a **plain wire**.
> After a long time, a full one acts like a **break**.

![[rc-curves.svg|Quick at first, then slower and slower]]

> [!question] Fill in the gaps
> $\tau=$ ______ . After one $\tau$, it's ______ % full. A bigger $R$ makes it ______ .

> [!answer]- Check
> **$RC$**; **$63$**; **slower**

**Example 1 (worked).** A 12 V battery and 2.0 Ω feed a 4.0 Ω resistor and a capacitor, side by side. Find the battery's current at first, and at the end.

- First: the capacitor short-circuits the 4.0 Ω: $\frac{12}{2} =$ **6.0 A**
- End: no current in the capacitor: $\frac{12}{6} =$ **2.0 A**

> [!question] Example 2
> What's the capacitor's voltage at the end?

> [!answer]- Check
> The same as the 4.0 Ω's: $2(4) =$ **8.0 V**

## Capacitors together

> [!question] Fill in the gap
> They're the opposite of resistors: in ______ they simply add.

> [!answer]- Check
> **parallel**. In series, $\frac{1}{C} = \frac{1}{C_{1}} + \frac{1}{C_{2}}$.

> [!question] Example 3
> 3.0 μF and 6.0 μF are in series on 12 V. Find the charge on each, and the voltage of each.

> [!answer]- Check
> $C = 2.0$ μF, so **24 μC** on each: **8.0 V** and **4.0 V**

> [!mistake] What's wrong?
> "The capacitor is fully charged, so the most current flows through it."

> [!answer]- Check
> Full means it pushes back as hard as the battery: **no** current.

## More practice

> [!question] 1.
> Find the total capacitance of 6 µF and 3 µF in series, and in parallel.

> [!answer]- Check
> Series: $\frac{6(3)}{9} =$ **2 µF**. Parallel: **9 µF**. (The reverse of resistors.)

> [!question] 2.
> An empty capacitor is connected to a battery through a resistor. At the very first moment, the capacitor acts like
> a) a plain wire
> b) a second battery
> c) a big resistor
> d) a broken wire

> [!answer]- Check
> **a) a plain wire.** It has no charge, so no voltage. After a long time it's full, and acts like a break.

> [!question] 3.
> How much energy is in a 100 µF capacitor at 50 V?

> [!answer]- Check
> $\frac{1}{2}(100 \times 10^{-6})(50)^2 =$ **0.13 J**
=== Unit 3 Circuits/Examples, Step by Step
**In series, the current is the same. In parallel, the voltage is the same.** Nearly every circuit falls apart if you keep asking which one you've got.

## 1. Walk around the loop

![[jl-voltage-walk.jpg|Each label shows the current and the voltage left at that corner]]

> Follow the charge from the battery. Why does it have exactly 0 V left when it's back?

- Total resistance: $6 + 3 + 1 = 10$ Ω, so $I = \frac{30}{10} =$ **3 A everywhere**
- It loses $3(6) = 18$ V, then $3(3) = 9$ V, then $3(1) = 3$ V
- $30 - 18 - 9 - 3 = 0$. The battery lifts, the resistors spend, and it must come out even.

> [!mistake] "The current gets used up"
> No. 3 A goes in and 3 A comes out of each resistor. What's used up is the **voltage**, the energy that each charge carries.

## 2. Collapse it, then expand it

> A 24 V battery feeds 5.0 Ω, followed by 4.0 Ω and 12 Ω in parallel. Find every current.

- **Collapse:** $\frac{4.0(12)}{4.0 + 12} = 3.0$ Ω. In total 8.0 Ω, so the battery gives $\frac{24}{8.0} =$ **3.0 A**
- **Expand:** the 5.0 Ω uses 15 V, so 9.0 V is left for the pair
- $\frac{9.0}{4.0} =$ **2.25 A** and $\frac{9.0}{12} =$ **0.75 A**. Together 3.0. Good.

## 3. A real battery

![[jl-real-battery.jpg|A battery has a small resistance of its own inside]]

> A battery reads 9.0 V with nothing connected, and 7.5 V when it delivers 3.0 A. Find its inner resistance, and the resistor outside.

- Lost inside: 1.5 V. $r = \frac{1.5}{3.0} =$ **0.50 Ω**
- Outside: $R = \frac{7.5}{3.0} =$ **2.5 Ω**

## 4. Two batteries, two loops

![[jl-two-loops.jpg|Guess a direction for each current, and trust the math]]

> Find all three currents.

- **Node:** $I_2 + I_3 = I_1$
- **Loop 1:** $12 - 2.0I_2 - 4.0I_1 = 0$
- **Loop 2:** go through the 6 V battery, and *backward* through the middle branch: $6 - 1.0I_3 + 2.0I_2 - 12 = 0$
- Solve: **$I_1 = 1.7$ A**, **$I_2 = 2.6$ A**, **$I_3 = -0.86$ A**

> [!why] What does a negative current mean?
> Only that you guessed its direction wrong. It really flows the *other* way, **into** the 6 V battery, and charges it. You don't have to start again. The math has told you.

> [!question] Your turn
> A bulb is marked 60 W, 120 V. (a) What's its resistance? (b) Two of them are put in *series* on 120 V. How much power does each use?

> [!answer]- Check
> (a) $R = \frac{V^2}{P} = \frac{14400}{60} =$ **240 Ω**. (b) Each gets only 60 V: $\frac{60^2}{240} =$ **15 W**. Half the voltage is a *quarter* of the power.
=== Unit 3 Circuits/Practice
> [!question] 1.
> A 60 W bulb runs on 120 V. Find its current and resistance.

> [!answer]- Check
> **0.50 A** and **240 Ω**

> [!question] 2.
> A wire is replaced by one twice as long and twice as *wide* (in diameter). Compare the resistance.

> [!answer]- Check
> $\frac{\rho L}{A}$: $\frac{2}{4} =$ **half**

> [!question] 3.
> Three 6.0 Ω resistors: what's the smallest and the largest resistance you can make?

> [!answer]- Check
> All parallel: **2.0 Ω**. All series: **18 Ω**.

> [!question] 4.
> 10 V, 2.0 Ω, 3.0 Ω and 5.0 Ω in one loop. Find the voltage across the 3.0 Ω.

> [!answer]- Check
> $I = 1.0$ A $\to$ **3.0 V**

> [!question] 5.
> A 1.0 MΩ resistor and a 5.0 μF capacitor: find the time constant.

> [!answer]- Check
> **5.0 s**

> [!question] 6.
> How should you connect a voltmeter, and why must its resistance be large?

> [!answer]- Check
> In **parallel**. A large $R$ means hardly any current goes through it, so it doesn't change what it's measuring.

> [!question] 7. Explain
> Why do the lights dim for a moment when a big motor starts?

> [!answer]- Check
> The motor draws a large current. More voltage is lost in the supply's own wires $(Ir)$, so the lights get **less**.
=== Unit 3 Circuits/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (6 points)
> A 24 V battery feeds $R_{1} = 4.0$ Ω in series with a pair in parallel: $R_{2} = 12$ Ω and $R_{3} = 6.0$ Ω.
> (a) Find the battery's current. (b) Find the power in $R_{3}$. (c) $R_{2}$ is taken out. Does $R_{3}$ get brighter or dimmer? Explain.

> [!answer]- Solutions
> (a) 1 point: the pair is 4.0 Ω. 1 point: **3.0 A**
> (b) 1 point: the pair gets 12 V. 1 point: $\frac{144}{6} =$ **24 W**
> (c) 1 point: **brighter**. 1 point: the total resistance rises, so $R_{1}$ takes less voltage, leaving more for $R_{3}$

> [!question] 2. (3 points)
> An empty capacitor, a 100 Ω resistor and a 5.0 V battery are joined. Sketch the current against time, with its first value.

> [!answer]- Solutions
> 1 point: starts at **0.050 A**. 1 point: falls quickly, then slowly. 1 point: heads for 0

> [!question] 3. (3 points)
> How could you find a battery's inside resistance, with a voltmeter, an ammeter and several resistors?

> [!answer]- Solutions
> 1 point: measure $V$ at the battery's ends and I for each resistor. 1 point: $V = \mathcal{E} - Ir$, so plot $V$ against I. 1 point: **the slope is $-r$**

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** redraw ten circuits, and label every current and voltage before you calculate anything.
=== Unit 3 Circuits/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A wire is replaced by one twice as long and twice as thick across (diameter). Its resistance is
   a) a quarter
   b) half
   c) double
   d) the same

> [!answer]- Check
> **b) half.** Twice the length, but 4 times the area.

2. 3.0 Ω and 6.0 Ω are in parallel. Together they are
   a) 0.50 Ω
   b) 2.0 Ω
   c) 4.5 Ω
   d) 9.0 Ω

> [!answer]- Check
> **b) 2.0 Ω.** $\frac{3(6)}{3 + 6}$. Always less than the smaller one.

3. A bulb is added in *parallel* to another on a battery. The first bulb
   a) gets brighter
   b) stays as bright
   c) gets dimmer
   d) goes out

> [!answer]- Check
> **b) stays as bright.** It still has the whole battery's voltage.

4. Two different resistors are in *series*. Which uses more power?
   a) The first one the current reaches
   b) They use the same
   c) The bigger one
   d) The smaller one

> [!answer]- Check
> **c) The bigger one.** Same current, and $P = I^2R$.

5. And in *parallel*?
   a) They use the same
   b) The bigger one
   c) The one nearer the battery
   d) The smaller one

> [!answer]- Check
> **d) The smaller one.** Same voltage, and $P = \frac{V^2}{R}$.

6. A battery with $\mathcal{E} = 12$ V and $r = 1.0$ Ω feeds a 5.0 Ω resistor. The voltage across its ends is
   a) 2.0 V
   b) 10 V
   c) 11 V
   d) 12 V

> [!answer]- Check
> **b) 10 V.** $I = \frac{12}{6.0} = 2.0$ A, so 2.0 V is lost inside.

7. Kirchhoff's junction rule comes from the conservation of
   a) momentum
   b) energy
   c) charge
   d) voltage

> [!answer]- Check
> **c) charge.** What flows in must flow out. The *loop* rule is about energy.

8. An empty capacitor is connected to a battery through a resistor. *Just after* the switch closes, the capacitor acts like
   a) a wire
   b) a gap
   c) a battery
   d) a large resistor

> [!answer]- Check
> **a) a wire.** It has no voltage yet, so it doesn't hold anything back.

9. A long time later it acts like
   a) a wire
   b) nothing changes
   c) a gap
   d) a small resistor

> [!answer]- Check
> **c) a gap.** Full, so no more current flows.

10. 4.0 μF and 12 μF in series make
   a) 0.33 μF
   b) 3.0 μF
   c) 8.0 μF
   d) 16 μF

> [!answer]- Check
> **b) 3.0 μF.** Capacitors in series combine like resistors in parallel.

## Free response, 8 points

A 12 V ideal battery feeds $R_1 = 2.0$ Ω, followed by $R_2 = 6.0$ Ω and $R_3 = 3.0$ Ω in parallel. (a) Find the current through each. (b) Find the total power. (c) $R_3$ burns out, and becomes a gap. Does $R_2$ use more power, less or the same? Explain. (d) Instead, $R_3$ is replaced by an empty capacitor. Find the battery's current just after, and a long time after.

## Solution

> [!answer]- Free response, scored
> **(a)** $R_2$ and $R_3$ make 2.0 Ω **[1]**, so in total 4.0 Ω and $I_1 =$ **3.0 A** **[1]**. The pair has 6.0 V: **1.0 A** and **2.0 A** **[1]**
> **(b)** $12(3.0) =$ **36 W** **[1]**
> **(c)** **More** **[1]**. Now it gets $12\left(\frac{6.0}{8.0}\right) = 9.0$ V and not 6.0 **[1]**
> **(d)** Just after: the capacitor is a wire beside $R_2$, so $\frac{12}{2.0} =$ **6.0 A** **[1]**. Long after: a gap, so $\frac{12}{8.0} =$ **1.5 A** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 4 Magnetism/Notes 1, Magnetic Force and Field
> [!question] Warm up
> You cut a bar magnet in half. Do you get a north piece and a south piece?

> [!answer]- Check
> **No**: two smaller magnets, each with both poles. Nobody has ever found a pole by itself.

## What's special about magnetism

An electric field pushes on every charge, moving or not, along the field. A magnetic field is stranger. It ignores a charge at rest, and it pushes a moving one **sideways**, at a right angle both to its motion and to the field.

A push that's always sideways can't speed you up or slow you down. It only turns you. If it stays equally strong, you turn by the same amount every moment, and that's a **circle**.

> [!why] Where does magnetism come from?
> From **moving charge**. A current in a wire is charge moving. In a bar magnet, each electron acts like a tiny loop of current. In most materials these point every way and cancel out. In iron, whole regions line up, and you get a magnet. That's also why you can't cut out a single pole: every loop has two faces.

> [!key] Force
> Moving charge: **$F = qvB \sin\theta$**
> Wire: **$F = ILB \sin\theta$**
> No force on a charge at rest, or one moving *along* the field.

![[right-hand.svg|Fingers along v, curl toward B, thumb gives F. Flip it for a negative charge.]]

> [!question] Fill in the gap
> The force is always at a right angle to the motion, so it does no ______ . It bends paths, but never changes a charge's ______ .

> [!answer]- Check
> **work**; **speed**

**Example 1 (worked).** A proton moves east in a field pointing north. Which way is the force?

Fingers east, curl to north, thumb **up**, out of the ground.

> [!question] Example 2
> Now an electron moves east in the same field.

> [!answer]- Check
> The opposite: **down**

> [!question] Example 3
> A charge moving at a right angle to $B$ goes in a circle. Find its radius. What if it goes twice as fast?

> [!answer]- Check
> $qvB = \frac{mv^{2}}{r} \to$ **$r = \frac{mv}{qB}$**. Twice as fast: **twice the radius**, but the same time for each lap.

## Currents make fields

> [!key] A long straight wire
> **$B = \frac{\mu_{0}I}{2\pi r}$**, in circles around it. Thumb along the current, and your fingers curl the way $B$ goes. $(\mu_{0} = 4\pi\times10^{-7})$

> [!question] Example 4
> Find $B$ at 0.10 m from a wire with 20 A.

> [!answer]- Check
> $4\pi\times\frac{10^{-7}(20)}{2\pi(0.1)} =$ **$4.0 \times10^{-5} T$**, about as strong as the Earth's

> [!why] Why does the field fall off as $\frac{1}{r}$ here, not $\frac{1}{r^{2}}$?
> A point's influence spreads over a *sphere*, whose area grows with $r^{2}$. A long wire's spreads only outward from a line, over a *cylinder*, whose area grows with $r$. So it thins out more slowly.

> [!question] Example 5
> Two parallel wires carry currents the same way. Do they pull together or push apart?

> [!answer]- Check
> **Pull together.** One's field crosses the other, and the right-hand rule gives a force toward the first.

> [!question] Example 6. Which materials?
> Iron sticks to a magnet and stays a little magnetic. Why?

> [!answer]- Check
> It's **ferromagnetic**: it has small regions (domains) that line up with the field, and some stay lined up.

## More practice

> [!question] 1.
> A proton goes east at $2.0 \times 10^6$ m/s, in a field of 0.50 T pointing north. Find the force.

> [!answer]- Check
> $1.6 \times 10^{-19}(2.0 \times 10^6)(0.50) =$ **$1.6 \times 10^{-13}$ N**. East × north: **up**, out of the ground.

> [!question] 2.
> A charge moves in a circle in a magnetic field. The field changes its
> a) speed, but not its direction
> b) speed and direction
> c) mass
> d) direction, but not its speed

> [!answer]- Check
> **d) direction, but not its speed.** The force is always at right angles to the motion, so it does no work.

> [!question] 3.
> Find the field 5.0 cm from a long wire carrying 10 A.

> [!answer]- Check
> $\frac{4\pi \times 10^{-7}(10)}{2\pi(0.050)} =$ **$4.0 \times 10^{-5}$ T**, about as strong as Earth's
=== Unit 4 Magnetism/Notes 2, Induction
> [!question] Warm up
> A magnet sits still inside a coil. How much current flows?

> [!answer]- Check
> **None.** Something has to be *changing*.

## Why a changing field makes a current

Move a wire through a magnetic field. The charges in it are moving, so the field pushes them sideways: *along the wire*. That's a current, with no battery.

Now keep the wire still and move the magnet instead. It must come out the same, because it's only a matter of who you say is moving. But now the charges are at rest, so what pushes them? The answer changed physics: **a changing magnetic field creates an electric field**.

What counts is the *change in flux*: how many field lines go through the loop, and how fast that number changes. A strong field that just sits there does nothing.

> [!why] Why must the induced current fight the change?
> Suppose it *helped*. You'd nudge a magnet toward a loop, the current would pull it in faster, which would make more current, and so on: free energy forever. Nature doesn't do that. So the current pushes **back**, and the work you do against that push is where the electrical energy comes from.

> [!key] Faraday's law
> Flux: **$\Phi= BA \cos\theta$**
> Induced emf: **$\mathcal{E} = -N\left(\frac{\Delta\Phi}{\Delta t}\right)$**
> Sliding bar: **$\mathcal{E} = BLv$**

> [!question] Fill in the gaps
> You can change the flux by changing the ______ , the ______ or the ______ .
> Lenz's law: the induced current fights the ______ .

> [!answer]- Check
> **field**, **area**, **angle**; **change** in flux

![[lenz.svg|The loop fights the change, not the field]]

> [!key] Lenz in three steps
> 1. Which way does the flux go, and is it growing or shrinking?
> 2. Growing: the loop makes a field the *opposite* way. Shrinking: the *same* way.
> 3. Thumb along the loop's field, and your fingers show the current

**Example 1 (worked).** A magnet's north pole moves down toward a flat loop. Seen from above, which way does the current flow?

- The flux is downward, and growing
- So the loop's field points **up**
- Thumb up: **counterclockwise**

> [!question] Example 2
> And when the magnet is pulled away again?

> [!answer]- Check
> Downward and shrinking, so the loop's field points down: **clockwise**

> [!question] Example 3
> A 50-turn coil of area 0.010 m² faces a field that drops from 0.40 T to 0 in 0.10 s. Find the emf.

> [!answer]- Check
> $\frac{50(0.010)(0.40)}{0.10} =$ **2.0 V**

> [!question] Example 4
> A square loop moves steadily into a field, across it, and out. When does a current flow? Which way is the force on it?

> [!answer]- Check
> Only **going in** and **coming out**. The force is **backward both times**.

> [!question] Example 5
> A magnet falls slowly through a copper pipe, though copper isn't magnetic. Why?

> [!answer]- Check
> The moving magnet changes the flux in the copper, making currents whose field **pushes back**. Its energy turns into heat.

## More practice

> [!question] 1.
> The flux through a 50-turn coil goes from 0.020 to 0 Wb in 0.10 s. Find the average emf.

> [!answer]- Check
> $50 \cdot \frac{0.020}{0.10} =$ **10 V**

> [!question] 2.
> A north pole moves toward a loop. The current in the loop makes
> a) a field that helps it move closer
> b) a south pole facing the magnet
> c) no field
> d) a north pole facing the magnet

> [!answer]- Check
> **d) a north pole facing the magnet.** The loop fights the change (Lenz). If it helped, you'd get energy from nothing.

> [!question] 3.
> A 0.40 m rod slides at 3.0 m/s across a 0.50 T field, on rails joined by 2.0 Ω. Find the current.

> [!answer]- Check
> $\varepsilon = 0.50(0.40)(3.0) = 0.60$ V: **0.30 A**
=== Unit 4 Magnetism/Examples, Step by Step
In every problem do the **direction with your hand** first, and the size with a formula after.

![[jl-hand.jpg|Thumb: velocity. Fingers: field. The force comes out of your palm. For a negative charge, turn it around.]]

## 1. A proton in a field

> A proton at $2.0 \times 10^6$ m/s enters a field of 0.050 T at a right angle. Find the force, and the radius of its circle.

- $F = qvB = (1.6 \times 10^{-19})(2.0 \times 10^6)(0.050) =$ **$1.6 \times 10^{-14}$ N**
- $qvB = \frac{mv^2}{r} \to r = \frac{mv}{qB} = \frac{(1.67 \times 10^{-27})(2.0 \times 10^6)}{(1.6 \times 10^{-19})(0.050)} =$ **0.42 m**

> [!why] Why a circle, and why at a steady speed?
> The force is always *across* the motion. It turns the proton but never pushes it forward or back, so it does no work, and the speed can't change.

## 2. Between two wires

![[jl-two-wires.jpg|Dots come out of the page, crosses go in]]

> P is 0.10 m from each wire. Find the field there. ($\frac{\mu_0}{2\pi} = 2.0 \times 10^{-7}$)

- Top wire: $\frac{(2.0 \times 10^{-7})(1)}{0.10} = 2.0 \times 10^{-6}$ T, **into** the page below it
- Bottom wire: $4.0 \times 10^{-6}$ T, also **into** the page above it
- Same direction, so add: **$6.0 \times 10^{-6}$ T, into the page**

> [!question] Quick change
> The bottom current is turned around. Now what?

> [!answer]- Check
> Its field at P now comes *out*: $4.0 - 2.0 =$ **$2.0 \times 10^{-6}$ T, out of the page**

## 3. Wires that push

![[jl-wires-push.jpg|Opposite currents push apart]]

> Two wires 0.050 m apart carry 10 A and 20 A in opposite directions. What's the force on each meter?

- $\frac{F}{L} = \frac{\mu_0I_1I_2}{2\pi d} = \frac{(2.0 \times 10^{-7})(10)(20)}{0.050} =$ **$8.0 \times 10^{-4}$ N**, apart
- The same on both, although the currents differ

## 4. A changing field

> A coil has 100 turns, an area of 0.020 m² and 8.0 Ω. The field through it grows from 0 to 0.30 T in 0.15 s. Find the current.

- One turn: $\Delta\Phi = 0.30(0.020) = 0.0060$ Wb
- $\mathcal{E} = 100\left(\frac{0.0060}{0.15}\right) = 4.0$ V, so $I = \frac{4.0}{8.0} =$ **0.50 A**

![[jl-lenz.jpg|Coming closer, the ring pushes back. Leaving, it tries to hold on.]]

> [!why] Why does the ring always fight the change?
> Suppose it helped. Then a small push would make a current that pulls the magnet in faster, which makes more current, forever: free energy. Nature doesn't do that. *You* have to do work against the ring, and that work becomes the electrical energy.

> [!question] Your turn
> A 0.50 m rod slides at 4.0 m/s along rails, across a 0.50 T field. The rails are joined by 2.0 Ω. Find the current, and the force you need to keep it moving.

> [!answer]- Check
> $\mathcal{E} = BLv = 1.0$ V, so **0.50 A**. $F = BIL =$ **0.13 N**. Check the power: you put in $Fv = 0.50$ W, and the resistor uses $I^2R = 0.50$ W.
=== Unit 4 Magnetism/Practice
> [!question] 1.
> A 2.0 m wire with 3.0 A lies at a right angle to 0.50 T. Find the force.

> [!answer]- Check
> **3.0 N**

> [!question] 2.
> An alpha particle (charge $2e$, mass 4 units) and a proton enter a field at the same speed. Compare their circles.

> [!answer]- Check
> $\frac{mv}{qB}$: $\frac{4}{2} =$ **twice as big** for the alpha

> [!question] 3.
> You move to 3 times the distance from a long wire. What happens to $B$?

> [!answer]- Check
> **A third**

> [!question] 4.
> A charge goes straight through crossed fields $E$ and $B$. Find its speed.

> [!answer]- Check
> $qE = qvB \to$ **$v = \frac{E}{B}$**

> [!question] 5.
> A 0.30 m bar moves at 4.0 m/s through 0.50 T, on rails with a 2.0 Ω resistor. Find the current.

> [!answer]- Check
> $\mathcal{E} = 0.60$ V $\to$ **0.30 A**

> [!question] 6.
> How hard must you pull that bar to keep it at a steady speed?

> [!answer]- Check
> $ILB = 0.3(0.3)(0.5) =$ **0.045 N**

> [!question] 7. Explain
> How does a power station make electricity?

> [!answer]- Check
> Something (steam, water, wind) turns coils in a magnetic field. The **angle** keeps changing, so the flux does, and that makes an emf.
=== Unit 4 Magnetism/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> An electron enters a field $B$ pointing *into* the page, moving to the right.
> (a) Which way is the force at that moment? (b) Describe its path. (c) What happens to its kinetic energy? Explain.

> [!answer]- Solutions
> (a) 1 point: a positive charge would go up. 1 point: so the electron goes **down**
> (b) 1 point: **a circle, clockwise**
> (c) 1 point: **it doesn't change**. 1 point: the force is always at a right angle to the motion, so it does no work

> [!question] 2. (4 points)
> The field through a 0.020 m² loop ($R = 0.10$ Ω) points out of the page, and grows from 0.10 T to 0.60 T in 0.50 s. Find the current, and which way it flows.

> [!answer]- Solutions
> 1 point: $\mathcal{E} = \frac{0.02(0.5)}{0.5}$. 1 point: 0.020 V $\to$ **0.20 A**. 1 point: the loop's own field points in. 1 point: **clockwise**

> [!question] 3. (3 points)
> Two long wires carry equal currents in *opposite* directions. Where is the field strongest: midway between them, or outside? Explain.

> [!answer]- Solutions
> 1 point: **midway**. 1 point: there both fields point the same way and add. 1 point: outside they point opposite ways, and partly cancel

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** do Lenz's three steps out loud for ten sketches.
=== Unit 4 Magnetism/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A charge moves *along* a magnetic field line. The force on it is
   a) $qvB$, backward
   b) $qvB$, forward
   c) zero
   d) $qvB$, sideways

> [!answer]- Check
> **c) zero.** $\sin0 = 0$.

2. A magnetic force can change a charge's
   a) speed, but not its direction
   b) speed and direction
   c) mass
   d) direction, but not its speed

> [!answer]- Check
> **d) direction, but not its speed.** It's always across the motion, so it does no work.

3. A proton circles in a magnetic field. It's given twice the speed. The radius
   a) stays the same
   b) becomes half
   c) becomes 4 times as big
   d) doubles

> [!answer]- Check
> **d) doubles.** $r = \frac{mv}{qB}$.

4. A positive charge moves right, and the field points into the page. The force is
   a) left
   b) down
   c) out of the page
   d) up

> [!answer]- Check
> **d) up.** Right hand: fingers into the page, thumb right, palm up.

5. Two parallel wires carry current in the same direction. They
   a) don't affect each other
   b) attract
   c) turn to face each other
   d) repel

> [!answer]- Check
> **b) attract.** Like *currents* attract, unlike like charges.

6. You go twice as far from a long wire. Its field becomes
   a) a quarter
   b) double
   c) half
   d) the same

> [!answer]- Check
> **c) half.** $\frac{\mu_0I}{2\pi r}$, not $r^2$.

7. In which case is *no* current induced in a loop?
   a) It turns in a field
   b) It moves inside a perfectly even field
   c) A magnet is pushed into it
   d) It's pulled out of a field

> [!answer]- Check
> **b) It moves inside a perfectly even field.** The flux has to *change*.

8. A magnet's north pole moves *toward* a loop. The side of the loop that faces it becomes
   a) first north, then south
   b) neither
   c) a south pole
   d) a north pole

> [!answer]- Check
> **d) a north pole.** It pushes back. That's Lenz.

9. A 0.20 m² loop with 50 turns is in a 0.30 T field that disappears in 0.10 s. The average emf is
   a) 0.60 V
   b) 3.0 V
   c) 6.0 V
   d) 30 V

> [!answer]- Check
> **d) 30 V.** $50\left(\frac{0.30(0.20)}{0.10}\right)$.

10. A 0.40 m rod moves at 5.0 m/s across a 0.20 T field. The emf is
   a) 0.040 V
   b) 0.40 V
   c) 2.0 V
   d) 4.0 V

> [!answer]- Check
> **b) 0.40 V.** $B\ell v$.

## Free response, 8 points

A square wire loop, 0.20 m on a side with 0.50 Ω, is pulled to the right at a steady 3.0 m/s. It leaves a region with a field of 0.40 T into the page. (a) Find the emf while it's leaving. (b) Find the current, and its direction. Explain. (c) Which force must you pull with? (d) Show that the power you put in equals the heat in the wire. (e) What's the current when the loop is completely *inside* the field? Why?

## Solution

> [!answer]- Free response, scored
> **(a)** $0.40(0.20)(3.0) =$ **0.24 V** **[1]**
> **(b)** **0.48 A** **[1]**, **clockwise** **[1]**: the flux into the page is shrinking, so the loop makes more of it **[1]**
> **(c)** $BI\ell = 0.40(0.48)(0.20) =$ **0.038 N** **[1]**, to the right
> **(d)** $Fv = 0.115$ W, and $I^2R = 0.115$ W **[1]**
> **(e)** **0** **[1]**. It moves, but its flux doesn't change **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 5 Geometric Optics/Notes 1, Reflection and Refraction
> [!question] Warm up
> A straw in a glass of water looks bent. What's really bending?

> [!answer]- Check
> **The light**, as it leaves the water. The straw's fine.

## Why light bends

Picture a marching band walking at an angle from a road onto mud. The marchers on one side reach the mud first and slow down, while the other side is still on the road, going fast. So the whole row **swings around**. Light does the same when one side of its wave enters glass before the other.

- Going into something *slower*, the row swings **toward** the normal
- Coming out into something *faster*, it swings **away**
- Marching straight at the edge, everyone slows down together, and there's no turn

> [!why] Why is light slower in glass?
> The light wave makes the glass's electrons wiggle. They send out little waves of their own, and all of them added together make a wave whose peaks travel more slowly than in empty space.

> [!question] Fill in the gaps
> Mirrors: the angle in ______ the angle out, both measured from the ______ .
> Light in glass is ______ than in a vacuum: $n =$ ______ .

> [!answer]- Check
> **equals**; **normal** (the line straight out of the surface); **slower**; **$\frac{c}{v}$**

> [!key] Snell's law
> **$n_{1} \sin\theta_{1} = n_{2} \sin\theta_{2}$**
> Into a *slower* material (bigger $n$), light bends **toward** the normal. Into a faster one, away.

![[refraction.svg|Bending toward the normal, and total internal reflection]]

**Example 1 (worked).** Light goes from air into glass $(n = 1.5)$ at $30^{\circ}$. Find the angle inside.

$\sin\theta_{2} = \frac{\sin30^{\circ}}{1.5} = 0.333 \to$ **$19^{\circ}$**

> [!question] Example 2
> When light enters glass, which change: its speed, its wavelength, its frequency?

> [!answer]- Check
> Speed and wavelength get **smaller**. Frequency **doesn't change**, since the waves arrive as often as they leave.

## Total internal reflection

Going from glass to air, light bends away from the normal. Make the angle bigger, and the ray outside comes closer and closer to the surface. At one angle it just skims along it. Beyond that there's *nowhere left to bend to*. So none gets out, and all of it is reflected.

> [!question] Example 3
> Light inside glass $(n = 1.5)$ hits the surface with air. At which angle does it stop getting out?

> [!hint]- The limit
> The light outside would be at $90^{\circ}$.

> [!answer]- Check
> $1.5 \sin\theta= 1 \to$ **$42^{\circ}$**. Any bigger, and it's *all* reflected. This is how optical fibers work.

> [!question] Example 4
> Can this happen when light goes from air into glass?

> [!answer]- Check
> **No.** Only from a slower material (bigger $n$) into a faster one.

> [!question] Example 5
> A fish looks closer to the surface than it is. Why?

> [!answer]- Check
> Its light bends **away** from the normal on leaving the water. Your eye traces the rays straight back, to a place that's too shallow.

## More practice

> [!question] 1.
> Light goes from air into glass ($n = 1.5$) at 40° from the normal. Find the angle inside.

> [!answer]- Check
> $\sin\theta = \frac{\sin40°}{1.5} = 0.429$: **25°**

> [!question] 2.
> A diver looks up at more than the critical angle. The diver sees
> a) the sky
> b) the bottom of the pond, reflected
> c) the sun
> d) nothing at all

> [!answer]- Check
> **b) the bottom of the pond, reflected.** Past about 49° in water, all the light is reflected. The sky fits into a circle overhead.

> [!question] 3.
> How fast is light in a diamond, $n = 2.4$?

> [!answer]- Check
> $\frac{3.0 \times 10^8}{2.4} =$ **$1.3 \times 10^8$ m/s**
=== Unit 5 Geometric Optics/Notes 2, Lenses and Mirrors
> [!question] Warm up
> You use a magnifying glass to burn a leaf with sunlight. What's special about that distance?

> [!answer]- Check
> It's the **focal length**: rays from far away meet there.

## How a lens makes a picture

Every point of a candle sends light in all directions. A screen in front of it is just evenly lit, because light from every point lands everywhere. A lens fixes that. It's thick in the middle and thin at the edge, so it bends the outer rays more and the middle ones not at all. If the shape is right, all the light that left **one point** meets again at **one point**. Do that for every point, and you have an image.

A **real** image is a place where light really meets, so you can catch it on paper. A **virtual** one is where the light only *seems* to come from. Your eye traces the rays straight back, as it always does, and there's nothing there.

> [!key] One equation for lenses *and* mirrors
> **$\frac{1}{f} = \frac{1}{d_{o}} + \frac{1}{d_{i}}$**
> **$M = \frac{h_{i}}{h_{o}} = -\frac{d_{i}}{d_{o}}$**

> [!question] Fill in the signs
> Converging lens or concave mirror: $f$ is ______ . Diverging lens or convex mirror: $f$ is ______ .
> $d_{i}$ positive: the image is ______ and upside down. Negative: ______ and upright.

> [!answer]- Check
> **+**; **−**; **real** (light really goes there); **virtual**

![[lens-rays.svg|Three rays that always work. Two are enough.]]

> [!key] The three rays (converging lens)
> 1. Parallel to the axis, then through the far focus
> 2. Straight through the middle
> 3. Through the near focus, then parallel

**Example 1 (worked).** An object is 30 cm from a converging lens with $f = 10$ cm.

- $\frac{1}{d_{i}} = \frac{1}{10} - \frac{1}{30} = \frac{2}{30} \to d_{i} =$ **15 cm**: real, on the far side
- $M = -\frac{15}{30} =$ **$-\frac{1}{2}$**: upside down, half as tall

> [!question] Example 2
> The object moves to 5.0 cm from the same lens. Where's the image, and what's it like?

> [!answer]- Check
> $\frac{1}{d_{i}} = \frac{1}{10} - \frac{1}{5} = -\frac{1}{10} \to$ **$-10$ cm**: virtual, upright. $M = +2$: **twice as big**. That's a magnifying glass.

> [!question] Example 3
> A diverging lens has $f = -20$ cm, and the object is at 20 cm. Find the image.

> [!answer]- Check
> $\frac{1}{d_{i}} = -\frac{1}{20} - \frac{1}{20} \to$ **$-10$ cm**, $M =$ **$\frac{1}{2}$**: virtual, upright, smaller. A diverging lens *always* does this with a real object.

> [!question] Example 4
> You cover the top half of a lens. What happens to the image on the screen?

> [!answer]- Check
> **The whole image is still there, but dimmer.** Light from every point of the object goes through every part of the lens.

> [!mistake] What's wrong?
> "A virtual image isn't real, so you can't see it."

> [!answer]- Check
> You see one in the mirror every morning. You just can't catch it on a **screen**.

## More practice

> [!question] 1.
> A candle's 30 cm from a converging lens with $f = 10$ cm. Where's the image, and how big?

> [!answer]- Check
> $\frac{1}{10} - \frac{1}{30} = \frac{1}{15}$: **15 cm** on the other side. $m = -\frac{15}{30} = -\frac{1}{2}$: **half size, upside down, real**.

> [!question] 2.
> You use a converging lens as a magnifying glass by holding the object
> a) closer than the focal point
> b) at twice the focal length
> c) very far away
> d) exactly at the focal point

> [!answer]- Check
> **a) closer than the focal point.** Then the rays never meet, and your eye traces them back to a large, upright, virtual image.

> [!question] 3.
> A shop's security mirror is diverging, $f = -1.0$ m. You stand 4.0 m away. Where's your image?

> [!answer]- Check
> $\frac{1}{d_i} = -1 - \frac{1}{4} = -1.25$: **0.80 m behind the mirror**, upright and a fifth as tall
=== Unit 5 Geometric Optics/Examples, Step by Step
Sketch **two rays** before you calculate. The sketch tells you which side the image is on, and the equation should agree.

## 1. Looking into water

![[jl-cat-fish.jpg|The cat sees the fish along a straight line, but the light bent]]

> Light from the fish hits the surface at $30^\circ$ from the normal. $n_{\text{water}} = 1.33$. At which angle does it leave?

- $1.33 \sin30^\circ = 1.00 \sin\theta \to \sin\theta = 0.665 \to$ **$42^\circ$**
- It bends *away* from the normal, because it speeds up. So the fish looks **shallower** than it is.

## 2. A converging lens, object far away

![[jl-lens-real.jpg|Object beyond 2f: the image is real, upside down and smaller]]

> $f = 10$ cm, and the object is at 30 cm. Where's the image, and how big?

- $\frac{1}{d_i} = \frac{1}{10} - \frac{1}{30} = \frac{2}{30} \to$ **$d_i = 15$ cm**
- $M = -\frac{15}{30} =$ **$-0.50$**: upside down, half as big. Between $f$ and $2f$, as in the sketch.

## 3. The same lens as a magnifying glass

![[jl-lens-virtual.jpg|Object inside f: the rays spread, and your eye traces them back]]

> Now the object is at 6.0 cm.

- $\frac{1}{d_i} = \frac{1}{10} - \frac{1}{6.0} = -\frac{1}{15} \to$ **$d_i = -15$ cm**
- $M = +\frac{15}{6.0} =$ **$+2.5$**: upright and bigger. Negative means it's on the *same* side as the object, so no screen can catch it.

## 4. A diverging lens

![[jl-lens-diverging.jpg|Always the same: virtual, upright, smaller]]

> $f = -12$ cm, object at 24 cm.

- $\frac{1}{d_i} = -\frac{1}{12} - \frac{1}{24} = -\frac{3}{24} \to$ **$d_i = -8.0$ cm**, and $M = \frac{8.0}{24} =$ **$+0.33$**

## 5. A curved mirror

![[jl-mirror-real.jpg|Object between C and f: a real image, larger, upside down]]

> A concave mirror has $f = 20$ cm. Find the image for an object at (a) 30 cm (b) 10 cm.

- (a) $\frac{1}{d_i} = \frac{1}{20} - \frac{1}{30} = \frac{1}{60} \to$ **60 cm**, $M = -2.0$
- (b) $\frac{1}{d_i} = \frac{1}{20} - \frac{1}{10} = -\frac{1}{20} \to$ **$-20$ cm**, $M = +2.0$

![[jl-mirror-virtual.jpg|Object inside f: behind the mirror, upright and larger. That's a shaving mirror.]]

> [!why] Why does everything change when you cross $f$?
> From exactly $f$, the light leaves in *parallel* rays that never meet. Farther out, the mirror can still bring them together: a real image. Closer in, they spread too much for it, and only *seem* to come from a point behind.

> [!question] Your turn
> A lens makes a sharp image on a screen, 3 times as big as the object. The object is 20 cm away. Find $f$.

> [!answer]- Check
> On a screen means real, so $M = -3$ and $d_i = 60$ cm. $\frac{1}{f} = \frac{1}{20} + \frac{1}{60} = \frac{4}{60} \to$ **$f = 15$ cm**
=== Unit 5 Geometric Optics/Practice
> [!question] 1.
> How fast is light in water, with $n = 1.33$?

> [!answer]- Check
> $3.0 \times\frac{10^{8}}{1.33} =$ **$2.3 \times10^{8} \frac{m}{s}$**

> [!question] 2.
> Light with a wavelength of 600 nm in air enters glass with $n = 1.5$. Find its wavelength there.

> [!answer]- Check
> **400 nm**

> [!question] 3.
> Where must an object be for a converging lens to make a real image of the *same* size?

> [!answer]- Check
> At **$2f$**, with the image at $2f$ on the other side

> [!question] 4.
> A concave mirror has $f = 20$ cm, and an object is at 60 cm. Find the image.

> [!answer]- Check
> $\frac{1}{20} - \frac{1}{60} = \frac{1}{30} \to$ **30 cm**, real, $M = -\frac{1}{2}$

> [!question] 5.
> How tall a mirror do you need to see all of yourself?

> [!answer]- Check
> **Half your height**, wherever you stand

> [!question] 6.
> A glass lens $(n = 1.5)$ is put under water. What happens to its focal length?

> [!answer]- Check
> **It gets longer.** Water's $n$ is closer to the glass's, so light bends less.

> [!question] 7. Explain
> Why does white light split into colors in a prism?

> [!answer]- Check
> $n$ is a little different for each color. **Violet slows the most, so it bends the most.**
=== Unit 5 Geometric Optics/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (6 points)
> A 2.0 cm tall candle is 12 cm from a converging lens with $f = 8.0$ cm.
> (a) Draw a ray diagram. (b) Find where the image is. (c) Find its height. Is it real or virtual?

> [!answer]- Solutions
> (a) 2 points: two correct rays, meeting on the far side
> (b) 1 point: $\frac{1}{8} - \frac{1}{12}$. 1 point: **24 cm**
> (c) 1 point: $M = -2$, so **4.0 cm, upside down**. 1 point: **real**

> [!question] 2. (3 points)
> Light in a liquid hits its surface with air. It's totally reflected from $45^{\circ}$ up. Find the liquid's $n$.

> [!answer]- Solutions
> 1 point: $n \sin45^{\circ} = 1$. 1 point: $n = \frac{1}{0.707}$. 1 point: **$1.41$**

> [!question] 3. (3 points)
> You measure $d_{o}$ and $d_{i}$ for a lens many times. What do you plot to get $f$ from a straight line?

> [!answer]- Solutions
> 1 point: $\frac{1}{d_{i}} = \frac{1}{f} - \frac{1}{d_{o}}$. 1 point: plot **$\frac{1}{d_{i}}$ against $\frac{1}{d_{o}}$**. 1 point: the intercept is **$\frac{1}{f}$** (and the slope should be $-1$)

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** draw ray diagrams for an object beyond $2f$, between $f$ and $2f$, and inside $f$.
=== Unit 5 Geometric Optics/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Light goes from air into glass. What stays the same?
   a) Its speed
   b) Its direction, always
   c) Its frequency
   d) Its wavelength

> [!answer]- Check
> **c) Its frequency.** The source sets the frequency.

2. Light in glass with $n = 1.5$ travels at
   a) $1.5 \times 10^8$ m/s
   b) $2.0 \times 10^8$ m/s
   c) $3.0 \times 10^8$ m/s
   d) $4.5 \times 10^8$ m/s

> [!answer]- Check
> **b) $2.0 \times 10^8$ m/s.** $\frac{c}{n}$.

3. Going from water into air, a ray bends
   a) not at all
   b) away from the normal
   c) back into the water, always
   d) toward the normal

> [!answer]- Check
> **b) away from the normal.** It speeds up.

4. Total internal reflection can happen when light goes
   a) from air toward water
   b) between any two materials
   c) from glass toward air
   d) from air toward glass

> [!answer]- Check
> **c) from glass toward air.** Only from the slower side to the faster one.

5. You want to see your *whole* body in a flat mirror. It must be at least
   a) your full height
   b) a quarter of your height
   c) twice your height
   d) half your height

> [!answer]- Check
> **d) half your height.** And it doesn't matter how far away you stand.

6. A converging lens has $f = 20$ cm, with an object at 60 cm. The image is at
   a) 15 cm
   b) 30 cm
   c) 40 cm
   d) 80 cm

> [!answer]- Check
> **b) 30 cm.** $\frac{1}{20} - \frac{1}{60} = \frac{2}{60}$.

7. That image is
   a) real, upright and larger
   b) virtual, upright and larger
   c) real, upside down and smaller
   d) virtual, upside down and smaller

> [!answer]- Check
> **c) real, upside down and smaller.** The object is beyond $2f$.

8. A magnifying glass works when the object is
   a) beyond $2f$
   b) between $f$ and $2f$
   c) exactly at $f$
   d) closer than $f$

> [!answer]- Check
> **d) closer than $f$.** Then the image is virtual, upright and larger.

9. A diverging lens always makes an image that's
   a) real and upside down
   b) virtual and larger
   c) real and smaller
   d) virtual, upright and smaller

> [!answer]- Check
> **d) virtual, upright and smaller.** Wherever the object is.

10. Someone covers the lower half of a projector's lens. The picture on the screen
   a) loses its lower half
   b) loses its upper half
   c) stays whole, but gets dimmer
   d) disappears

> [!answer]- Check
> **c) stays whole, but gets dimmer.** Every part of the lens sends light to every part of the picture.

## Free response, 7 points

An object 2.0 cm high stands 15 cm from a converging lens with $f = 10$ cm. (a) Draw at least two rays, and show the image. (b) Calculate where the image is, and how high. (c) The object is moved to 5.0 cm. Find the new image. Could it be caught on a screen? Explain. (d) The whole thing is put under water. Does $f$ get longer, shorter or stay the same? Explain.

## Solution

> [!answer]- Free response, scored
> **(a)** One ray parallel to the axis, then through $f$; one straight through the center; they cross at the image **[1]**
> **(b)** $\frac{1}{s_i} = \frac{1}{10} - \frac{1}{15}$ **[1]** $\to$ **30 cm** on the other side **[1]**, and **4.0 cm** high, upside down **[1]**
> **(c)** $s_i =$ **$-10$ cm**: virtual, 4.0 cm high, upright **[1]**. **No screen**: the rays spread, and only *seem* to come from there **[1]**
> **(d)** **Longer** **[1]**. Water's $n$ is closer to that of glass, so the light bends less

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 6 Waves and Physical Optics/Notes 1, Waves and Sound
> [!question] Warm up
> A wave passes a floating leaf. Does the leaf travel with it?

> [!answer]- Check
> **No.** It bobs up and down. A wave carries *energy*, not stuff.

## What a wave is

Flick a rope. Your hand lifts the first bit, which pulls up the next, which pulls the next. Each bit goes up and comes down again where it is. What travels is the **pattern**, and the energy in it.

How fast? That depends on how quickly each bit can pull its neighbor along: tighter ropes are faster, heavier ropes slower. It doesn't depend on how you flick. So the *material* sets the speed. How often you flick is up to you: that's the frequency. And how far the pattern gets between two flicks is the wavelength: $\lambda= \frac{v}{f}$.

> [!key] For every wave
> **$v = f\lambda$**. The *material* sets $v$. The *source* sets $f$. So $\lambda$ is whatever is left.

> [!question] Fill in the gaps
> In a transverse wave, the material moves ______ to the wave. In a longitudinal wave, like sound, it moves ______ it.

> [!answer]- Check
> **at a right angle**; **along**

**Example 1 (worked).** Sound (340 m/s) at 170 Hz: $\lambda= \frac{340}{170} =$ **2.0 m**

> [!question] Example 2
> You play a higher note. What happens to the sound's speed and its wavelength?

> [!answer]- Check
> The speed **stays the same** (it's still air). $\lambda$ gets **shorter**.

## When waves meet

> [!question] Fill in the gaps
> They add up, then pass through each other. Peak on peak: ______ . Peak on trough: ______ .

> [!answer]- Check
> **constructive** (bigger); **destructive** (smaller, or nothing)

![[standing-waves.svg|Only whole numbers of half waves fit]]

A wave on a guitar string runs to the end, bounces and comes back, and meets the ones still coming. For most wavelengths they get in each other's way, and nothing much happens. But if a whole number of half waves *just fits*, every trip adds to the last one, like pushing a swing at the right moment. Those are the notes the string can play.

> [!why] Why must the ends be still?
> They're tied down. At an open end of a pipe, though, the air is free to move the most. So a pipe closed at one end needs a still place at one end and a lively one at the other, and that takes a *quarter* wave.

> [!key] Standing waves
> String fixed at both ends, or a pipe open at both: **$\lambda= \frac{2L}{n}$**, with $n = 1$, 2, 3...
> Pipe closed at one end: **$\lambda= \frac{4L}{n}$**, only $n = 1$, 3, 5...

> [!question] Example 3
> A 0.65 m guitar string sounds at 330 Hz at its lowest. Find the wave's speed on the string.

> [!answer]- Check
> $\lambda= 1.3$ m $\to$ **429 m/s**

> [!question] Example 4. Doppler
> An ambulance passes you. How does its sound change, and why?

> [!answer]- Check
> **Higher** coming, **lower** going. Coming toward you, it catches up with its own waves and squeezes them closer.

> [!question] Example 5
> Two guitars play 440 Hz and 443 Hz. What do you hear?

> [!answer]- Check
> **Beats**: the sound gets loud and soft 3 times a second

## More practice

> [!question] 1.
> A wave has a frequency of 50 Hz and a wavelength of 6.8 m. Find its speed. Could it be sound?

> [!answer]- Check
> **340 m/s**. **Yes**, in air.

> [!question] 2.
> An ambulance drives toward you. You hear a higher pitch because
> a) the waves in front of it are squeezed together
> b) the waves get louder
> c) the siren changes
> d) sound goes faster

> [!answer]- Check
> **a) the waves in front of it are squeezed together.** Each wave starts from closer to you. The speed of sound in air stays the same.

> [!question] 3.
> A string 0.60 m long, fixed at both ends, has waves that travel at 240 m/s. Find its first two frequencies.

> [!answer]- Check
> $\frac{240}{2(0.60)} =$ **200 Hz**, and **400 Hz**
=== Unit 6 Waves and Physical Optics/Notes 2, Light as a Wave
> [!question] Warm up
> You can hear someone around a corner, but not see them. Why?

> [!answer]- Check
> Waves bend around things about as big as their **wavelength**. Sound's is about a meter. Light's is less than a thousandth of a millimeter.

## Why there are dark places

Two waves arrive at a spot on the screen. If they arrive in step, peak with peak, they add up: bright. If one is half a wavelength behind, a peak meets a trough and they cancel: dark. **Light plus light can give darkness.** Particles could never do that, which is how people knew that light is a wave.

In the middle, both have come equally far, so it's bright. Move to one side, and one path gets longer. When it's longer by exactly one wavelength, they're in step again: the next bright spot.

> [!why] Why does bringing the slits *closer* spread the pattern?
> With slits close together, you have to go far to the side before one path is a whole wavelength longer than the other.

> [!key] Two slits
> Bright: **$d \sin\theta= m\lambda$**
> Dark: $d \sin\theta= \left(m + \frac{1}{2}\right)\lambda$
> For small angles, on a screen at distance $L$, bright spots are **$\frac{\lambda L}{d}$** apart.

![[double-slit.svg|Bright where the paths differ by a whole wavelength]]

> [!question] Fill in the gap
> A spot is bright when the two paths differ by a ______ number of wavelengths, because the waves arrive in step.

> [!answer]- Check
> **whole**

**Example 1 (worked).** Light of 600 nm goes through slits 0.20 mm apart, onto a screen 2.0 m away.

$\frac{\lambda L}{d} = \frac{(600\times10^{-9})(2)}{2\times10^{-4}} =$ **6.0 mm** between bright spots

> [!question] Example 2
> What happens to the pattern if (a) the slits are closer together (b) you use blue light instead of red?

> [!answer]- Check
> (a) It **spreads out**. (b) A shorter $\lambda$: it **squeezes together**.

> [!key] One slit
> Dark at $a\sin\theta = m\lambda$. A wide bright middle, with weaker ones beside it. A *narrower* slit gives a *wider* pattern.

## Thin films

> [!question] Example 3
> Why does a soap bubble show colors?

> [!answer]- Check
> Light bounces off the **front and the back** of the film. The two waves meet, and for each thickness, some colors add up and others cancel.

> [!key] Flips
> A wave reflecting off a material with a **bigger $n$** is flipped, like an extra half wavelength.
> One flip in all: bright when **$2t = \left(m + \frac{1}{2}\right)\lambda_{\text{film}}$**. No flips or two: bright when $2t = m\lambda_{\text{film}}$. Here $\lambda_{\text{film}} = \frac{\lambda}{n}$.

> [!question] Example 4
> A coating $(n = 1.4)$ on glass $(n = 1.5)$ should *stop* reflections at 560 nm. How thin can it be?

> [!hint]- Count the flips
> Both reflections are off a bigger $n$: two flips, which cancel out.

> [!answer]- Check
> Dark needs $2t = \frac{1}{2}\lambda_{\text{film}} \to t = \frac{560}{4(1.4)} =$ **100 nm**

> [!question] Example 5
> What does it prove that light can be polarized?

> [!answer]- Check
> That it's a **transverse** wave. Sound can't be polarized.

## More practice

> [!question] 1.
> Light of 600 nm goes through two slits 0.20 mm apart, to a screen 2.0 m away. How far apart are the bright bands?

> [!answer]- Check
> $\frac{6.0 \times 10^{-7}(2.0)}{2.0 \times 10^{-4}} =$ **6.0 mm**

> [!question] 2.
> You change to blue light. The bands
> a) get farther apart
> b) stay the same
> c) vanish
> d) get closer together

> [!answer]- Check
> **d) get closer together.** Shorter wavelength, smaller spacing.

> [!question] 3.
> What does polarization show about light?

> [!answer]- Check
> That it's a **transverse** wave. Sound can't be polarized, because it wiggles along the way it travels.
=== Unit 6 Waves and Physical Optics/Examples, Step by Step
Two facts carry you far: **$v = f\lambda$**, and **the source sets $f$, while the material sets $v$**.

## 1. What a sound looks like

![[jl-sound.jpg|Crowded air is high pressure, a crest on the graph]]

> The numbers are meters, and sound moves at 340 m/s. What's the frequency?

- From crest to crest is 2 m, so $\lambda = 2.0$ m, and $f = \frac{340}{2.0} =$ **170 Hz**

## 2. Strings and pipes

![[jl-harmonics.jpg|A string: both ends stay still]]

![[jl-closed-pipe.jpg|A pipe with one closed end: still there (N), moving most at the open end (A)]]

> A pipe 0.25 m long is closed at one end. Find its two lowest notes. And if you open the other end? ($v = 340$ m/s)

- Closed: a quarter wave fits, so $\lambda = 1.0$ m: **340 Hz**. Next comes three quarters: **1020 Hz**. There's no 680.
- Open: half a wave fits, so $\lambda = 0.50$ m: **680 Hz**, an octave higher

> [!why] Why does a closed pipe skip every second note?
> It must be still at one end and moving at the other. A quarter wave does that, and so does three quarters. *Half* a wave would be still at both ends or moving at both, which doesn't fit.

## 3. An ambulance

![[jl-doppler.jpg|The waves are squeezed ahead and stretched behind]]

> [!question] Think
> The siren's own note never changes. What do you hear as it passes, and does it get higher and higher as it comes closer?

> [!answer]- Check
> **High** as it comes, then **low** as it leaves. While it comes at a steady speed the note is higher but *steady*. What grows is the loudness.

## 4. Two slits

![[jl-path-one.jpg|One whole wavelength extra: in step, bright]]

![[jl-path-half.jpg|Half a wavelength extra: they cancel, dark]]

> Two slits 0.20 mm apart are lit with 600 nm light. The screen is 2.0 m away. How far apart are the bright lines?

- $\Delta y = \frac{\lambda L}{d} = \frac{(600 \times 10^{-9})(2.0)}{2.0 \times 10^{-4}} =$ **6.0 mm**
- The first *dark* line is halfway: 3.0 mm from the center

## 5. A thin film

![[jl-thin-film.jpg|One ray bounces off the top, the other off the bottom, and they meet again]]

> A film with $n = 1.25$ lies on glass with $n = 1.50$. How thin can it be so that 500 nm light *isn't* reflected?

- **Count the flips.** Air to film is into higher $n$: flip. Film to glass: also a flip. Two flips cancel out.
- So for darkness, the extra path must be half a wave *in the film*: $2nt = \frac{\lambda}{2}$
- $t = \frac{500}{4(1.25)} =$ **100 nm**

> [!question] Your turn
> The same film on *water* ($n = 1.33$)? And a soap film ($n = 1.33$) in air: which thickness reflects 500 nm *best*?

> [!answer]- Check
> On water, still two flips (1.33 is more than 1.25): **the same, 100 nm**. The soap film has only *one* flip, at the front, so $2nt = \frac{\lambda}{2}$ now means **bright**: $\frac{500}{4(1.33)} =$ **94 nm**.
=== Unit 6 Waves and Physical Optics/Practice
> [!question] 1.
> A radio station sends at 100 MHz. Find the wavelength.

> [!answer]- Check
> $3 \times\frac{10^{8}}{10^{8}} =$ **3.0 m**

> [!question] 2.
> A pipe closed at one end is 0.50 m long. Find its two lowest notes. ($v = 340$ m/s)

> [!answer]- Check
> $\lambda= 2.0$ m: **170 Hz**. The next is 3 times: **510 Hz**.

> [!question] 3.
> Two speakers play the same note. You're 4.0 m from one and 5.0 m from the other. $\lambda= 2.0$ m. Loud or quiet?

> [!answer]- Check
> The paths differ by half a wavelength: **quiet**

> [!question] 4.
> A grating with 5000 lines per centimeter: where's the first bright line for 500 nm?

> [!answer]- Check
> $d = 2.0 \times10^{-6} m \to\sin\theta= 0.25 \to$ **$14.5^{\circ}$**

> [!question] 5.
> A star's light is shifted toward red. What's the star doing?

> [!answer]- Check
> **Moving away** from us

> [!question] 6.
> You tighten a guitar string. What happens to $v$, $\lambda$ and $f$ of its lowest note?

> [!answer]- Check
> $v$ **goes up**, $\lambda$ **stays** (the length hasn't changed), $f$ **goes up**

> [!question] 7. Explain
> How do noise-cancelling headphones work?

> [!answer]- Check
> They make a sound that's the noise **upside down**, so the two cancel: destructive interference.
=== Unit 6 Waves and Physical Optics/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> Laser light goes through two slits 0.10 mm apart. On a screen 3.0 m away, bright spots are 19 mm apart.
> (a) Find the wavelength. (b) One slit is covered. Describe the change. (c) The whole thing is put under water. What happens to the spacing?

> [!answer]- Solutions
> (a) 1 point: $\lambda= \frac{xd}{L}$. 1 point: **630 nm**
> (b) 1 point: the evenly spaced bright spots vanish, leaving **one wide bright band**
> (c) 1 point: $\lambda$ gets shorter in water. 1 point: **the spots move closer together**

> [!question] 2. (4 points)
> A 1.2 m string fixed at both ends vibrates in 3 loops at 60 Hz. Find $\lambda$, $v$, and its lowest frequency.

> [!answer]- Solutions
> 1 point: $\lambda= \frac{2L}{3} =$ **0.80 m**. 1 point: $v = f\lambda$. 1 point: **48 m/s**. 1 point: **20 Hz**

> [!question] 3. (3 points)
> A thin layer of oil $(n = 1.4)$ floats on water $(n = 1.33)$. As it gets very, very thin, does it look bright or dark? Explain.

> [!answer]- Solutions
> 1 point: **dark**. 1 point: the top reflection flips, the bottom one doesn't. 1 point: with almost no path difference, they're half a wave apart and cancel

**11 or 12:** go on. **8 to 10:** redo what you missed tomorrow. **Under 8:** for every interference question, first ask: "how different are the two paths, in wavelengths?"
=== Unit 6 Waves and Physical Optics/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. A wave's frequency doubles in the same medium. Its wavelength
   a) becomes half
   b) doubles
   c) stays the same
   d) becomes a quarter

> [!answer]- Check
> **a) becomes half.** $v = f\lambda$, and the medium sets $v$.

2. A string is fixed at both ends. Its longest standing wave has a wavelength of
   a) $4L$
   b) $\frac{L}{2}$
   c) $L$
   d) $2L$

> [!answer]- Check
> **d) $2L$.** Half a wave fits.

3. A pipe closed at one end sounds at 200 Hz at its lowest. The next note it can make is
   a) 300 Hz
   b) 400 Hz
   c) 600 Hz
   d) 800 Hz

> [!answer]- Check
> **c) 600 Hz.** Only odd multiples.

4. A siren comes toward you. You hear
   a) a higher frequency than it sends
   b) the same frequency, but louder
   c) a frequency that keeps rising
   d) a lower frequency

> [!answer]- Check
> **a) a higher frequency than it sends.** The waves are squeezed together in front.

5. Notes of 500 and 504 Hz sound together. You hear beats at
   a) 2 Hz
   b) 4 Hz
   c) 502 Hz
   d) 1004 Hz

> [!answer]- Check
> **b) 4 Hz.** The difference.

6. Two waves arrive with a path difference of $2.5\lambda$. They
   a) make beats
   b) cancel
   c) add up
   d) have different frequencies

> [!answer]- Check
> **b) cancel.** Half a wavelength out of step, after two whole ones.

7. In a two-slit pattern, the slits are moved *closer together*. The bright lines
   a) spread farther apart
   b) stay where they are
   c) move closer together
   d) disappear

> [!answer]- Check
> **a) spread farther apart.** $\Delta y = \frac{\lambda L}{d}$.

8. Which light spreads most when it goes through a narrow slit?
   a) Green
   b) Blue
   c) All the same
   d) Red

> [!answer]- Check
> **d) Red.** The longest wavelength.

9. What shows that light is a *transverse* wave?
   a) It can interfere
   b) It can be polarized
   c) It reflects
   d) It bends in glass

> [!answer]- Check
> **b) It can be polarized.** Sound can do the other three as well.

10. A thin soap film just before it bursts looks dark in reflected light, because
   a) no light reaches it
   b) it absorbs all colors
   c) only one of the two reflections is flipped
   d) both reflections are flipped

> [!answer]- Check
> **c) only one of the two reflections is flipped.** With nearly no extra path, that one flip makes them cancel.

## Free response, 7 points

Light of 600 nm shines on two slits 0.30 mm apart. The screen is 2.0 m away. (a) Find the distance between neighboring bright lines. (b) Explain, using path difference, why the center is bright. (c) What changes if one slit is covered? (d) What changes if everything is under water ($n = 1.33$)? Give the new distance.

## Solution

> [!answer]- Free response, scored
> **(a)** $\frac{(600 \times 10^{-9})(2.0)}{3.0 \times 10^{-4}}$ **[1]** $=$ **4.0 mm** **[1]**
> **(b)** The two paths there are equally long **[1]**, so the waves arrive in step and add up **[1]**
> **(c)** The fine lines vanish, and one wide bright band is left, dimmer **[1]**
> **(d)** The wavelength is $\frac{600}{1.33} = 451$ nm **[1]**, so the lines are closer: **3.0 mm** **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== Unit 7 Modern Physics/Notes 1, Photons and Atoms
> [!question] Warm up
> Bright red light can't knock electrons out of a metal, but weak violet light can. Why is that strange for a wave?

> [!answer]- Check
> A brighter wave carries more energy, so it *should* work. It doesn't. So light must come in **packets**, and each red one is too small.

Think of a vending machine that only takes a whole dollar. Fifty pennies one at a time do nothing, and neither does a flood of a million pennies. One dollar works at once. For an electron in metal, the price of getting out is $\varphi$. A red photon is a penny. A violet one is a dollar. Bright red light is just *many pennies*, and electrons take one photon at a time.

> [!key] Photons
> **$E = hf = \frac{hc}{\lambda}$**, with $hc = 1240$ eV·nm
> **$p = \frac{h}{\lambda}$**
> Brighter light means *more* photons, not bigger ones.

> [!key] The photoelectric effect
> **$K_{\text{max}} = hf - \varphi$**, where $\varphi$ is the work function: the price of getting out

![[photoelectric.svg|Below the cutoff, nothing. Above it, a straight line with slope h.]]

> [!question] Fill in the gaps
> On that graph, the slope is ______ for *every* metal. The cutoff frequency is ______ .

> [!answer]- Check
> **$h$**; **$\frac{\varphi}{h}$**

**Example 1 (worked).** Light of 310 nm hits a metal with $\varphi= 2.5$ eV.

- $E = \frac{1240}{310} = 4.0$ eV
- $K_{\text{max}} = 4.0 - 2.5 =$ **1.5 eV**

> [!question] Example 2
> The light is made twice as bright. What changes? And if its *frequency* goes up instead?

> [!answer]- Check
> Brighter: **twice as many** electrons, with the **same** energy. Higher $f$: each electron has **more** energy.

## Atoms

![[energy-levels.svg|Down: a photon goes out. Up: one goes in.]]

> [!why] Why can electrons only have certain energies?
> Electrons are waves too. In an atom, the wave has to close up on itself, like a standing wave on a round string. Only certain wavelengths fit, so only certain energies are possible. It's the guitar string again.

> [!question] Fill in the gap
> Electrons in an atom can only have certain energies. A photon's energy equals the ______ between two levels.

> [!answer]- Check
> **difference**

> [!question] Example 3
> Hydrogen's levels are $-13.6$, $-3.4$ and $-1.5$ eV. Find the wavelength of the light given off from $n = 3$ to $n = 2$.

> [!answer]- Check
> $3.4 - 1.5 = 1.9$ eV $\to\frac{1240}{1.9} =$ **650 nm**, red

> [!question] Example 4
> How many different photon energies can atoms give off if they start at $n = 4$?

> [!answer]- Check
> $4 \to3$, $4 \to2$, $4 \to1$, $3 \to2$, $3 \to1$, $2 \to1$: **$6$**

> [!question] Example 5
> A 5.0 eV photon hits hydrogen at its lowest level. What happens?

> [!answer]- Check
> **Nothing.** No level is 5.0 eV up. It goes straight through.

## Matter waves

> [!question] Example 6
> Particles have a wavelength too: $\lambda= \frac{h}{p}$. Why don't you notice yours?

> [!answer]- Check
> $h$ is tiny $(6.63 \times10^{-34})$ and your $p$ is big, so $\lambda$ is far smaller than an atom. Electrons are light enough to make real **interference patterns**.

## More practice

> [!question] 1.
> Light of 4.0 eV hits a metal with a work function of 2.5 eV. Find the electrons' greatest kinetic energy. If the light is twice as bright?

> [!answer]- Check
> **1.5 eV**. Brighter: **still 1.5 eV**, but twice as many electrons.

> [!question] 2.
> A hydrogen electron falls from −1.5 eV to −3.4 eV. It gives off a photon of
> a) 1.5 eV
> b) 1.9 eV
> c) 3.4 eV
> d) 4.9 eV

> [!answer]- Check
> **b) 1.9 eV.** The gap between levels. That's the red line of hydrogen, 656 nm.

> [!question] 3.
> Find the de Broglie wavelength of an electron at $2.0 \times 10^6$ m/s.

> [!answer]- Check
> $\frac{6.63 \times 10^{-34}}{9.11 \times 10^{-31}(2.0 \times 10^6)} =$ **$3.6 \times 10^{-10}$ m**, about the size of an atom, so crystals can diffract it
=== Unit 7 Modern Physics/Notes 2, Nuclei and Relativity
> [!question] Warm up
> Protons all push each other apart. What holds a nucleus together?

> [!answer]- Check
> The **strong force**: much stronger than electricity, but only over a tiny distance.

> [!why] Why do some nuclei fall apart?
> Two forces compete. The strong force pulls, but only between *neighbors*. The electric push between protons is weaker, but reaches across the whole nucleus. In a big nucleus, each proton is pushed by all the others and held only by the few next to it. So extra neutrons are needed as glue. If there are too many or too few, it changes into something more comfortable.

> [!question] Fill in the gaps
> In every reaction, two numbers are kept: the total ______ number (top) and the total ______ (bottom).

> [!answer]- Check
> **mass** (protons + neutrons); **charge**

| Decay | What comes out | Mass number | Charge |
|---|---|---|---|
| Alpha | 2 protons $+2$ neutrons | $-4$ | $-2$ |
| Beta minus | an electron (and an antineutrino) | same | $+1$ |
| Beta plus | a positron (and a neutrino) | same | $-1$ |
| Gamma | a photon | same | same |

**Example 1 (worked).** Uranium-238 (92 protons) gives off an alpha. What's left?

$238 - 4 = 234$ and $92 - 2 = 90$: **thorium-234**

> [!question] Example 2
> Carbon-14 (6 protons) decays by beta minus. What does it become?

> [!answer]- Check
> The same 14, with one more proton: **nitrogen-14**

> [!key] Half-life
> After each half-life, half of what's *left* is gone. **$N = N_{0}\left(\frac{1}{2}\right)^{t/T}$**

> [!why] Why halves, and not a steady amount?
> A nucleus doesn't age. Each one has the same chance to decay in the next hour, however long it has waited. So if half of them go each hour, then with half as many left, only half as many go. It's like flipping a room full of coins and taking out the heads each time.

> [!question] Example 3
> A sample has $\frac{1}{16}$ of its first activity after 20 days. Find the half-life.

> [!answer]- Check
> $\frac{1}{16}$ is 4 halvings: **5.0 days**

> [!key] Mass and energy
> **$E = mc^{2}$**. A nucleus weighs a little *less* than its parts. The missing mass is its binding energy.
> 1 u of mass $= 931$ MeV

> [!question] Example 4
> Both splitting uranium and joining hydrogen give off energy. How can both be true?

> [!answer]- Check
> Middle-sized nuclei, near **iron**, are bound the most tightly. Heavy ones move toward it by splitting (fission), light ones by joining (fusion).

## Relativity, in two ideas

1. The laws of physics are the same for everyone moving steadily
2. Light goes at **$c$** for everyone, however they move

> [!why] Why would a moving clock run slow?
> Picture a clock where light bounces between two mirrors, one above the other. If it flies past you, you see the light travel a slanted, *longer* path. But light goes at $c$ for everyone. A longer path at the same speed takes more time. So each tick is longer. It isn't a trick of the clock. Time itself runs slower there, as seen by you.

> [!question] What follows from that?
> A fast spaceship passes you. What do you say about its clock and its length?

> [!answer]- Check
> Its clock runs **slow**, and it's **shorter** along its motion. They say the same about you.

## More practice

> [!question] 1.
> Radium-226 (Z = 88) gives off an alpha particle. What's left?

> [!answer]- Check
> $226 - 4 = 222$ and $88 - 2 = 86$: **radon-222**

> [!question] 2.
> A sample has 1/8 of its radioactive atoms left after 24 days. The half-life is
> a) 3 days
> b) 8 days
> c) 12 days
> d) 24 days

> [!answer]- Check
> **b) 8 days.** Three halvings, so $\frac{24}{3}$.

> [!question] 3.
> In a reaction, 0.0020 u of mass disappears. How much energy comes out?

> [!answer]- Check
> $0.0020(931) =$ **1.9 MeV**. A chemical reaction gives a few eV: a million times less.
=== Unit 7 Modern Physics/Examples, Step by Step
One shortcut saves you most of the arithmetic: **$hc = 1240$ eV·nm**. So a photon's energy in eV is 1240 divided by its wavelength in nm.

## 1. Knocking electrons out

> Light of 300 nm shines on a metal with a work function of 2.3 eV. (a) How fast, in eV, are the quickest electrons? (b) Which voltage stops them? (c) What's the longest wavelength that works at all?

- (a) Each photon brings $\frac{1240}{300} = 4.1$ eV. It pays 2.3 to get out: **1.8 eV** is left.
- (b) **1.8 V**
- (c) A photon with just enough: $\frac{1240}{2.3} =$ **540 nm**, green

> [!why] Why doesn't brighter red light work?
> Light arrives in packets, and an electron takes *one*. More red light is more packets, but each is still too small. It's like a machine that only takes dollar coins: a sack of dimes won't help.

## 2. Hydrogen's colors

![[jl-hydrogen.jpg|The steps get closer together near the top]]

> An electron falls from $n = 4$ to $n = 2$. What light comes out?

- $-0.85 - (-3.40) = 2.55$ eV
- $\frac{1240}{2.55} =$ **486 nm**, blue-green

> [!question] And the other way?
> Can a 2.0 eV photon lift an electron from $n = 2$ to $n = 3$?

> [!answer]- Check
> The gap is $-1.51 + 3.40 = 1.89$ eV. 2.0 isn't 1.89, so **no**. It has to fit *exactly*, unless it's enough to free the electron altogether.

## 3. Beta decay

![[jl-beta-minus.jpg|A neutron turns into a proton, and an electron flies out]]

![[jl-beta-plus.jpg|A proton turns into a neutron, and a positron flies out]]

> Iodine-131 has 53 protons and decays by beta minus. What does it become?

- The total number of particles in the nucleus stays 131. One more proton: 54, which is **xenon-131**
- Check the charge: $53 = 54 + (-1)$

## 4. Half-lives

> A sample of 160 g has a half-life of 8.0 days. How much is left after 32 days?

- $\frac{32}{8.0} = 4$ half-lives: 80, 40, 20, **10 g**

## 5. Where the energy comes from

![[jl-binding.png|The higher a nucleus sits, the more tightly it's held]]

> A helium-4 nucleus has a mass of 4.00151 u. Two protons (1.00728 u each) and two neutrons (1.00866 u each) weigh more. How much energy holds it together, for each particle? (1 u = 931.5 MeV)

- The parts: $2(1.00728) + 2(1.00866) = 4.03188$ u. Missing: 0.03037 u
- $0.03037(931.5) = 28.3$ MeV, and divided by 4, **7.1 MeV each**. Find it on the graph.

> [!why] Why do both splitting and joining give energy?
> Everything rolls toward the top of that curve, near iron. Uranium gets there by splitting, hydrogen by joining. Whenever the pieces end up *more* tightly bound, the difference is set free.

![[jl-radiation.jpg|What it takes to stop each kind]]

> [!question] Your turn
> An electron is sped up through 150 V. Its wavelength is about $\frac{1.23}{\sqrt{V}}$ nm. Could you use it to look at atoms, 0.1 nm wide?

> [!answer]- Check
> $\frac{1.23}{\sqrt{150}} =$ **0.10 nm**: yes, just the right size. That's how electron microscopes and diffraction work.
=== Unit 7 Modern Physics/Practice
> [!question] 1.
> Find the energy of a 500 nm photon, in eV.

> [!answer]- Check
> $\frac{1240}{500} =$ **2.5 eV**

> [!question] 2.
> Which carries more energy per photon: a radio wave or an X-ray? Which is faster?

> [!answer]- Check
> **The X-ray** (higher $f$). **Neither**: both go at $c$.

> [!question] 3.
> A metal's cutoff wavelength is 400 nm. Find $\varphi$. Would 500 nm light free any electrons?

> [!answer]- Check
> **3.1 eV**. **No**, each photon has only 2.5 eV.

> [!question] 4.
> An electron's speed doubles. What happens to its wavelength?

> [!answer]- Check
> $\frac{h}{mv}$: **half**

> [!question] 5.
> 80 g of a substance has a half-life of 3.0 h. How much is left after 12 h?

> [!answer]- Check
> 4 halvings: **5.0 g**

> [!question] 6.
> A reaction loses 0.020 u of mass. How much energy does it give?

> [!answer]- Check
> $0.02(931) =$ **19 MeV**

> [!question] 7. Explain
> Every element has its own set of colored lines. Why, and how do astronomers use that?

> [!answer]- Check
> Each has its own **energy levels**, so its own differences. Matching a star's lines tells them **what it's made of**.
=== Unit 7 Modern Physics/Quiz, 12 Points
**20 minutes. Notes closed.**

> [!question] 1. (5 points)
> Light of 248 nm frees electrons with up to 2.0 eV from a metal.
> (a) Find the work function. (b) Find the cutoff wavelength. (c) The light is made dimmer. What happens to $K_{\text{max}}$ and to the current?

> [!answer]- Solutions
> (a) 1 point: $\frac{1240}{248} = 5.0$ eV. 1 point: **3.0 eV**
> (b) 1 point: **413 nm**
> (c) 1 point: **$K_{\text{max}}$ stays the same**. 1 point: **less current**, since there are fewer photons

> [!question] 2. (4 points)
> An atom has levels at $-8.0$, $-5.0$ and $-2.0$ eV. (a) List the photon energies it can give off from the top level. (b) Which transition gives the longest wavelength?

> [!answer]- Solutions
> (a) 1 point: 3.0 eV (two of them are the same). 1 point: 6.0 eV
> (b) 1 point: the smallest energy, **3.0 eV**. 1 point: **413 nm**

> [!question] 3. (3 points)
> Radium-226 (88 protons) gives off an alpha, then the result gives off a beta minus. Find the mass number and charge at the end.

> [!answer]- Solutions
> 1 point: 222 and 86 after the alpha. 1 point: **$222$**. 1 point: **$87$**

**11 or 12:** you've finished the course. Go to the exam review. **8 to 10:** redo what you missed tomorrow. **Under 8:** do every photon question with $hc = 1240$ eV·nm. It turns them all into one division.
=== Unit 7 Modern Physics/Unit Test, 10 Questions
**10 multiple choice and a free response, 40 minutes.** Notes closed. Write your answers on paper, and open each **Check** when you've done them all.

1. Light shines on a metal, and no electrons come out. What might help?
   a) Light of a higher frequency
   b) Light of a longer wavelength
   c) Brighter light of the same color
   d) Waiting longer

> [!answer]- Check
> **a) Light of a higher frequency.** Each photon alone must have enough.

2. Light that *does* free electrons is made twice as bright.
   a) Nothing changes
   b) Twice as many come out, with the same greatest energy
   c) They come out sooner
   d) The same number, each with twice the energy

> [!answer]- Check
> **b) Twice as many come out, with the same greatest energy.** Twice the photons, each the same as before.

3. A photon has 3.1 eV. Its wavelength is
   a) 250 nm
   b) 400 nm
   c) 620 nm
   d) 3844 nm

> [!answer]- Check
> **b) 400 nm.** $\frac{1240}{3.1}$.

4. An electron in hydrogen falls from $-1.5$ eV to $-3.4$ eV. The photon has
   a) 1.5 eV
   b) 1.9 eV
   c) 3.4 eV
   d) 4.9 eV

> [!answer]- Check
> **b) 1.9 eV.** The difference.

5. An atom has levels at $-10$, $-6$ and $-1$ eV. Which photon can it absorb from the lowest level?
   a) 3 eV
   b) 4 eV
   c) 5 eV
   d) 6 eV

> [!answer]- Check
> **b) 4 eV.** It must fit exactly: 4 or 9.

6. Which has the longest de Broglie wavelength, at the same *speed*?
   a) A proton
   b) An electron
   c) A helium nucleus
   d) A baseball

> [!answer]- Check
> **b) An electron.** $\lambda = \frac{h}{mv}$: the lightest.

7. A nucleus gives off an alpha particle. Its mass number falls by
   a) 0
   b) 1
   c) 2
   d) 4

> [!answer]- Check
> **d) 4.** And its proton number by 2.

8. In beta minus decay, a neutron becomes
   a) two protons
   b) a proton and a positron
   c) a proton and an electron (and an antineutrino)
   d) an alpha particle

> [!answer]- Check
> **c) a proton and an electron (and an antineutrino).** The charge is still zero in total.

9. A sample's activity falls from 800 to 100 counts in 30 minutes. The half-life is
   a) 3.75 min
   b) 7.5 min
   c) 10 min
   d) 15 min

> [!answer]- Check
> **c) 10 min.** $800 \to 400 \to 200 \to 100$: three halvings.

10. A star's surface is twice as hot as another's, with the same size. It gives off
   a) 16 times the power, with a peak at twice the wavelength
   b) twice the power, with the same peak
   c) 4 times the power, with a peak at twice the wavelength
   d) 16 times the power, with a peak at half the wavelength

> [!answer]- Check
> **d) 16 times the power, with a peak at half the wavelength.** $T^4$, and $\lambda_{max} = \frac{b}{T}$.

## Free response, 8 points

Light of different frequencies shines on a metal, and the stopping voltage is measured. (a) What would you plot to get a straight line, and what do its slope and its crossing points mean? (b) The line crosses the frequency axis at $5.0 \times 10^{14}$ Hz. Find the work function in eV. (c) Find the stopping voltage for 400 nm light. (d) A second metal with a *bigger* work function is used. How does its line compare? (e) Explain why a wave picture of light can't explain that there's a lowest frequency.

## Solution

> [!answer]- Free response, scored
> **(a)** Stopping voltage against frequency **[1]**. The slope is $\frac{h}{e}$ **[1]**, it crosses the frequency axis at the threshold, and the voltage axis at $-\frac{\phi}{e}$ **[1]**
> **(b)** $(4.14 \times 10^{-15})(5.0 \times 10^{14}) =$ **2.1 eV** **[1]**
> **(c)** $\frac{1240}{400} = 3.1$ eV, minus 2.07: **1.0 V** **[1]**
> **(d)** The same slope, moved to the right (or down) **[1]**
> **(e)** In a wave, energy builds up over time **[1]**, so any frequency should work if it's bright enough or you wait. It doesn't, so light must arrive in packets **[1]**

**8 or more right:** you're ready for the next unit. **6 to 7:** redo the ones you missed in two days, without looking. **Under 6:** go back to the notes the misses came from, and take this again next week.
=== References/Best Places to Study
Pick **one to explain** and **one to practice**. Use the rest when you're stuck.

| Source | Best for | Use it when |
|---|---|---|
| [**Laufer Physics**, AP Physics 2](https://sites.google.com/view/lauferphysics/ap-physics-2) | Full notes with worked examples, the same notes with blanks to fill in, practice problems and tests with answers | every unit. Start here. |
| [Flipping Physics](https://www.youtube.com/results?search_query=Flipping+Physics+AP+Physics+2) | Careful lessons made for AP | every unit |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+circuits+magnetism+optics) | Long lists of worked circuits, lenses and fields | you need practice |
| [Khan Academy](https://www.youtube.com/results?search_query=Khan+Academy+AP+Physics+2) | Small steps with exercises | you missed a lesson |
| [The Physics Classroom](https://www.physicsclassroom.com) | Clear reading on circuits, light and waves | you'd rather read |
| [Dan Fullerton, APlusPhysics](https://www.youtube.com/results?search_query=Dan+Fullerton+AP+Physics+2) | Compact AP lessons | review week |
| [Crash Course Physics](https://www.youtube.com/results?search_query=Crash+Course+Physics+thermodynamics+optics) | A fast overview | the first look |
| [Veritasium](https://www.youtube.com/results?search_query=Veritasium+electricity+light+experiments) | Experiments that surprise you | you're curious |
| [PhET](https://phet.colorado.edu) | The circuit kit, lenses, gases and photons | you can't picture it |
| [HyperPhysics](http://hyperphysics.phy-astr.gsu.edu) | A map of formulas and ideas | you forgot one formula |
| [AP Daily](https://www.youtube.com/results?search_query=AP+Daily+Physics+2+review) | Free-response practice with AP teachers | April and May |

**Do real ones:** the [College Board's Physics 2 page](https://apcentral.collegeboard.org/courses/ap-physics-2/exam) has past questions with scoring guides.

**Try before you watch.** Pause as soon as the problem is on the screen. Say what stays the same, and only then press play.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [College Board: the course](https://apcentral.collegeboard.org/courses/ap-physics-2) | The list of units and topics, in their order |
| [College Board: the exam](https://apcentral.collegeboard.org/courses/ap-physics-2/exam) | Times, number of questions, weights, and the kinds of free response |
| [The official equation sheet](https://apcentral.collegeboard.org/media/pdf/ap-physics-2-equations-sheet.pdf) | The Formula Sheet note |
| [Laufer Physics](https://sites.google.com/view/lauferphysics/home) | The style of the worked examples, and many of the diagrams, by Jeff Laufer and used with permission |

## Who wrote the rest

An AI assistant wrote these notes for the game. The sources above set the facts about the exam. The explanations, the examples and the practice problems came from the AI's own general knowledge, in its own words. None of it is copied from a textbook.

> [!key] So check it
> An AI can sound sure and still be wrong. If a note disagrees with your teacher or textbook, **trust them**, and fix the note: press Edit, and the change is yours to keep.

## Using these in your own work

Cite the *original* source, not this game. Open the link, read the part you need, and name that page.
=== References/Picture Credits
Many of the diagrams in the example notes (30 of them) are by **Jeff Laufer**, from the course notes on [Laufer Physics](https://sites.google.com/view/lauferphysics/home), and are used with permission. A few were cropped or corrected for this world. The words, the problems and any mistakes in them are ours. For the full notes, blank versions to fill in and practice tests, go to that site.

The other diagrams were drawn for this world.
