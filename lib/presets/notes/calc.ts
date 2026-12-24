// The notes of the AP Calculus AB world (lib/presets/worlds.ts). "=== Unit/Note" starts each one.
export default String.raw`
=== Unit 1 Limits/Limits and Continuity
A **limit** is what a function heads toward, whether or not it gets there.

- The limit exists only if the left and right sides agree
- **Continuous at c:** f(c) exists, the limit exists, and they're equal

## Finding one
1. Plug in. Got a number? Done.
2. Got 0/0? Factor and cancel, or multiply by the conjugate
3. As x → ∞, compare the highest powers

**Know these:** sin x ÷ x → 1 and (1 − cos x) ÷ x → 0, as x → 0.

**Intermediate Value Theorem:** a continuous function takes every value between f(a) and f(b).
=== Unit 1 Limits/Unit 1 Practice
1. Limit of (x² − 9) ÷ (x − 3) as x → 3
2. Limit of (5x² + 1) ÷ (2x² − x) as x → ∞
3. Limit of sin(4x) ÷ x as x → 0
4. f is continuous, f(1) = −2 and f(4) = 6. Must f have a zero between them?

## Answers
1. Factor: (x + 3) → **6**
2. Same top power, so the ratio of the front numbers: **5/2**
3. **4**
4. **Yes**, by the Intermediate Value Theorem, since 0 is between −2 and 6. Say "f is continuous" to get the point.
=== Unit 2 Derivative Basics/The Derivative
f′(x) = the limit of [f(x + h) − f(x)] ÷ h as h → 0. It's the slope of the tangent line, and the instantaneous rate of change.

- Power: xⁿ → n·xⁿ⁻¹
- eˣ → eˣ, ln x → 1/x
- sin x → cos x, cos x → −sin x, tan x → sec²x
- Product: f′g + fg′
- Quotient: (f′g − fg′) ÷ g²

**Differentiable means continuous**, but not the other way round: |x| is continuous at 0 and has a corner there.

**Tangent line at a:** y − f(a) = f′(a)(x − a)
=== Unit 2 Derivative Basics/Unit 2 Practice
1. Derivative of 4x³ − 7x + 2
2. Derivative of x²·sin x
3. Derivative of x ÷ (x + 1)
4. Tangent line to y = x² at x = 3
5. The limit of [(2 + h)³ − 8] ÷ h as h → 0

## Answers
1. **12x² − 7**
2. **2x·sin x + x²·cos x**
3. [(x + 1) − x] ÷ (x + 1)² = **1 ÷ (x + 1)²**
4. Slope 6 through (3, 9): **y = 6x − 9**
5. It's the derivative of x³ at 2, in disguise: **12**
=== Unit 3 Chain Rule and More/Chain, Implicit, Inverse
**Chain rule:** derivative of f(g(x)) is f′(g(x)) · g′(x). Outside first, leave the inside alone, times the inside's derivative.

**Implicit:** differentiate both sides, and every y brings a dy/dx with it.
x² + y² = 25 → 2x + 2y·(dy/dx) = 0 → dy/dx = −x/y

**Inverse:** if g is f's inverse, g′(x) = 1 ÷ f′(g(x))

- arcsin x → 1 ÷ √(1 − x²)
- arctan x → 1 ÷ (1 + x²)

Forgetting the inside derivative is the most common mistake in the course.
=== Unit 3 Chain Rule and More/Unit 3 Practice
1. Derivative of (5x − 2)⁴
2. Derivative of sin(x²)
3. Derivative of e^(3x)
4. dy/dx for xy = 6
5. f(2) = 5 and f′(2) = 4. If g is f's inverse, what's g′(5)?

## Answers
1. **20(5x − 2)³**
2. **2x·cos(x²)**
3. **3e^(3x)**
4. y + x·dy/dx = 0, so **−y/x**
5. g(5) = 2, so 1 ÷ f′(2) = **1/4**
=== Unit 4 Using Derivatives/Motion, Related Rates, L'Hospital
- Position s, velocity v = s′, acceleration a = v′
- **Speeding up** when v and a have the same sign

## Related rates
1. Draw it, name the variables
2. Write an equation linking them
3. Differentiate with respect to **time**
4. *Then* put the numbers in

**Linear approximation:** f(x) ≈ f(a) + f′(a)(x − a)

**L'Hospital's rule:** for 0/0 or ∞/∞, take the derivative of top and bottom separately, then try the limit again. Show that both go to 0 (or ∞) first, or you lose a point.
=== Unit 4 Using Derivatives/Unit 4 Practice
1. s(t) = t³ − 6t². When is the particle at rest?
2. A circle's radius grows at 2 cm/s. How fast does the area grow when r = 5?
3. Estimate √4.1 using a tangent line at 4
4. Limit of (eˣ − 1) ÷ x as x → 0

## Answers
1. v = 3t² − 12t = 3t(t − 4), so **t = 0 and t = 4**
2. dA/dt = 2πr·dr/dt = 2π(5)(2) = **20π cm²/s**
3. 2 + (1/4)(0.1) = **2.025**
4. 0/0, so eˣ ÷ 1 → **1**
=== Unit 5 Analyzing Graphs/What f′ and f″ Tell You
| | Positive | Negative |
|---|---|---|
| f′ | f increasing | f decreasing |
| f″ | concave up | concave down |

- **Critical point:** f′ is 0 or doesn't exist
- f′ goes + to − : local max. − to + : local min.
- **Inflection point:** f″ *changes sign*. Zero alone isn't enough.
- **Absolute max or min on [a, b]:** check critical points **and both ends**

**Mean Value Theorem:** if f is continuous on [a, b] and differentiable inside, somewhere f′(c) equals the average slope.
=== Unit 5 Analyzing Graphs/Unit 5 Practice
1. Local max and min of f(x) = x³ − 3x
2. Where is its inflection point?
3. Absolute max of f on [0, 3]
4. Two numbers add to 20. What's their biggest product?

## Answers
1. f′ = 3x² − 3 = 0 at ±1. **Max at x = −1, min at x = 1**
2. f″ = 6x changes sign at **x = 0**
3. f(0) = 0, f(1) = −2, f(3) = 18. **18**, at the end point
4. x(20 − x): derivative 20 − 2x = 0, x = 10. **100**
=== Unit 6 Integrals/Integrals and the Fundamental Theorem
An integral adds up change. A **Riemann sum** estimates it with rectangles.

**Fundamental Theorem**
1. ∫ from a to b of f(x) dx = F(b) − F(a)
2. The derivative of ∫ from a to x of f(t) dt is f(x)

- ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C, for n ≠ −1
- ∫1/x dx = ln|x| + C
- ∫sec²x dx = tan x + C

**u-substitution** undoes the chain rule. Change the limits too, and you never have to change back.

On an increasing function, left sums are too small and right sums too big.
=== Unit 6 Integrals/Unit 6 Practice
1. ∫ from 0 to 2 of (3x² + 1) dx
2. ∫2x·cos(x²) dx
3. The derivative of ∫ from 1 to x of √(t³ + 1) dt
4. A left sum with 2 equal pieces for x² on [0, 4]

## Answers
1. x³ + x from 0 to 2 = **10**
2. Let u = x²: **sin(x²) + C**
3. **√(x³ + 1)**
4. Width 2, heights f(0) = 0 and f(2) = 4: **8**. The real area is 64/3, about 21.3.
=== Unit 7 Differential Equations/Slope Fields and Separation
A **differential equation** describes how something changes. A **slope field** draws a tiny tangent at each point.

## Separation of variables
1. All the y's with dy, all the x's with dx
2. Integrate both sides. **+ C right away**
3. Use the starting point to find C
4. Solve for y

**Exponential growth:** dy/dt = ky means y = y₀·e^(kt)

If you don't separate, you get no points for the question, and forgetting the + C costs most of them. It's worth doing slowly.
=== Unit 7 Differential Equations/Unit 7 Practice
1. Solve dy/dx = 2xy, with y(0) = 3
2. Solve dy/dx = x ÷ y, with y(0) = 2
3. A culture doubles every 5 hours. Find k.

## Answers
1. dy/y = 2x dx, so ln|y| = x² + C, and **y = 3e^(x²)**
2. y dy = x dx, so y²/2 = x²/2 + 2, and **y = √(x² + 4)**. Take the positive root because y(0) is positive.
3. 2 = e^(5k), so k = ln 2 ÷ 5, about **0.139** per hour
=== Unit 8 Using Integrals/Area, Volume, Average
- **Average value:** 1 ÷ (b − a) × ∫f(x) dx
- **Displacement:** ∫v dt. **Distance:** ∫|v| dt
- **Area between curves:** ∫(top − bottom) dx

## Volumes
- **Disk:** π∫R² dx
- **Washer:** π∫(R² − r²) dx. Square each one *before* subtracting.
- **Cross-sections:** ∫(area of one slice) dx. Squares: side². Semicircles: (π/8)·diameter².

Spinning around y = −1? Every radius gets 1 longer. Always sketch it first and mark where the curves cross.
=== Unit 8 Using Integrals/Unit 8 Practice
1. Average value of x² on [0, 3]
2. Area between y = x and y = x²
3. Volume when y = √x, from 0 to 4, spins around the x-axis
4. v(t) = t − 2 on [0, 4]. Find displacement and distance.

## Answers
1. (1/3)(9) = **3**
2. They cross at 0 and 1: 1/2 − 1/3 = **1/6**
3. π∫x dx = **8π**
4. Displacement **0**. Distance: two triangles of area 2, so **4**
=== Unit Review/The Exam
| Part | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 45 | 1 h 45 min | 50% |
| Free response | 6 | 1 h 30 min | 50% |

Each half has a part with a calculator and a part without.

- Calculator answers to **3 decimal places**
- Write the setup before the number. The integral itself earns points.
- "Justify" means a theorem **and** its conditions, or a sign change in f′
- Put units on rates
- Don't simplify. 2(3) + 1 is a fine answer, and you can't slip up on it.

Check the current format on the College Board's site.
`;
