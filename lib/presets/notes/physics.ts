// The notes of the AP Physics 1 world (lib/presets/worlds.ts). "=== Unit/Note" starts each one.
export default String.raw`
=== Unit 1 Kinematics/Describing Motion
- **Displacement** and **velocity** have direction. Distance and speed don't.

**Constant acceleration only:**
- v = v₀ + at
- x = x₀ + v₀t + ½at²
- v² = v₀² + 2a(x − x₀)

## Graphs
| Graph | Slope | Area |
|---|---|---|
| Position-time | Velocity | |
| Velocity-time | Acceleration | Displacement |
| Acceleration-time | | Change in velocity |

**Projectiles:** across and down are separate, linked only by time. At the top, vertical velocity is 0 but acceleration is still g.
=== Unit 1 Kinematics/Unit 1 Practice
Use g = 10 m/s².

1. A car goes from rest to 20 m/s in 5 s. How far?
2. A ball is thrown up at 30 m/s. How high?
3. A ball rolls off a 5 m table at 4 m/s. Where does it land?
4. Drop one ball and throw another sideways. Which lands first?

## Answers
1. a = 4, ½(4)(25) = **50 m**
2. v² ÷ 2g = 900 ÷ 20 = **45 m**
3. t = 1 s, so **4 m** out
4. **Together**
=== Unit 2 Forces/Newton's Laws
1. No net force, no change in velocity
2. **a = Fnet ÷ m**
3. Forces come in pairs, equal and opposite, on **different** objects

## Free-body diagrams
Draw only forces **on** the object, starting at the dot. No "force of motion".

- Weight: mg, down
- Normal: perpendicular to the surface, not always mg
- Friction: at most μN, against sliding
- Spring: kx
- **On a ramp:** mg sin θ down the slope, mg cos θ into it

**Circles:** the net force points to the center and equals mv² ÷ r. Gravity: F = Gm₁m₂ ÷ r².
=== Unit 2 Forces/Unit 2 Practice
Use g = 10 m/s².

1. A 5 kg box is pushed with 30 N against 10 N of friction. Acceleration?
2. A 60 kg person in an elevator accelerating up at 2 m/s². What does the scale read?
3. The Earth pulls you with 600 N. What's the reaction force?
4. Double the distance between two planets. What happens to gravity?

## Answers
1. 20 ÷ 5 = **4 m/s²**
2. N = m(g + a) = **720 N**
3. **You pull the Earth** with 600 N. It isn't the normal force.
4. **One quarter**
=== Unit 3 Work and Energy/Energy Is Conserved
- **Work** = Fd cos θ. A force at right angles to the motion does none.
- **Kinetic:** ½mv²
- **Gravitational potential:** mgh. **Spring:** ½kx²
- **Work-energy theorem:** net work = change in kinetic energy
- **Power** = work ÷ time = Fv

If only gravity and springs do work, **K + U stays the same**. Friction turns some into heat, so subtract it.

**Choosing a method:** asked about *time*? Use kinematics. Asked about *speed at a height*? Use energy, because the path doesn't matter.
=== Unit 3 Work and Energy/Unit 3 Practice
Use g = 10 m/s².

1. A coaster starts at rest 20 m up, no friction. How fast at the bottom?
2. You carry a box across a level floor. How much work do you do on it against gravity?
3. Double a car's speed. What happens to its stopping distance?
4. A motor lifts 100 kg by 6 m in 10 s. Power?

## Answers
1. √(2 × 10 × 20) = **20 m/s**
2. **Zero**. The force is up, the motion is across.
3. **Four times** as long
4. 6,000 J ÷ 10 s = **600 W**
=== Unit 4 Momentum/Collisions
**p = mv.** **Impulse** = FΔt = Δp, the area under a force-time graph.

With no outside net force, total momentum is conserved. **Always**, in every kind of collision.

| Collision | Momentum | Kinetic energy |
|---|---|---|
| Elastic | Conserved | Conserved |
| Inelastic | Conserved | Some lost |
| Perfectly inelastic (they stick) | Conserved | Most lost |

**Airbags** make the same change in momentum take longer, so the force is smaller.

The **center of mass** moves as if nothing happened inside the system. Momentum is a vector: pick a positive direction and stick to it.
=== Unit 4 Momentum/Unit 4 Practice
1. A 2 kg cart at 6 m/s hits and sticks to a 1 kg cart at rest. Final speed?
2. How much kinetic energy was lost?
3. A 0.15 kg ball arrives at 40 m/s and leaves the bat at 40 m/s the other way. Impulse?
4. You throw a ball while standing on ice. What happens?

## Answers
1. 12 ÷ 3 = **4 m/s**
2. 36 − 24 = **12 J**
3. 0.15 × 80 = **12 N·s**. The change is 80, not 0.
4. You slide **backward**. Total momentum stays zero.
=== Unit 5 Torque/Rotation
Every idea about motion has a spinning twin.

| Straight | Spinning |
|---|---|
| x, v, a | θ, ω, α |
| Mass m | Rotational inertia I |
| Force F | Torque τ |
| F = ma | τ = Iα |

- **τ = rF sin θ.** Push far from the hinge, at a right angle.
- v = rω
- **Rotational inertia** is larger when mass is further out. A hoop is harder to spin than a disk of the same mass and size.

**Balanced** means forces add to zero **and** torques add to zero. Pick your pivot where an unknown force acts, so it drops out.
=== Unit 5 Torque/Unit 5 Practice
1. A 30 kg child sits 2 m from a seesaw's middle. Where does a 40 kg child balance them?
2. A 10 N force acts on a 0.3 m wrench, at a right angle. Torque?
3. τ = 6 N·m on I = 2 kg·m². Angular acceleration?
4. Why are door handles far from the hinges?

## Answers
1. 30 × 2 = 40 × d, so **1.5 m**
2. **3 N·m**
3. **3 rad/s²**
4. A bigger r gives **more torque** for the same push
=== Unit 6 Rotating Energy/Rolling and Angular Momentum
- **Rotational kinetic energy:** ½Iω²
- Rolling without slipping has both kinds: ½mv² + ½Iω²
- **Angular momentum:** L = Iω, or mvr for a small thing moving past a point
- With no outside torque, **L is conserved**

## Two classics
- **Skater pulls in her arms:** I drops, ω rises, L stays. Kinetic energy goes *up*, because her muscles do work.
- **Race down a ramp:** sphere beats disk beats hoop. Mass and radius don't matter, only how the mass is spread.

**Satellites:** closer in means faster, and energy K + U is negative while in orbit.
=== Unit 6 Rotating Energy/Unit 6 Practice
1. A skater halves her rotational inertia. What happens to ω?
2. And to her kinetic energy?
3. A solid ball and a hoop roll down together. Which wins?
4. A child walks to the middle of a spinning merry-go-round. What happens?

## Answers
1. **Doubles**, since Iω stays the same
2. ½ × (I/2) × (2ω)² = **doubles**
3. The **ball**. Less of its energy goes into spinning.
4. Rotational inertia drops, so it spins **faster**
=== Unit 7 Oscillations/Simple Harmonic Motion
It happens when the restoring force grows with distance from the middle: F = −kx.

- **Spring:** T = 2π√(m ÷ k)
- **Pendulum:** T = 2π√(L ÷ g), for small swings
- f = 1 ÷ T
- x = A cos(2πft)

| Where | Speed | Force and acceleration | Energy |
|---|---|---|---|
| Middle | Most | Zero | All kinetic |
| Ends | Zero | Most | All potential |

**Amplitude doesn't change the period.** A pendulum's mass doesn't either.

Total energy: ½kA². Double the amplitude and the energy goes up four times.
=== Unit 7 Oscillations/Unit 7 Practice
1. Four times the mass on a spring. What happens to the period?
2. Take a pendulum clock to the Moon. Fast or slow?
3. k = 200 N/m, A = 0.1 m. What's the total energy?
4. Where is the acceleration biggest?

## Answers
1. √4 = 2, so it **doubles**
2. **Slow**. g is smaller, so the period is longer.
3. ½ × 200 × 0.01 = **1 J**
4. At the **ends**
=== Unit 8 Fluids/Pressure and Flow
- **Density:** ρ = m ÷ V
- **Pressure:** P = F ÷ A. At depth h: P = P₀ + ρgh. The container's shape doesn't matter.
- **Buoyant force** = ρ(fluid) × V(under water) × g, the weight of the fluid pushed aside
- **Floats** if it's less dense than the fluid. The share under water = object's density ÷ fluid's.

## Moving fluids
- **Continuity:** A₁v₁ = A₂v₂. Narrow pipe, faster flow.
- **Bernoulli:** P + ½ρv² + ρgy stays the same. Faster means **lower** pressure, at the same height.
- Out of a hole at depth h: v = √(2gh)
=== Unit 8 Fluids/Unit 8 Practice
Use g = 10 m/s² and water = 1000 kg/m³.

1. How much extra pressure is there 5 m down?
2. A block of density 600 floats in water. How much is under?
3. A pipe narrows to half its area. What happens to the speed?
4. A 0.002 m³ stone is under water. What's the buoyant force?

## Answers
1. 1000 × 10 × 5 = **50,000 Pa**
2. **60%**
3. It **doubles**
4. 1000 × 0.002 × 10 = **20 N**
=== Unit Review/The Exam
| Part | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 40 | 80 min | 50% |
| Free response | 4 | 100 min | 50% |

The four free-response questions: mathematical routines, translating between representations, experimental design, and qualitative/quantitative translation.

- Start from a **named principle**: "By conservation of energy..."
- Solve with letters, and put numbers in last
- For an experiment, say what you measure, with what, and **what you'd graph** to get a straight line
- Check the units and whether the size makes sense

You may use a calculator and formula sheet. Check the current format on the College Board's site.
`;
