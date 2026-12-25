=== Unit 1 Limits/What a Limit Is
A limit asks: **what y-value is the graph heading toward** as x gets close to a number? It doesn't care what happens *at* the number.

![[limit.svg|The dot at 4.4 changes nothing about the limit]]

## Reading limits from a graph

Put a finger on each side and slide toward x = a.

- **From the left:** lim x→a⁻
- **From the right:** lim x→a⁺
- If both fingers reach the same height, that's the limit. If not, the limit **does not exist** (DNE).

## Finding limits with algebra

Always **plug in first**.

1. You get a number: done
2. You get 0/0: there's more work. Factor, multiply by the conjugate, or use L'Hospital's Rule (Unit 4).
3. You get (not zero)/0: it runs off to ∞ or −∞, so check each side

> **Factor.** lim x→3 of (x² − 9)/(x − 3)
> = lim (x − 3)(x + 3)/(x − 3) = lim (x + 3) = **6**

> **Conjugate.** lim x→0 of (√(x + 4) − 2)/x
> Multiply top and bottom by (√(x + 4) + 2): the top becomes x + 4 − 4 = x.
> = lim 1/(√(x + 4) + 2) = **1/4**

## Two to memorize

- lim x→0 of (sin x)/x = **1**
- lim x→0 of (1 − cos x)/x = **0**

> lim x→0 of sin(5x)/x = 5 · sin(5x)/(5x) = **5**

## Squeeze Theorem

If g(x) ≤ f(x) ≤ h(x) near a, and g and h both go to L, then f does too. Classic: x²·sin(1/x) is trapped between −x² and x², so its limit at 0 is **0**.
=== Unit 1 Limits/Continuity and the IVT
## Continuous at x = a means three things

1. f(a) exists
2. lim x→a f(x) exists (left = right)
3. They're **equal**

On a free-response question, write all three with the actual numbers.

![[discontinuities.svg|Know these three by sight]]

## Making a piecewise function continuous

> f(x) = x² + k for x < 2, and 3x + 1 for x ≥ 2. Find k.
> Left: 4 + k. Right: 7. Set them equal: **k = 3**.

## Limits at infinity (horizontal asymptotes)

Compare the *fastest-growing* terms:

| Top vs. bottom | Limit as x→∞ |
|---|---|
| Bottom grows faster | 0 |
| Same power | Ratio of the leading coefficients |
| Top grows faster | ∞ or −∞ |

Growth, slow to fast: **ln x, then powers of x, then eˣ**.

> **Trap:** (3x)/√(x² + 1). As x→∞ it's 3. As x→**−∞** it's **−3**, because √(x²) = |x|. A function can have two horizontal asymptotes.

## Intermediate Value Theorem (IVT)

If f is **continuous** on [a, b] and N is between f(a) and f(b), then f(c) = N for some c in between.

> *Reading speed R is differentiable, R(8) = 150 and R(10) = 162. Must R(c) = 155 for some c?*
>
> **Full-credit answer:** "R is differentiable, so R is **continuous** on [8, 10]. R(8) = 150 < **155** < 162 = R(10). By the **IVT**, there's a c in (8, 10) with R(c) = 155."

Graders say the usual reason for losing this point is not *saying* that it's continuous, or not showing that 155 is **between** the two values.
=== Unit 1 Limits/Practice and Answers
Cover the answers. Do them with a pencil.

1. lim x→2 of (x² + x − 6)/(x − 2)
2. lim x→0 of sin(3x)/(4x)
3. lim x→∞ of (5x² − 1)/(2x² + 7x)
4. lim x→−∞ of (2x)/√(9x² + 4)
5. lim x→1⁻ of 1/(x − 1)
6. For which k is f(x) = kx + 2 (x ≤ 1), x² + 4 (x > 1) continuous?
7. f is continuous, f(0) = −3, f(4) = 5. What must be true?
8. lim x→4 of (x − 4)/(√x − 2)

## Answers

1. (x + 3)(x − 2)/(x − 2) → **5**
2. (3/4)·[sin(3x)/(3x)] → **3/4**
3. Same power: **5/2**
4. √(9x²) = 3|x| = −3x when x is negative: 2x/(−3x) = **−2/3**
5. The bottom is a tiny negative number: **−∞**
6. k + 2 = 5, so **k = 3**
7. By the IVT, f(c) = 0 (or any value from −3 to 5) somewhere in (0, 4)
8. Factor the top: (√x − 2)(√x + 2). → **4**

## Common mistakes

- Stopping at 0/0 and writing "DNE". It means *do more work*.
- Dropping "lim" too soon. Keep writing lim x→a until you've plugged in.
- Writing "= ∞/∞". Never put that in an answer; graders take it as wrong notation.
- Confusing f(2) with the limit at 2
=== Unit 2 Derivatives/Notes 1, Derivatives and Differentiability
**How to use these notes.** Where there's a gap, fill it in on paper *before* you open the line under it. The first example of each kind is worked. The rest are yours.

## Average rate, then instant rate

A ball has rolled **t²** meters after t seconds. Its *average* speed from t = 3 to a bit later:

| From 3 to | Work | Average speed |
|---|---|---|
| 4 | (16 − 9)/1 | 7 |
| 3.5 | (12.25 − 9)/0.5 | 6.5 |
| 3.1 | (9.61 − 9)/0.1 | 6.1 |
| 3.01 | (9.0601 − 9)/0.01 | 6.01 |

> [!question] Fill in the gaps
> The speeds are heading for ______ . Each one is 6 plus the ______ .

> [!answer]- Check
> **6**, and the **gap**. With a gap of h: [(3 + h)² − 9]/h = (6h + h²)/h = 6 + h. As h shrinks to 0, that leaves 6.

![[tangent.svg|The red line through two points swings toward the green line, which touches at one]]

> [!key] Definition of the derivative
> f ′(x) = lim h→0 of **[f(x + h) − f(x)] / h**
> It's the slope of the tangent line, and the instant rate of change. Learn this one by heart.

> [!question] Fill in the gaps
> The fraction is the slope of the ______ line. After the limit, it's the slope of the ______ line.
> Putting h = 0 straight in always gives ______ , so you must ______ first.

> [!answer]- Check
> **secant**, **tangent**, **0/0**, **simplify**.

## Using the definition

**Example 1 (worked).** f(x) = x² − 4x. Find f ′(x) from the definition.

1. Write it: [(x + h)² − 4(x + h) − (x² − 4x)] / h
2. Multiply out: [x² + 2xh + h² − 4x − 4h − x² + 4x] / h
3. Everything without an h cancels: [2xh + h² − 4h] / h
4. Divide by h: 2x + h − 4
5. Let h → 0: **f ′(x) = 2x − 4**

*Step 3 is your check. If a term with no h is left over, there's a sign mistake in step 2.*

> [!question] Example 2
> f(x) = 3x² + x. Use the definition.

> [!answer]- Check
> [3(x + h)² + (x + h) − 3x² − x]/h = [6xh + 3h² + h]/h = 6x + 3h + 1 → **6x + 1**

> [!question] Example 3
> f(x) = 1/x. Use the definition.

> [!hint]- Fractions inside a fraction
> Put 1/(x + h) − 1/x over the common denominator x(x + h) first.

> [!answer]- Check
> 1/(x + h) − 1/x = [x − (x + h)] / [x(x + h)] = −h / [x(x + h)]
> Divide by h: −1/[x(x + h)] → **−1/x²**

> [!question] Example 4. Read the limit backwards
> lim h→0 of [√(9 + h) − 3] / h is some f ′(a). What are f and a? Then find it.

> [!hint]- To find it
> Multiply top and bottom by √(9 + h) + 3.

> [!answer]- Check
> **f(x) = √x and a = 9**, since √9 = 3.
> [(9 + h) − 9] / [h(√(9 + h) + 3)] = 1/(√(9 + h) + 3) → **1/6**

## Tangent lines

> [!question] Fill in the gaps
> A line needs a ______ and a ______ . For the tangent at x = a, those are ______ and ______ .

> [!answer]- Check
> **point**, **slope**, **(a, f(a))**, **f ′(a)**. So: y − f(a) = f ′(a)(x − a)

**Example 5 (worked).** Tangent to f(x) = x² − 4x at x = 3.

- Point: f(3) = 9 − 12 = −3
- Slope: f ′(3) = 2(3) − 4 = 2
- Line: **y + 3 = 2(x − 3)**. *Stop there. On the exam you don't need to rearrange it.*

> [!question] Example 6
> Where on f(x) = x² − 4x is the tangent parallel to y = 6x + 1? Write that tangent line.

> [!answer]- Check
> Parallel means equal slopes: 2x − 4 = 6, so x = 5. Point (5, 5). Line: **y − 5 = 6(x − 5)**

## When there's no derivative

![[no-derivative.svg|Four ways to have no derivative at a point]]

> [!question] Fill in the gaps
> **Corner:** the slopes from the left and right are ______ .
> **Cusp:** the slopes go to ______ on one side and ______ on the other.
> **Vertical tangent:** both sides go to ______ .
> **Break:** the function isn't ______ there.

> [!answer]- Check
> **different numbers** · **+∞** and **−∞** · **the same infinity** · **continuous**

> [!key] Differentiable means continuous
> If f ′(a) exists, then f is continuous at a.
> The other way round is **not** always true: a corner is continuous, with no derivative.

> [!question] Example 7
> What happens at x = 0? (a) y = |x|  (b) y = x^(2/3)  (c) y = x^(1/3)  (d) y = 1/x

> [!hint]- For (b) and (c)
> The slopes are 2/(3·x^(1/3)) and 1/(3·x^(2/3)). What *sign* is each, just left of 0?

> [!answer]- Check
> (a) **corner**, slopes −1 and 1. (b) **cusp**, −∞ on the left and +∞ on the right. (c) **vertical tangent**, +∞ on both sides. (d) **break**.

**Example 8.** f(x) = x² + x for x ≤ 1, and ax + b for x > 1. Find a and b so f is differentiable at 1.

> [!question] Fill in the gaps, then solve
> Two things must match at x = 1: the ______ and the ______ .

> [!answer]- Check
> **Heights** and **slopes**.
> Slopes: 2(1) + 1 = 3, so **a = 3**. Heights: 2 = 3 + b, so **b = −1**.

> [!mistake] What's missing?
> "The slopes match at x = 1, so f is differentiable at x = 1."

> [!answer]- Check
> **Continuity.** Two pieces can be equally steep and still not meet. Check the heights first, and say so in your answer.
=== Unit 2 Derivatives/Notes 2, Derivative Rules
> [!question] Warm up
> Write the definition of f ′(x) without looking.

> [!answer]- Check
> lim h→0 of [f(x + h) − f(x)] / h

## The rules

From the definition, x² gives 2x and x³ gives 3x². The same steps work for any power.

> [!question] Fill in the gaps
> **Constant:** (c)′ = ______
> **Power:** (xⁿ)′ = ______
> **Constant multiple:** (c·f)′ = ______
> **Sum:** (f + g)′ = ______

> [!answer]- Check
> **0** · **n·xⁿ⁻¹** · **c·f ′** · **f ′ + g′**

**Why does the power come down?** (x + h)⁴ is four brackets multiplied. To get exactly one h, take it from one of the **4** brackets and take x from the other **3**. That gives 4x³h. Terms with more h's still have an h after dividing, so they vanish.

> [!key] Rewrite first
> The power rule only works on powers. Before anything else:
> √x = x^(1/2)  ·  ∛x = x^(1/3)  ·  5/x³ = 5x⁻³  ·  split up (a + b)/x

## Finding derivatives

**Example 1 (worked).**

(a) y = 5x⁴ − 3x² + 8
y′ = **20x³ − 6x**

(b) y = 2/x³ = 2x⁻³
y′ = −6x⁻⁴ = **−6/x⁴**. *One less than −3 is −4.*

(c) y = 6∛x = 6x^(1/3)
y′ = 2x^(−2/3) = **2 / x^(2/3)**

(d) y = (x³ − 4x)/x² = x − 4x⁻¹
y′ = 1 + 4x⁻² = **1 + 4/x²**

> [!question] Example 2
> (a) y = x⁵/5 − 2x + π²
> (b) y = 4√x − 1/(2x)
> (c) y = (2x − 3)²
> (d) y = x²·√x

> [!hint]- Rewrite each one
> (a) π² is just a number. (b) 1/(2x) is ½·x⁻¹. (c) Multiply it out. (d) Add the powers.

> [!answer]- Check
> (a) **x⁴ − 2**
> (b) **2/√x + 1/(2x²)**
> (c) 4x² − 12x + 9 → **8x − 12**
> (d) x^(5/2) → **(5/2)·x^(3/2)**

## Horizontal tangents

> [!question] Example 3
> Find the *points* where y = 2x³ − 3x² − 12x + 5 has a horizontal tangent.

> [!hint]- Horizontal means...
> slope 0. Solve y′ = 0, then find each y from the *original* equation.

> [!answer]- Check
> y′ = 6x² − 6x − 12 = 6(x − 2)(x + 1) = 0, so x = 2 and x = −1.
> Points: **(2, −15) and (−1, 12)**

## Higher derivatives

The derivative of f ′ is the **second derivative**, f ″ or d²y/dx².

> [!question] Example 4
> y = x⁴ − 2x³ + 5x. Find y′, y″ and y‴.

> [!answer]- Check
> y′ = 4x³ − 6x² + 5 · y″ = 12x² − 12x · y‴ = 24x − 12

## Motion on a line

> [!question] Fill in the gaps
> Velocity is the derivative of ______ . Acceleration is the derivative of ______ .
> Speed is the ______ of velocity.
> The object speeds up when velocity and acceleration have ______ signs.

> [!answer]- Check
> **position** · **velocity** · **absolute value** · **the same**

**Example 5.** s(t) = t³ − 6t² + 9t, in meters, for t ≥ 0 seconds.

> [!question] Do each part
> (a) Find v(t) and a(t).
> (b) When is the object at rest?
> (c) Which way is it moving at t = 2? Give a reason.
> (d) At t = 2.5, is it speeding up or slowing down? Give a reason.

> [!answer]- Check
> (a) **v = 3t² − 12t + 9** and **a = 6t − 12**
> (b) 3(t − 1)(t − 3) = 0 → **t = 1 and t = 3 seconds**
> (c) **Left**, because v(2) = −3 is negative.
> (d) **Slowing down**, because v(2.5) = −2.25 and a(2.5) = 3 have *opposite signs*.

The reason is worth points of its own. "Slowing down" with no reason gets no credit.

## A table instead of a formula

W(t) is the water in a leaking tank, in liters, after t minutes.

| t | 0 | 4 | 10 | 12 |
|---|---|---|---|---|
| W | 80 | 68 | 41 | 35 |

> [!question] Example 6
> (a) Estimate W ′(7). Show the work, with units.
> (b) Say what it means in one sentence.

> [!answer]- Check
> (a) (41 − 68)/(10 − 4) = **−4.5 liters per minute**
> (b) "**At t = 7 minutes**, the **amount of water** is **decreasing** at about **4.5 liters per minute**." Say when, what, which way, and how fast.

> [!mistake] What went wrong?
> "The derivative of 3ˣ is x·3ˣ⁻¹."

> [!answer]- Check
> The power rule needs the variable in the **base**, like x³. Here it's in the **exponent**. That's a different rule, in Notes 4.
=== Unit 2 Derivatives/Notes 3, Product and Quotient Rules
> [!question] Warm up
> Differentiate 7x⁴ − 3/x.

> [!answer]- Check
> 28x³ + 3/x²

## The product rule

Can you just multiply the two derivatives? **Test it** on x · x², which is x³.

> [!question] Fill in the gaps
> The true derivative of x³ is ______ . Multiplying the derivatives gives 1 · 2x = ______ . So the idea is ______ .

> [!answer]- Check
> **3x²**, **2x**, **wrong**.

Here's what really happens. A rectangle has sides f and g, and both grow a little:

![[product-strips.svg|Two strips of new area, and a corner too small to matter]]

> [!key] Product rule
> (f·g)′ = **f ′·g + f·g′**
> One strip for each side that grows.

**Example 1 (worked).** y = (2x³ − 1)(x² + 4)

- f = 2x³ − 1 and f ′ = 6x²
- g = x² + 4 and g′ = 2x
- y′ = **6x²(x² + 4) + (2x³ − 1)(2x)**

> [!question] Example 2
> y = √x·(x² − 6)

> [!answer]- Check
> **(x² − 6)/(2√x) + √x·(2x)**. You can leave it like that.

## The quotient rule

If q = f/g, then q·g = f. Use the product rule on that and solve for q′:

> [!key] Quotient rule
> (f/g)′ = **(f ′·g − f·g′) / g²**
> The order matters, because of the minus.

**Example 3 (worked).** y = (3x − 1)/(x² + 2)

- f = 3x − 1 and f ′ = 3
- g = x² + 2 and g′ = 2x
- y′ = [3**(**x² + 2**)** − **(**3x − 1**)**(2x)] / (x² + 2)²
- Top: 3x² + 6 − 6x² + 2x, so y′ = **(−3x² + 2x + 6)/(x² + 2)²**

*Those brackets are where most points are lost. The minus has to reach both terms.*

> [!question] Example 4
> (a) y = x/(x + 1)  (b) y = x²/(2x − 5)

> [!answer]- Check
> (a) [(x + 1) − x]/(x + 1)² = **1/(x + 1)²**
> (b) [2x(2x − 5) − x²·2]/(2x − 5)² = **(2x² − 10x)/(2x − 5)²**

> [!question] Example 5
> Find the tangent line to y = (x² + 2)/(x − 1) at x = 2.

> [!answer]- Check
> Point: y = 6/1 = 6.
> Slope: [2x(x − 1) − (x² + 2)]/(x − 1)² at x = 2 is (4 − 6)/1 = −2.
> Line: **y − 6 = −2(x − 2)**

## Do you even need a rule?

> [!question] Sort these: power rule, product rule or quotient rule?
> (a) 5/x²  (b) (x² + 1)/x  (c) x/(x² + 1)  (d) (x + 2)(x − 2)  (e) x²·eˣ

> [!answer]- Check
> (a) **Power:** 5x⁻². (b) **Power:** split into x + x⁻¹. (c) **Quotient.** You can't split a sum on the *bottom*. (d) **Power:** it's x² − 4. (e) **Product.**

## From a table

No formulas this time. It's one of the most common AP questions.

| x | f | f ′ | g | g′ |
|---|---|---|---|---|
| 2 | 3 | −2 | 4 | 5 |

**Example 6, part (a) worked.** h = f·g. Find h′(2).

- Rule in letters: h′ = f ′g + fg′
- Then numbers: (−2)(4) + (3)(5) = **7**

> [!question] Parts (b), (c) and (d)
> (b) k = f/g. Find k′(2).
> (c) m = x²·f. Find m′(2).
> (d) n = f/x. Find n′(2).

> [!hint]- For (c) and (d)
> x² and x are functions too. At x = 2, x² is 4 and its derivative 2x is 4.

> [!answer]- Check
> (b) [(−2)(4) − (3)(5)]/4² = **−23/16**
> (c) 2x·f + x²·f ′ = 4(3) + 4(−2) = **4**
> (d) (f ′·x − f·1)/x² = (−4 − 3)/4 = **−7/4**
=== Unit 2 Derivatives/Notes 4, Trig, Exponentials and Logs
> [!question] Warm up
> If f(1) = 2, f ′(1) = 5, g(1) = 3 and g′(1) = −1, find (f·g)′(1).

> [!answer]- Check
> 5·3 + 2·(−1) = **13**

## Sine and cosine

![[sine-slopes.svg|Top: sin x with its slope marked. Bottom: those slopes, plotted.]]

> [!question] Fill in the gaps
> The slopes of sin x go 1, 0, −1, 0, 1. That's the graph of ______ .
> Just after x = 0, cos x is going ______ , so its derivative needs a ______ sign.

> [!answer]- Check
> **cos x** · **down** · **minus**

> [!key] Learn these six
> (sin x)′ = cos x  ·  (cos x)′ = −sin x
> (tan x)′ = sec² x  ·  (cot x)′ = −csc² x
> (sec x)′ = sec x tan x  ·  (csc x)′ = −csc x cot x
> The ones that start with **c** have the minus.

> [!question] Example 1. Show where tan comes from
> Use the quotient rule on sin x / cos x.

> [!answer]- Check
> [cos x·cos x − sin x·(−sin x)]/cos² x = (cos² x + sin² x)/cos² x = 1/cos² x = **sec² x**

## Exponentials and logs

The definition on aˣ gives aˣ · (aʰ − 1)/h. The second part has no x, so it's just a number:

| Base | That number |
|---|---|
| 2 | 0.693 |
| **e = 2.718...** | **1** |
| 3 | 1.099 |

> [!question] Fill in the gaps
> For base e, the slope always equals the ______ . For any other base, multiply by ______ .

> [!answer]- Check
> **height** · **ln a**. (ln 2 = 0.693 and ln 3 = 1.099.)

> [!key] And these four
> (eˣ)′ = eˣ  ·  (aˣ)′ = aˣ·ln a  ·  (ln x)′ = 1/x  ·  (log_a x)′ = 1/(x·ln a)

## Finding derivatives

**Example 2 (worked).** y = 4 cos x − 3eˣ + 2 ln x

y′ = **−4 sin x − 3eˣ + 2/x**

> [!question] Example 3
> (a) y = x²·sin x
> (b) y = eˣ/x
> (c) y = x·ln x
> (d) y = 5ˣ + x⁵
> (e) y = sec x·tan x

> [!answer]- Check
> (a) **2x sin x + x² cos x**
> (b) (eˣ·x − eˣ)/x² = **eˣ(x − 1)/x²**
> (c) 1·ln x + x·(1/x) = **ln x + 1**
> (d) **5ˣ ln 5 + 5x⁴**. Two different rules!
> (e) **sec x tan² x + sec³ x**

> [!question] Example 4
> Where on [0, 2π] does y = x + 2 cos x have a horizontal tangent?

> [!answer]- Check
> 1 − 2 sin x = 0 → sin x = 1/2 → **x = π/6 and 5π/6**

> [!question] Example 5
> Find the tangent line to y = x·eˣ at x = 1.

> [!answer]- Check
> Point (1, e). y′ = eˣ + x·eˣ, so the slope is 2e. Line: **y − e = 2e(x − 1)**

> [!question] Example 6. Limits in disguise
> (a) lim h→0 of [e^(2 + h) − e²]/h  (b) lim h→0 of cos(π/2 + h)/h

> [!hint]- For (b)
> cos(π/2) = 0, so "− 0" is hiding on the top.

> [!answer]- Check
> (a) f = eˣ at 2: **e²**. (b) f = cos x at π/2: −sin(π/2) = **−1**

> [!question] Example 7
> Find the 49th derivative of sin x.

> [!hint]- Don't do 49 of them
> Do five and look for the pattern.

> [!answer]- Check
> sin → cos → −sin → −cos → sin. It repeats every **4**. 49 = 4·12 + 1, so it's the same as the first: **cos x**

> [!warning] Not yet
> sin(2x), e^(3x) and ln(x²) have something *inside*. These rules alone give the wrong answer. They need the chain rule, in Unit 3.
=== Unit 2 Derivatives/Practice 1, Finding Derivatives
**No calculator.** Do all twelve on paper, then check. Aim for under 20 minutes. If you miss one, the answer says where to look.

> [!question] 1.
> y = 7x³ − x + 4

> [!answer]- Check
> **21x² − 1** (Notes 2)

> [!question] 2.
> y = 3/x² + 2√x

> [!answer]- Check
> **−6/x³ + 1/√x** (Notes 2, rewrite first)

> [!question] 3.
> y = (x − 2)(x + 5)

> [!answer]- Check
> x² + 3x − 10 → **2x + 3** (Notes 2)

> [!question] 4.
> y = (4x³ − x²)/x

> [!answer]- Check
> 4x² − x → **8x − 1** (Notes 3, do you need a rule?)

> [!question] 5.
> y = x³·eˣ

> [!answer]- Check
> **3x²·eˣ + x³·eˣ** (Notes 3)

> [!question] 6.
> y = (1 − x)/(1 + x)

> [!answer]- Check
> [−(1 + x) − (1 − x)]/(1 + x)² = **−2/(1 + x)²**. Got 0 or −2x on top? Look at your brackets.

> [!question] 7.
> y = sin x·cos x

> [!answer]- Check
> **cos² x − sin² x** (Notes 4)

> [!question] 8.
> y = ln x / x²

> [!answer]- Check
> [(1/x)·x² − ln x·2x]/x⁴ = (x − 2x ln x)/x⁴ = **(1 − 2 ln x)/x³**

> [!question] 9.
> y = tan x / x

> [!answer]- Check
> **(x·sec² x − tan x)/x²**

> [!question] 10.
> y = x·2ˣ

> [!answer]- Check
> **2ˣ + x·2ˣ·ln 2** (Notes 4)

> [!question] 11.
> Find y″ if y = x·sin x.

> [!answer]- Check
> y′ = sin x + x cos x. y″ = cos x + cos x − x sin x = **2 cos x − x sin x**

> [!question] 12. Three things multiplied
> y = x²·eˣ·sin x

> [!hint]- Think of a box
> Three sides grow, one at a time.

> [!answer]- Check
> **2x·eˣ sin x + x²·eˣ sin x + x²·eˣ cos x**

**10 or more right:** go to Practice 2. **Fewer:** do the ones you missed again tomorrow, without looking.
=== Unit 2 Derivatives/Practice 2, Tables, Reasons and Graphs
The questions here are about *understanding*. Write full reasons, because that's where the points are.

## Part A: from a table

| x | f | f ′ | g | g′ |
|---|---|---|---|---|
| 1 | 2 | 3 | −1 | 4 |
| 3 | 5 | −2 | 2 | 1 |

> [!question] 1.
> h = f·g. Find h′(1).

> [!answer]- Check
> 3(−1) + 2(4) = **5**

> [!question] 2.
> k = g/f. Find k′(3).

> [!answer]- Check
> (g′f − g·f ′)/f² = [1·5 − 2·(−2)]/25 = **9/25**. Here *g* is on top.

> [!question] 3.
> p = f + x·g. Find p′(3).

> [!answer]- Check
> f ′ + (1·g + x·g′) = −2 + 2 + 3·1 = **3**

> [!question] 4.
> Use the tangent line to f at x = 3 to estimate f(3.1).

> [!answer]- Check
> y = 5 − 2(x − 3), so f(3.1) ≈ 5 − 0.2 = **4.8**

## Part B: true or false? Explain.

> [!question] 5.
> If f is continuous at 2, then f is differentiable at 2.

> [!answer]- Check
> **False.** |x − 2| is continuous at 2 but has a corner there.

> [!question] 6.
> If f ′(2) exists, then lim x→2 of f(x) = f(2).

> [!answer]- Check
> **True.** Differentiable means continuous, and that limit is what continuous means.

> [!question] 7.
> If f ′(x) = g′(x) for every x, then f = g.

> [!answer]- Check
> **False.** x² and x² + 5 have the same derivative. They can differ by a constant.

> [!question] 8.
> If f has a vertical tangent at a, then f isn't continuous at a.

> [!answer]- Check
> **False.** ∛x has a vertical tangent at 0 and is continuous there.

## Part C: corners and joins

> [!question] 9.
> f(x) = |x − 1| + x². Is it differentiable at x = 1? Give a reason.

> [!hint]- Get rid of the bars
> For x < 1, |x − 1| = 1 − x.

> [!answer]- Check
> **No.** From the left the slope is −1 + 2 = 1. From the right it's 1 + 2 = 3. They're different, so there's a **corner**.

> [!question] 10.
> f(x) = x³ for x ≤ 2, and kx² + c for x > 2. Find k and c so f is differentiable at 2.

> [!answer]- Check
> Slopes: 12 = 4k, so **k = 3**. Heights: 8 = 12 + c, so **c = −4**.

## Part D: in words

> [!question] 11.
> C(x) is the cost, in dollars, of making x kilograms of soap. Explain C′(50) = 4.

> [!answer]- Check
> "When 50 kg have been made, the cost is **increasing by about 4 dollars per kilogram**." It's *not* the cost of 50 kg, and it's not the average cost.

> [!question] 12.
> A plant's height H, in cm, on day t:
> H(0) = 3, H(2) = 7, H(5) = 16, H(9) = 20. Estimate H′(4), with units.

> [!answer]- Check
> 4 lies between 2 and 5: (16 − 7)/(5 − 2) = **3 cm per day**
=== Unit 2 Derivatives/Quiz, 20 Points
**25 minutes. No calculator. Close your notes.** Write your work as if someone will mark it. Then mark it yourself with [[Quiz Solutions]], point by point.

**1.** (2 points each) Find the derivative.

(a) y = 6x³ − 2/x

(b) y = x⁴·ln x

(c) y = eˣ/(x + 2)

(d) y = 3 sec x − π

**2.** (3 points) Use the **definition** of the derivative to find f ′(x) for f(x) = 2x² − x.

**3.** (3 points) Find the equation of the tangent line to y = x + sin x at x = π.

**4.** (3 points) f(x) = ax² + 1 for x ≤ 1, and 4x + b for x > 1. Find a and b so that f is differentiable at x = 1.

**5.** (3 points) A particle moves on a line with position s(t) = t³ − 9t² + 24t for t ≥ 0.

(a) When is the particle at rest?

(b) At t = 2.5, is it speeding up or slowing down? Give a reason.
=== Unit 2 Derivatives/Quiz Solutions
Only give yourself a point if it's *on your paper*. "I knew that" doesn't count on the real exam either.

## Question 1 (8 points)

(a) **18x² + 2/x²**
- 1 point for each term

(b) **4x³·ln x + x³**
- 1 point for using the product rule
- 1 point for the answer. x⁴·(1/x) is fine for the second term.

(c) [eˣ(x + 2) − eˣ]/(x + 2)² = **eˣ(x + 1)/(x + 2)²**
- 1 point for using the quotient rule
- 1 point for the answer. You don't have to simplify.

(d) **3 sec x tan x**
- 1 point for sec x tan x
- 1 point for π becoming 0

## Question 2 (3 points)

- 1 point: [2(x + h)² − (x + h) − (2x² − x)]/h
- 1 point: simplifies to 4x + 2h − 1
- 1 point: h → 0 gives **4x − 1**

*Used the power rule? That's 0 points, even with the right answer. It said "definition".*

## Question 3 (3 points)

- 1 point: the point is (π, π), since sin π = 0
- 1 point: y′ = 1 + cos x, which is 1 − 1 = 0 at π
- 1 point: the line is **y = π**

## Question 4 (3 points)

- 1 point: slopes match, 2a = 4
- 1 point: heights match, a + 1 = 4 + b
- 1 point: **a = 2 and b = −1**

## Question 5 (3 points)

(a) v = 3t² − 18t + 24 = 3(t − 2)(t − 4)
- 1 point: **t = 2 and t = 4**

(b) v(2.5) = −2.25 and a(2.5) = 6(2.5) − 18 = −3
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

| f | f ′ |
|---|---|
| xⁿ | n·xⁿ⁻¹ |
| constant | 0 |
| eˣ | eˣ |
| aˣ | aˣ · ln a |
| ln x | 1/x |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec² x |
| cot x | −csc² x |
| sec x | sec x tan x |
| csc x | −csc x cot x |

**Pattern:** the ones that start with "c" have a minus sign.

## Product rule

(f·g)′ = **f ′·g + f·g′**

> (x²·sin x)′ = 2x·sin x + x²·cos x

## Quotient rule

(f/g)′ = **(f ′·g − f·g′) / g²** ("low d-high minus high d-low, over low squared")

> (x/(x + 1))′ = (1·(x + 1) − x·1)/(x + 1)² = **1/(x + 1)²**

## Rewrite before you differentiate

- √x = x^(1/2), so the derivative is 1/(2√x)
- 5/x³ = 5x⁻³, so the derivative is −15x⁻⁴
- (x² + 1)/x = x + x⁻¹. No quotient rule needed!

## With a table instead of a formula

> f(3) = 2, f ′(3) = 5, g(3) = −1, g′(3) = 4. Find (fg)′(3).
> f ′g + fg′ = 5(−1) + 2(4) = **3**

These come up every year. Write the rule first, then the numbers.
=== Unit 3 Chain Rule and Friends/The Chain Rule
For a function inside a function: **derivative of the outside (leave the inside alone), times derivative of the inside.**

[f(g(x))]′ = **f ′(g(x)) · g′(x)**

> y = (x² + 1)⁵. Outside: ( )⁵. Inside: x² + 1.
> y′ = 5(x² + 1)⁴ · 2x = **10x(x² + 1)⁴**

> y = sin(3x²) → cos(3x²)·6x
>
> y = e^(x² − 4x) → e^(x² − 4x) · **(2x − 4)**. Keep the parentheses!
>
> y = ln(5x + 2) → 5/(5x + 2)
>
> y = sin²x = (sin x)² → 2 sin x cos x

## Chains inside chains

> y = cos³(2x) = [cos(2x)]³
> y′ = 3[cos(2x)]² · (−sin(2x)) · 2 = **−6 cos²(2x) sin(2x)**

Work from the outside in, one layer at a time.

## From a table

> g(2) = 5, g′(2) = 3, f ′(5) = 4, f ′(2) = 9. Find the derivative of f(g(x)) at 2.
> f ′(g(2))·g′(2) = f ′(**5**)·3 = 4·3 = **12**

The trap answer uses f ′(2) = 9. Go *through* g first.

## Common mistakes

- Forgetting the inside derivative: (sin 3x)′ is **3 cos 3x**
- Changing the inside: (ln(x²))′ isn't 1/(2x)
- Writing the derivative of eᵘ as u·eᵘ. It's eᵘ · u′. The graders single this one out.
=== Unit 3 Chain Rule and Friends/Implicit and Inverse
## Implicit differentiation

When y is tangled up with x. Take d/dx of everything, and **every time you differentiate a y, multiply by dy/dx**.

> x² + y² = 25
> 2x + 2y·(dy/dx) = 0
> dy/dx = **−x/y**

> x² + xy + y³ = 7
> 2x + [y + x(dy/dx)] + 3y²(dy/dx) = 0 *(product rule on xy!)*
> (x + 3y²)(dy/dx) = −2x − y
> dy/dx = **(−2x − y)/(x + 3y²)**

**Horizontal tangent:** top = 0. **Vertical tangent:** bottom = 0 (and top isn't). In 2025 many students set the *top* to zero for a vertical tangent.

## Second derivatives

> dy/dx = −x/y. Then d²y/dx² = [−1·y − (−x)(dy/dx)]/y² = (−y + x·(−x/y))/y²
> = −(y² + x²)/y³ = **−25/y³** *(because x² + y² = 25)*

## Derivative of an inverse

If g is the inverse of f: **g′(b) = 1 / f ′(g(b))**. In words: swap the point, flip the slope.

> f(2) = 7 and f ′(2) = 3. If g = f⁻¹, then g(7) = 2 and g′(7) = **1/3**.

## Inverse trig

| f | f ′ |
|---|---|
| arcsin x | 1/√(1 − x²) |
| arctan x | 1/(1 + x²) |
| arccos x | −1/√(1 − x²) |

> (arctan 4x)′ = 4/(1 + 16x²)

## Notation costs points

Write dy/dx, not "dy". Keep the "**= 0**" on the right side after differentiating. Use parentheses around everything multiplied by dy/dx.
=== Unit 3 Chain Rule and Friends/Practice and Answers
1. y = (3x − 2)⁴
2. y = e^(sin x)
3. y = x·ln(x²)
4. y = tan(√x)
5. x³ + y³ = 9. Find dy/dx at (1, 2).
6. sin y = x. Find dy/dx.
7. f(3) = −1, f ′(3) = 4, g = f⁻¹. Find g′(−1).
8. y = arcsin(2x)
9. h(x) = f(x³), f ′(8) = 5. Find h′(2).

## Answers

1. 12(3x − 2)³
2. cos x · e^(sin x)
3. ln(x²) + x·(2x/x²) = ln(x²) + 2
4. sec²(√x) / (2√x)
5. dy/dx = −x²/y² = **−1/4**
6. cos y (dy/dx) = 1, so **1/cos y**
7. g(−1) = 3, so 1/f ′(3) = **1/4**
8. 2/√(1 − 4x²)
9. f ′(x³)·3x² at 2 = f ′(8)·12 = **60**

## Which rule? A quick guide

| You see | Use |
|---|---|
| Two x-things multiplied | Product |
| A fraction you can't simplify | Quotient |
| Parentheses with something other than x inside | Chain |
| y's mixed with x's | Implicit |
| "g is the inverse of f" | Swap and flip |

Many problems need two. Decide the *outermost* step first: what would you do **last** if you were calculating it with numbers?
=== Unit 4 Using Derivatives/Motion and Units
| | Symbol | Is the derivative of |
|---|---|---|
| Position | s(t) or x(t) | |
| Velocity | v(t) | position |
| Acceleration | a(t) | velocity |

- **At rest:** v = 0
- **Moving right/up:** v > 0. **Left/down:** v < 0.
- **Changes direction:** v changes *sign* (v = 0 isn't enough)
- **Speed** is |v|

## Speeding up or slowing down?

**Same signs of v and a: speeding up. Different signs: slowing down.**

> v(2) = −3 and a(2) = −1. Speeding up, because v and a are **both negative**.

You must mention *both* signs. Only talking about acceleration is one of the most common lost points.

## Example

> x(t) = t³ − 6t² + 9t, for t ≥ 0
> v = 3t² − 12t + 9 = 3(t − 1)(t − 3). At rest at t = 1 and 3.
> v > 0 on (0, 1), v < 0 on (1, 3), v > 0 after 3. **Changes direction at both.**
> a = 6t − 12. At t = 2.5: v < 0 and a > 0, so it's **slowing down**.

## Explaining a derivative in words

Use this sentence: **"At** *time*, the *thing* **is** *increasing/decreasing* **at a rate of** *number and units*."

> C′(4) = −2.1, C in mg, t in hours: "At t = 4 hours, the amount of medicine in the blood is decreasing at a rate of 2.1 mg per hour."

Time, thing, direction, units. Don't write "decreasing at −2.1".
=== Unit 4 Using Derivatives/Related Rates
Several things change at once, tied by an equation. You know one rate, and want another.

## Steps

1. **Draw** it. Label what changes with letters.
2. Write what you **know** and **want** as derivatives: dr/dt = 3, find dA/dt
3. Write one **equation** linking the letters
4. **Differentiate with respect to t.** Every letter gets a d/dt.
5. **Now** plug in numbers. Not before.
6. Units, and say increasing or decreasing

## Balloon

> A sphere's volume grows at 100 cm³/s. How fast is the radius growing when r = 5?
> V = (4/3)πr³ → dV/dt = 4πr²·(dr/dt)
> 100 = 4π(25)·dr/dt → dr/dt = **1/π ≈ 0.318 cm/s**

## Ladder

> A 10 m ladder's foot slides away at 2 m/s. How fast is the top falling when the foot is 6 m out?
> x² + y² = 100 → 2x(dx/dt) + 2y(dy/dt) = 0
> When x = 6, y = 8. 2(6)(2) + 2(8)(dy/dt) = 0 → dy/dt = **−1.5 m/s**
> The top is falling at 1.5 m/s.

## Cone (the classic trap)

> Water in a cone whose radius is always half its height. V = (1/3)πr²h has *two* changing letters. Use r = h/2 first:
> V = (1/3)π(h/2)²h = (π/12)h³ → dV/dt = (π/4)h²(dh/dt)

## Common mistakes

- Plugging in r = 5 before differentiating. Then r is a constant and its rate is 0.
- Forgetting the product rule when two letters multiply
- Missing a minus sign on something getting smaller
=== Unit 4 Using Derivatives/Linearization and L'Hospital
## Linear approximation

Near a, the curve is almost its tangent line: **f(x) ≈ f(a) + f ′(a)(x − a)**

> √9.2: f = √x, a = 9. f ′(9) = 1/6.
> ≈ 3 + (1/6)(0.2) = **3.033**. (Real answer: 3.0332.)

**Too big or too small?** Look at concavity.

- Concave **up** (f ″ > 0): the tangent's below, so it's an **underestimate**
- Concave **down** (f ″ < 0): an **overestimate**

√x is concave down, so 3.0333 is slightly too big.

## L'Hospital's Rule

If plugging in gives **0/0 or ∞/∞**, take the derivative of the top and of the bottom **separately**, then try again.

> lim x→0 of (e²ˣ − 1)/x = lim 2e²ˣ/1 = **2**

> lim x→∞ of ln x/x = lim (1/x)/1 = **0**

## Writing it for full credit

Show the two limits by themselves:

> lim x→0 (e²ˣ − 1) = 0 and lim x→0 x = 0, so by L'Hospital's Rule...

Don't write "= 0/0". And **don't use the quotient rule**. It's top′ over bottom′.

## Check before you use it

> lim x→0 of cos x/x. Plug in: 1/0. **Not** 0/0, so L'Hospital's doesn't apply. The limit doesn't exist.

## Practice

1. Estimate ln(1.1) using a = 1
2. lim x→0 of (1 − cos x)/x²
3. A circle's radius grows at 2 cm/s. How fast is the area growing when r = 10?
4. v(t) = t² − 5t + 4. When is the particle moving left?

**Answers:** 1. 0 + 1(0.1) = **0.1**, an overestimate. 2. sin x/(2x) → **1/2**. 3. 2π(10)(2) = **40π cm²/s**. 4. (t − 1)(t − 4) < 0: **1 < t < 4**.
=== Unit 5 Analyzing Functions/Extremes and the MVT
## Mean Value Theorem

If f is **continuous on [a, b]** and **differentiable on (a, b)**, then somewhere inside, f ′(c) = [f(b) − f(a)]/(b − a).

![[mvt.svg|Somewhere, the instant rate equals the average rate]]

Drove 120 miles in 2 hours? At some moment you were doing *exactly* 60. Always state both conditions before using it.

**IVT or MVT?** IVT is about a **value of f**. MVT is about a **value of f ′**.

## Critical points

Where f ′ = 0 **or f ′ doesn't exist** (and f does).

## First derivative test

- f ′ goes + to −: **relative max**
- f ′ goes − to +: **relative min**
- no sign change: neither

## Second derivative test

f ′(c) = 0 and f ″(c) > 0: min (a smile). f ″(c) < 0: max (a frown). f ″(c) = 0: no information.

## Absolute max and min: the candidates test

On a closed interval, check **every critical point and both ends**.

> f(x) = x³ − 3x on [0, 3]. f ′ = 3x² − 3 = 0 at x = 1 (−1 is outside).
>
> | x | f(x) |
> |---|---|
> | 0 | 0 |
> | 1 | −2 |
> | 3 | 18 |
>
> Absolute min **−2 at x = 1**, absolute max **18 at x = 3**.

**Big warning from the graders:** "because f ′ changes from + to −" only proves a *relative* max. For an **absolute** max, show the table, or say that f ′ > 0 for *all* x before and f ′ < 0 for *all* x after.
=== Unit 5 Analyzing Functions/Concavity and the Three Graphs
![[three-graphs.svg|Follow the dotted lines down: a max of f is a zero of f ′]]

| f is... | f ′ is... | f ″ is... |
|---|---|---|
| increasing | positive | |
| decreasing | negative | |
| concave up | increasing | positive |
| concave down | decreasing | negative |
| at an inflection point | at a max or min | changing sign |

## Inflection points

Where concavity **changes**. f ″ = 0 isn't enough: x⁴ has f ″(0) = 0, and no inflection there.

## Given the graph of f ′ (every single year)

You're shown f ′ and asked about f. **Write "f ′" on the graph in big letters.**

- f increasing? Where the graph is **above** the axis
- f has a max? Where it **crosses** from above to below
- f concave up? Where the graph is **going up**
- Inflection point? Where the graph **turns** (its own max or min)

> **Reason that earns the point:** "f has an inflection point at x = 3 because f ′ changes from increasing to decreasing there."
>
> **Reason that doesn't:** "because it changes there". *What* changes? Name the function every time. Never write "it" or "the graph".

## Sketching

1. Zeros and undefined points of f ′ and f ″
2. Sign charts for both
3. Put together: up or down, smile or frown
4. Sign charts are for *you*. They don't count as a reason until you say what they mean in words.
=== Unit 5 Analyzing Functions/Optimization
Find the biggest or smallest of something in a real situation.

## Steps

1. Draw and label
2. Write what you want to maximize (A, V, cost)
3. Use the other fact to get it down to **one variable**
4. Say which values make sense (a length can't be negative)
5. Derivative = 0
6. **Prove** it's the max or min
7. Answer the actual question, with units

## Example 1: a fence by a river

> 200 m of fence, three sides (the river's the fourth). Biggest area?
> 2x + y = 200, so y = 200 − 2x, with 0 ≤ x ≤ 100
> A = x(200 − 2x) = 200x − 2x²
> A′ = 200 − 4x = 0 → x = 50, y = 100
> A(0) = 0, A(50) = 5000, A(100) = 0. Largest: **5000 m²**, 50 m by 100 m

## Example 2: a box

> Cut squares of side x from the corners of a 12 by 12 sheet and fold it up.
> V = x(12 − 2x)², 0 < x < 6
> V′ = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x) = 0 → x = 2 (6 gives no box)
> V′ > 0 before 2 and V′ < 0 after, on the whole interval, so **x = 2**, V = **128**

## Practice

1. Two positive numbers add to 20. What's their largest product?
2. f ′(x) = (x − 1)²(x − 4). Where does f have a relative extreme?
3. f(x) = x³ − 6x² + 5. Find the inflection point.
4. On which intervals is f(x) = x·eˣ increasing?
5. f(1) = 3, f(5) = 11, f differentiable. What does the MVT promise?

**Answers:** 1. 10 and 10: **100**. 2. Only **x = 4** (min). At 1 there's no sign change. 3. f ″ = 6x − 12: **(2, −11)**. 4. eˣ(1 + x) > 0: **x > −1**. 5. Some c in (1, 5) with **f ′(c) = 2**.
=== Unit 6 Integrals/Area and Riemann Sums
The integral **adds up** a rate to give a total. On a graph, it's the area between the curve and the x-axis. Below the axis counts as negative.

![[riemann.svg|Which is too big or small depends on whether f goes up or down]]

## From a table (nearly always on the exam)

> | t (min) | 0 | 2 | 8 | 10 |
> |---|---|---|---|---|
> | R(t) | 90 | 100 | 150 | 162 |

The widths are **2, 6, 2**. They're usually *not equal*.

> **Left:** 2(90) + 6(100) + 2(150) = **1080**
>
> **Right:** 2(100) + 6(150) + 2(162) = **1424**
>
> **Trapezoid:** 2·(90 + 100)/2 + 6·(100 + 150)/2 + 2·(150 + 162)/2 = 190 + 750 + 312 = **1252**

**Show the products and sums.** An answer alone earns nothing here.

## Too big or too small?

| | f increasing | f decreasing |
|---|---|---|
| Left sum | under | over |
| Right sum | over | under |

| | concave up | concave down |
|---|---|---|
| Trapezoid | over | under |
| Midpoint | under | over |

## What it means

> ∫ from 0 to 10 of R(t) dt ≈ 1252, where R is in words per minute: "the total number of **words read** from t = 0 to t = 10 minutes." Units: (words/min)·min = **words**.

## Limit of a sum

lim n→∞ of Σ f(a + kΔx)·Δx, with Δx = (b − a)/n, **is** ∫ from a to b of f(x) dx.

> lim Σ (2 + 3k/n)²·(3/n): Δx = 3/n, starts at 2, ends at 5: **∫ from 2 to 5 of x² dx = 39**
=== Unit 6 Integrals/The Fundamental Theorem
The most important idea in the course: **derivatives and integrals undo each other.**

## Part 1: differentiating an integral

If g(x) = ∫ from a to **x** of f(t) dt, then **g′(x) = f(x)**.

> g(x) = ∫ from 3 to x of √(t² + 1) dt → g′(x) = √(x² + 1)

With something else on top, use the chain rule:

> h(x) = ∫ from 1 to x³ of cos t dt → h′(x) = cos(x³)·**3x²**

## Part 2: evaluating

∫ from a to b of f(x) dx = **F(b) − F(a)**, where F ′ = f

> ∫ from 1 to 4 of (2x + 1) dx = [x² + x] from 1 to 4 = 20 − 2 = **18**

## The version you'll use most

**Final amount = starting amount + total change**

f(b) = f(a) + ∫ from a to b of f ′(x) dx

> A tank holds 50 L at t = 0 and fills at r(t) L/min. At t = 6: **50 + ∫ from 0 to 6 of r(t) dt**

Forgetting the 50 is the classic error.

## The graph question: g(x) = ∫ from 0 to x of f(t) dt, with f drawn

| Asked for | Look at |
|---|---|
| g(4) | **Area** under f from 0 to 4 |
| g′(4) | **Height** of f at 4 |
| g″(4) | **Slope** of f at 4 |
| g has a max | f crosses from + to − |
| g has an inflection point | f changes from increasing to decreasing, or the other way |

Before anything, write **"g′ = f"** on your paper. Showing that connection earns a point by itself.

## Properties

- ∫ from a to a = 0
- Swap the ends: change the sign
- ∫ from a to b + ∫ from b to c = ∫ from a to c
=== Unit 6 Integrals/Antiderivatives and u-Substitution
| f | ∫ f dx |
|---|---|
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) + C |
| 1/x | **ln∣x∣** + C |
| eˣ | eˣ + C |
| cos x | sin x + C |
| sin x | **−cos x** + C |
| sec² x | tan x + C |
| 1/(1 + x²) | arctan x + C |
| 1/√(1 − x²) | arcsin x + C |

## u-substitution: the chain rule backwards

1. Let u = the inside
2. Find du
3. Swap **everything**, including dx (and the limits)
4. Integrate, then put x back if there were no limits

> ∫ 2x(x² + 3)⁴ dx. u = x² + 3, du = 2x dx.
> = ∫ u⁴ du = u⁵/5 + C = **(x² + 3)⁵/5 + C**

> ∫ x·e^(x²) dx. u = x², du = 2x dx, so x dx = ½ du.
> = ½ ∫ eᵘ du = **½ e^(x²) + C**

## With limits: change them

> ∫ from 0 to 2 of x/(x² + 1) dx. u = x² + 1: x = 0 gives **1**, x = 2 gives **5**.
> = ½ ∫ from 1 to 5 of (1/u) du = **½ ln 5**

Leaving 0 and 2 on a u-integral is wrong even if the final answer is right.

## Rearranging first

- **Long division** when the top's power is equal or higher: x²/(x + 1) = x − 1 + 1/(x + 1)
- **Complete the square** for arctan: 1/(x² + 4x + 5) = 1/((x + 2)² + 1) → arctan(x + 2) + C

## Practice

1. ∫ (3x² − 4/x) dx
2. ∫ cos(5x) dx
3. ∫ sin³x cos x dx
4. ∫ from 0 to 1 of e³ˣ dx
5. d/dx of ∫ from x to 2 of √t dt
6. f(1) = 4, ∫ from 1 to 6 of f ′(x) dx = −3. Find f(6).

**Answers:** 1. x³ − 4 ln|x| + C. 2. (1/5)sin(5x) + C. 3. sin⁴x/4 + C. 4. (e³ − 1)/3. 5. Swap the ends: **−√x**. 6. **1**.
=== Unit 7 Differential Equations/Slope Fields
A differential equation tells you the **slope** at every point: dy/dx = something. A slope field draws those slopes as little lines.

![[slope-field.svg|Drop a leaf at the starting point and let it follow the lines]]

## Drawing one

Plug each point into dy/dx and draw a short line with that slope. Slope 0 is flat, 1 is 45°, bigger is steeper.

## Matching a field to an equation

- Same slope all the way **across** a row: depends only on **y**
- Same slope **up and down** a column: depends only on **x**
- Where's it flat? Set dy/dx = 0.
- Check one corner point's sign

## Sketching a solution

- Start **exactly at** the given point
- Follow the lines both ways, all the way to the edges
- Don't cross a flat line where the solution should level off

## Checking a solution

Substitute it in.

> Is y = 3e²ˣ a solution of dy/dx = 2y? dy/dx = 6e²ˣ = 2(3e²ˣ) = 2y. **Yes.**

## Writing an equation from words

> "The rate of change of the temperature is proportional to the difference between it and the room's 20°."
> dT/dt = **k(T − 20)**

"Proportional to" means "= k times".
=== Unit 7 Differential Equations/Separating Variables
Worth about 5 points when it's on the free response. Do the steps in the same order each time.

## Steps

1. **Separate:** all y's with dy, all x's with dx
2. **Integrate** both sides
3. **+ C** right away, on the x side
4. **Use the starting point** to find C
5. **Solve for y**

> dy/dx = xy, y(0) = 3
>
> (1/y) dy = x dx
> ln|y| = x²/2 + C
> x = 0, y = 3: C = ln 3
> |y| = e^(x²/2 + ln 3) = 3e^(x²/2)
> y is positive at the start, so **y = 3e^(x²/2)**

> dy/dx = (3 − x)y², y(1) = −1
>
> y⁻² dy = (3 − x) dx
> −1/y = 3x − x²/2 + C
> 1 = 3 − ½ + C → C = −3/2
> **y = −1/(3x − x²/2 − 3/2)**

**No separation, no points at all.** If you can't finish, at least separate and integrate. And without + C you can earn at most the first couple of points.

## Exponential growth and decay

**dy/dt = ky gives y = y₀·eᵏᵗ.** You can use this directly.

> A culture doubles in 3 hours. 2 = e³ᵏ → k = (ln 2)/3. After 10 hours: y₀·e^(10 ln 2/3) ≈ **10.08 y₀**

## Newton's cooling, worked

> dT/dt = −0.1(T − 20), T(0) = 90
> 1/(T − 20) dT = −0.1 dt → ln|T − 20| = −0.1t + C, C = ln 70
> **T = 20 + 70e^(−0.1t)**. As t→∞, T→20. Makes sense: room temperature.

## Practice

1. dy/dx = 2x/y, y(0) = 4
2. dy/dx = y cos x, y(0) = 5
3. dy/dt = −0.03y, y(0) = 200. When is y = 100?
4. For dy/dx = x − y, what's the slope at (2, 5)?

**Answers:** 1. y²/2 = x² + 8 → **y = √(2x² + 16)**. 2. **y = 5e^(sin x)**. 3. ln 2/0.03 ≈ **23.1**. 4. **−3**.
=== Unit 8 Using Integrals/Average Value and Motion
## Average value

**(1/(b − a)) · ∫ from a to b of f(x) dx**

> Average of x² on [0, 3]: (1/3)·9 = **3**

**Don't confuse three things:**

| Asked for | Formula |
|---|---|
| Average **value** of f | (1/(b − a)) ∫ f dx |
| Average **rate of change** of f | (f(b) − f(a))/(b − a) |
| Average **velocity**, given v | (1/(b − a)) ∫ v dt |

In 2025, lots of students averaged the *derivative* when they were asked for the average of the function itself.

## Motion with integrals

![[velocity.svg|Going back counts against displacement, but not against distance]]

- **Displacement** = ∫ v(t) dt
- **Total distance** = ∫ **|v(t)|** dt
- **Position** at b = s(a) + ∫ from a to b of v(t) dt

> v(t) = 3t² − 12t + 9, s(0) = 2, for 0 ≤ t ≤ 3
> s(3) = 2 + [t³ − 6t² + 9t] from 0 to 3 = 2 + 0 = **2**. Displacement is 0.
> Distance: it turns at t = 1. |4 − 0| + |0 − 4| = **8**.

## In and out

> Water enters at E(t) and leaves at L(t). Amount = start + ∫(E − L) dt. It's increasing when **E > L**, and has a max or min where E = L (then use the candidates test).

## On the calculator part

Store functions, use the built-in integral, and give **three decimals**. Write the setup first: "∫ from 0 to 4 of |v(t)| dt = 13.482". Don't round early, and don't write 5.1 for 5.137.
=== Unit 8 Using Integrals/Area and Volume
## Area between curves

![[area.svg|Add up thin strips, each as tall as the gap]]

**∫ (top − bottom) dx**

1. Find where they cross: set them equal
2. Decide which is on top (test a point)
3. If they swap, split the integral

> y = x + 2 and y = x². Cross at x = −1 and 2.
> ∫ from −1 to 2 of (x + 2 − x²) dx = **9/2**

Sideways curves: ∫ (right − left) dy.

**Parentheses!** (x + 2) − (x² − 2x) isn't x + 2 − x² − 2x. The graders noted this in 2025.

## Volume

![[volumes.svg|Three shapes, three setups]]

| Shape | Setup |
|---|---|
| **Cross-sections** (solid sits on the region) | ∫ A(x) dx |
| **Disk** (region touches the axis) | π ∫ R² dx |
| **Washer** (there's a gap) | π ∫ (R² − r²) dx |

**Cross-section areas**, where s = top − bottom:

- Square: s²
- Semicircle: (π/8)s²
- Equilateral triangle: (√3/4)s²
- Rectangle with height given: s · height

## Spinning around another line

R = distance from the axis to the **far** curve. r = distance to the **near** one.

> Around **y = −2**: R = top − (−2) = **top + 2**, r = **bottom + 2**
>
> Around **y = 5** (above): R = 5 − bottom, r = 5 − top

> Region between y = √x and y = x/2 (0 to 4), around y = −1:
> V = π ∫ from 0 to 4 of [(√x + 1)² − (x/2 + 1)²] dx

## Common mistakes

- π(R − r)² instead of π(R² − r²)
- π with cross-sections. Nothing's spinning, so there's no circle.
- Forgetting the shift when the axis isn't y = 0
=== Unit 8 Using Integrals/Practice and Answers
1. Average value of f(x) = 6x² on [1, 3]
2. Area between y = 4 − x² and y = 0
3. Region under y = √x, from 0 to 4, around the x-axis
4. Same region, square cross-sections perpendicular to the x-axis
5. Region between y = x and y = x², around the x-axis
6. Same region as 5, around y = 2. Set up only.
7. v(t) = 2t − 4 on [0, 5]. Displacement and distance?
8. Oil leaks at r(t) = 10e^(−0.2t) L/h. How much leaks in the first 5 hours?

## Answers

1. (1/2)·[2x³] from 1 to 3 = (1/2)(54 − 2) = **26**
2. ∫ from −2 to 2 = **32/3**
3. π∫ x dx = **8π**
4. ∫ (√x)² dx = **8**
5. π∫ from 0 to 1 of (x² − x⁴) dx = π(1/3 − 1/5) = **2π/15**
6. The axis is above: R = 2 − x², r = 2 − x. **π∫ from 0 to 1 of [(2 − x²)² − (2 − x)²] dx**
7. [t² − 4t] = **5**. It turns at t = 2: |−4| + |5 + 4| = 4 + 9 = **13**
8. [−50e^(−0.2t)] from 0 to 5 = 50(1 − e⁻¹) ≈ **31.606 L**
=== Unit 9 The Exam/How the Exam Works
Checked against the College Board's page for the **May 2027** exam (Monday, May 10). The numbers changed this year, so older books are out of date.

| Part | Questions | Time | Calculator | Worth |
|---|---|---|---|---|
| Multiple choice A | 29 | 62 min | No | together |
| Multiple choice B | 13 | 38 min | **Yes** | **50%** |
| Free response A | 2 | 30 min | **Yes** | together |
| Free response B | 4 | 60 min | No | **50%** |

It's a *hybrid* exam: you answer multiple choice and read the questions in the Bluebook app, and **handwrite** the free response in a booklet.

## The free-response questions you can expect

| Usually about | Practice in |
|---|---|
| A rate in and out, in context | Units 6 and 8 |
| Area and volume | Unit 8 |
| A table: estimate a derivative, a Riemann sum, IVT or MVT | Units 1, 2, 5, 6 |
| A graph of f, with g = ∫f | Units 5 and 6 |
| A particle moving | Units 4 and 8 |
| Differential equation, or implicit differentiation | Units 3 and 7 |

Each is worth 9 points, and you earn them **one at a time**. A blank earns nothing, while a correct setup alone may earn 2 or 3.

## Four things the calculator may do without explanation

Graph, solve an equation, find a derivative at a point, evaluate a definite integral. Anything else needs work shown.

## Before the exam

- [ ] Calculator in **radians**
- [ ] Fresh batteries or a full charge, and a spare if you can
- [ ] Bluebook installed and tried at least once
- [ ] Rules in Unit 2 written from memory without a miss
=== Unit 9 The Exam/What Loses Points
From the College Board's own report on the 2025 exam, by the person in charge of grading.

## Not answering the question asked

- "Average **value**" isn't "average rate of change"
- "Find the coordinate" and "is it a max?" both need a clear final sentence
- They gave the function's *derivative*; you used it as the function

## Weak reasons

| Loses | Earns |
|---|---|
| "It's increasing" | "**f ′ > 0** on (2, 5), so f is increasing" |
| "A max because A′ changes sign" (for an *absolute* max) | A table with both ends and every critical point |
| "By the IVT, yes" | "R is continuous, and 150 < 155 < 162, so by the IVT..." |
| "Speeding up because a > 0" | "Speeding up because v(2) > 0 **and** a(2) > 0" |

## Notation

- Missing **dx**, or missing limits
- Renaming a function without saying so. If they call it x_H(t), so should you.
- Dropping parentheses: 2t − 4·e^(...) isn't (2t − 4)·e^(...)
- "=" between things that aren't equal. Use ≈ for estimates.
- Fewer than three correct decimals

## Time

- **Don't simplify.** 2(3) + 4(5) is a full-credit answer. Every year people do the calculus right, then lose the point to arithmetic.
- Part (c) usually doesn't need (b)'s answer. If you're stuck, go on. If it does, make up a sensible answer to (b) and use it.
- Cross out neatly, don't erase. Crossed-out work isn't graded, so don't cross it out unless you've replaced it.
=== Unit 9 The Exam/Formulas on One Page
Cover the right side and say it aloud. These also work as flashcards.

- **Definition of the derivative:** lim h→0 of [f(x+h) − f(x)]/h
- **Product rule:** f ′g + fg′
- **Quotient rule:** (f ′g − fg′)/g²
- **Chain rule:** f ′(g(x))·g′(x)
- **Derivative of an inverse at b:** 1/f ′(f⁻¹(b))
- **Tangent line at a:** y − f(a) = f ′(a)(x − a)
- **Mean Value Theorem:** f ′(c) = (f(b) − f(a))/(b − a), if continuous and differentiable
- **Intermediate Value Theorem:** a continuous f hits every value between f(a) and f(b)
- **Average value:** (1/(b−a)) ∫ from a to b of f dx
- **Net change:** f(b) = f(a) + ∫ from a to b of f ′ dx
- **Derivative of an integral from a to g(x):** f(g(x))·g′(x)
- **Displacement:** ∫ v dt
- **Total distance:** ∫ |v| dt
- **Disk:** π∫R² dx
- **Washer:** π∫(R² − r²) dx
- **Solution of dy/dt = ky:** y = y₀eᵏᵗ
- **Speeding up:** v and a have the same sign
- **Tangent line estimate when concave up:** too small
- **Trapezoid sum when concave up:** too big

## Trig values to know without thinking

| | 0 | π/6 | π/4 | π/3 | π/2 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | √2/2 | √3/2 | 1 |
| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tan | 0 | √3/3 | 1 | √3 | none |

sin²x + cos²x = 1. sin 2x = 2 sin x cos x. cos 2x = 1 − 2 sin²x.
=== Unit 9 The Exam/Six-Week Plan and Channels
| Week | Topics | Do |
|---|---|---|
| 1 | Units 1 to 3 | All practice sets here. 20 derivatives a day until they're automatic. |
| 2 | Units 4 and 5 | One related rates and one optimization a day |
| 3 | Unit 6 | u-substitution drills. Two "graph of f" free-response questions. |
| 4 | Units 7 and 8 | One differential equation, one volume a day |
| 5 | Mixed | One full free-response set, timed, **graded with the real rubric** |
| 6 | Mixed | One full practice exam. Fix only what you missed. |

**The best practice there is:** real past free-response questions, free from the [College Board](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions), with scoring guides. Grade yourself strictly. You'll learn exactly what earns a point.

## Channels

| Watch | Good for |
|---|---|
| [3Blue1Brown, Essence of Calculus](https://www.youtube.com/results?search_query=3Blue1Brown+essence+of+calculus) | *Seeing* why it all works. Watch first. |
| [Khan Academy, AP Calculus](https://www.youtube.com/results?search_query=Khan+Academy+AP+Calculus+AB) | Patient, step by step, for any one topic |
| [The Organic Chemistry Tutor](https://www.youtube.com/results?search_query=Organic+Chemistry+Tutor+calculus) | Dozens of worked examples of one kind |
| [Professor Leonard, Calculus 1](https://www.youtube.com/results?search_query=Professor+Leonard+calculus+1) | Full, clear lectures if you missed class |
| [Krista King](https://www.youtube.com/results?search_query=Krista+King+calculus) | Short answers to "how do I do this one?" |
| [AP Daily, from the College Board](https://www.youtube.com/results?search_query=AP+Daily+Calculus+AB+review+session) | Exam review by AP teachers |

## How to watch

Pause **before** they solve it and try. Then compare. Ten minutes like this beats an hour of nodding along.

[Desmos](https://www.desmos.com/calculator) is free. Whenever something confuses you, graph it.
=== Unit 9 The Exam/Mixed Practice Test
Twelve questions, 25 minutes, no calculator. Answers and reasons are at the end.

1. lim x→0 of (tan 3x)/(2x) =
   a) 2/3
   b) 0
   c) does not exist
   d) 3/2

2. If f(x) = x²·e^(2x), then f ′(1) =
   a) 3e²
   b) 2e²
   c) 4e²
   d) e²

3. The function f is continuous on [1, 6] with f(1) = 4 and f(6) = −2. Which *must* be true?
   a) f ′(c) = −6/5 for some c
   b) f is decreasing
   c) f has a maximum at x = 1
   d) f(c) = 0 for some c

4. If x²y + y³ = 10, then dy/dx at (3, 1) =
   a) −2
   b) −1/2
   c) −2/3
   d) 1/2

5. A function has f ′(x) = (x + 2)(x − 3)². Where does f have a relative minimum?
   a) x = −2 only
   b) nowhere
   c) x = 3 only
   d) x = −2 and x = 3

6. ∫ from 0 to π/2 of cos x·e^(sin x) dx =
   a) e − 1
   b) 1
   c) e
   d) 1 − e

7. If g(x) = ∫ from 2 to x² of √(1 + t³) dt, then g′(1) =
   a) 2√2
   b) √2
   c) 3
   d) 0

8. A particle has v(t) = t² − 4t + 3. On which interval is it slowing down?
   a) (0, 2)
   b) (0, 1)
   c) (1, 2)
   d) (3, 5)

9. The table shows f, which is increasing and concave up. Which estimate of ∫ f is certainly too *small*?
   a) right Riemann sum
   b) trapezoidal sum
   c) left Riemann sum
   d) none of them

10. The solution of dy/dx = 2xy with y(0) = 5 is
    a) y = e^(x²) + 4
    b) y = 5e^(2x)
    c) y = 5e^(x²)
    d) y = x² + 5

11. The region between y = x² and y = 4 is the base of a solid with square cross-sections perpendicular to the **y-axis**. Its volume is
    a) π∫ from 0 to 4 of y dy
    b) ∫ from 0 to 4 of 4y dy
    c) ∫ from 0 to 4 of y dy
    d) ∫ from −2 to 2 of (4 − x²)² dx

12. f(3) = 2, f ′(3) = 5, and f ″ < 0 everywhere. The tangent line estimate of f(3.1) is
    a) 7.5, too small
    b) 2.5, too small
    c) 2.05, too big
    d) 2.5, too big

## Answers

1. **d.** tan 3x behaves like 3x near 0, so 3x/2x.
2. **c.** f ′ = 2x·e^(2x) + 2x²·e^(2x) = 2e² + 2e².
3. **d.** IVT: 0 is between 4 and −2. (a) needs *differentiable*, which wasn't given.
4. **b.** 2xy + x²y′ + 3y²y′ = 0 → 6 + 9y′ + 3y′ = 0 → −1/2.
5. **a.** f ′ changes from − to + at −2. At 3 the square keeps the sign the same.
6. **a.** u = sin x, from 0 to 1: e − 1.
7. **a.** √(1 + (x²)³)·2x at 1 = √2·2.
8. **b.** v > 0 and a = 2t − 4 < 0 on (0, 1): opposite signs. On (1, 2) both are negative, so it speeds up.
9. **c.** Increasing: left is too low, right too high. Concave up: trapezoids too high.
10. **c.** ln|y| = x² + C, and C = ln 5.
11. **b.** At height y the width is 2√y, so the square's area is 4y.
12. **d.** 2 + 5(0.1) = 2.5. Concave down means the tangent's above the curve.

**Score:** 10 or more, you're ready for free response. 7 to 9, review what you missed. Under 7, go back to that unit's first book.
