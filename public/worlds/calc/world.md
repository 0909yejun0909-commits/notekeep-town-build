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
=== Unit 2 Derivatives/Lesson 1, How Fast Right Now
A ball rolls down a ramp. After t seconds it has gone **t²** meters. So after 1 second it's gone 1 meter, after 2 seconds 4 meters, after 3 seconds 9 meters.

**How fast is it going at exactly t = 3?**

It's a strange question. Speed is distance over time, but at one instant no time passes and it covers no distance. That's 0 over 0. Yet a car's speedometer gives an answer every moment. In this lesson you'll work out how.

## Start with something you can do

You can find an *average* speed. From t = 3 to t = 4 the ball goes from 9 m to 16 m:

(16 − 9) / (4 − 3) = **7 m/s**

> [!question] Think first
> Is 7 too fast or too slow for its speed at the instant t = 3?

> [!answer]- Check
> **Too fast.** The ball keeps speeding up, so over that second it was mostly going faster than it was at the start.

## Shrink the gap

One second is a long time. Try half a second. At t = 3.5 the ball's at 12.25 m:

(12.25 − 9) / 0.5 = **6.5 m/s**

> [!question] Your turn
> Do the same from t = 3 to t = 3.1. (3.1² = 9.61)

> [!answer]- Check
> (9.61 − 9) / 0.1 = 0.61 / 0.1 = **6.1 m/s**

| Gap | Average speed |
|---|---|
| 1 | 7 |
| 0.5 | 6.5 |
| 0.1 | 6.1 |
| 0.01 | 6.01 |

> [!question] What do you notice?
> What number are these heading for? And look closely: how is each speed related to its gap?

> [!answer]- Check
> They're heading for **6**. And each one is **6 + the gap**: 6 + 1, 6 + 0.5, 6 + 0.1. Now we'll see why.

## Do it for *any* gap

Instead of picking gaps, call the gap **h**. The ball goes from 3² to (3 + h)²:

[(3 + h)² − 9] / h

1. Multiply out: (9 + 6h + h² − 9) / h
2. The 9s cancel: (6h + h²) / h. *They have to: at zero gap the ball hasn't moved.*
3. Divide by h: **6 + h**

There's the pattern from the table. Now let the gap shrink to nothing, and 6 + h becomes **6**.

We never divided by zero. We divided by h while it was still *something*, and only then asked where the answer was heading. That's all a limit is for.

![[tangent.svg|On a graph: the red line through two points swings toward the green line, which touches at one]]

> [!key] What you just found
> The **derivative** at a point is what the average rate of change heads toward as the gap shrinks to 0.
> In symbols: f ′(a) = lim h→0 of [f(a + h) − f(a)] / h
> Read it aloud: "*change in f, over the gap, as the gap disappears.*"

## Now you

> [!question] Your turn
> Same ball. How fast is it going at t = 5? Go through the three steps, don't guess from the pattern yet.

> [!hint]- Stuck on the first line?
> The ball goes from 25 to (5 + h)². Write [(5 + h)² − 25] / h and multiply out the square.

> [!answer]- Check
> [(5 + h)² − 25]/h = (25 + 10h + h² − 25)/h = (10h + h²)/h = 10 + h → **10 m/s**

At t = 3 the speed was 6. At t = 5 it's 10. Do you see it? The speed is always **double the time**. Next lesson we'll prove that in one go.

## Find the mistake

> [!mistake] Sam writes:
> "At h = 0 the formula gives 0/0, and you can't divide by zero, so the ball has no speed at t = 3."

> [!answer]- What would you tell Sam?
> Sam put in h = 0 **too early**. 0/0 doesn't mean "no answer". It means "simplify first". Once it's 6 + h, letting h go to 0 is easy.

## Before you go

Close the book for a minute and explain to someone, or to the wall: *how can something have a speed at a single instant?* If you get stuck partway, that's the part to reread.
=== Unit 2 Derivatives/Lesson 2, A Shortcut and Why It Works
> [!question] Warm up, from last time
> Without looking: what does [f(x + h) − f(x)] / h measure, and what do we do with h?

> [!answer]- Check
> The average rate of change over a gap of h. We simplify, then let h shrink to 0.

## All the points at once

Last time you did t = 3, then started over for t = 5. Do it once with **x** in place of the number:

[(x + h)² − x²] / h = (2xh + h²) / h = 2x + h → **2x**

So the slope of x² at *any* x is 2x. That's a whole new function, written **f ′(x) = 2x** or **dy/dx = 2x**.

## Look for the pattern

> [!question] Your turn
> Find the derivative of x³ the same way. You'll need (x + h)³ = x³ + 3x²h + 3xh² + h³.

> [!hint]- What cancels?
> The x³ goes. Then every term left has an h in it, so you can divide by h.

> [!answer]- Check
> (3x²h + 3xh² + h³)/h = 3x² + 3xh + h² → **3x²**

So far: x² gives 2x, and x³ gives 3x².

> [!question] Predict
> What will x⁴ give? And xⁿ?

> [!answer]- Check
> **4x³**, and **n·xⁿ⁻¹**. The power comes down in front, and the power drops by one.

## But *why* does the power come down?

Think of (x + h)⁴ as four brackets multiplied: (x + h)(x + h)(x + h)(x + h).

To get a term with exactly **one** h, take h from one bracket and x from the other three: h·x³. You can choose that bracket in **4 ways**. So there are four of them: 4x³h.

Terms with two or more h's still have an h left after dividing, so they vanish. Only the "one h" terms survive.

**That's where the 4 and the 3 come from:** four ways to choose, three x's left over.

## Two rules you can see without proof

- **5x²** is 5 times as tall as x² everywhere, so it's 5 times as steep: 5·2x = 10x
- **x² + 7** is x² slid up. Sliding a hill doesn't change how steep it is. The 7 disappears.

## Together, then alone

**One done for you.** y = 4x³ − 5x + 9

- 4x³ → 4·3x² = 12x²
- −5x is −5x¹ → −5·1·x⁰ = −5. *(A line with slope −5 has slope −5!)*
- 9 → 0
- y′ = **12x² − 5**

**One half done.** y = 2x⁵ + 3x² − x

> [!question] Fill the gaps
> 2x⁵ → __·x⁴  ·  3x² → __  ·  −x → __

> [!answer]- Check
> 10x⁴, 6x, −1. So y′ = 10x⁴ + 6x − 1.

**One to do alone.** y = √x + 4/x²

> [!hint]- There are no powers here!
> There are, in disguise. √x = x^(1/2), and 4/x² = 4x⁻². Rewrite *first*, then use the rule.

> [!answer]- Check
> y = x^(1/2) + 4x⁻²
> y′ = ½·x^(−1/2) + 4·(−2)·x⁻³ = **1/(2√x) − 8/x³**
> Watch the last power: one less than −2 is −3, not −1.

## Find the mistake

> [!mistake] Priya writes:
> "The derivative of 3ˣ is x·3ˣ⁻¹, by the power rule."

> [!answer]- What went wrong?
> The power rule needs a **variable base** and a **constant power**, like x³. Here it's the other way around: the *power* changes. That "four brackets" argument makes no sense for 3ˣ, so the rule doesn't apply. You'll meet these in Lesson 4.

## Practice, getting harder

> [!question] 1.
> y = x⁶ − 2x³ + x − 8

> [!answer]- Check
> 6x⁵ − 6x² + 1

> [!question] 2.
> y = (x² + 1)/x

> [!answer]- Check
> Split the fraction first: x + x⁻¹. Then y′ = **1 − 1/x²**.
> If you reached for a complicated rule, notice that dividing first made it easy.

> [!question] 3.
> Where does y = x³ − 12x have a flat tangent line?

> [!answer]- Check
> "Flat" means slope 0. y′ = 3x² − 12 = 0 → x² = 4 → **x = 2 and x = −2**.

> [!question] 4. Exam style
> lim h→0 of [(2 + h)⁵ − 32] / h = ?

> [!hint]- Don't multiply it out
> Compare it with the definition in Lesson 1. What's f? What's a?

> [!answer]- Check
> It's the definition with f(x) = x⁵ and a = 2, since 2⁵ = 32. So it equals f ′(2) = 5·2⁴ = **80**.
=== Unit 2 Derivatives/Lesson 3, Products and Quotients
> [!question] Warm up
> Differentiate 7x⁴ − 3/x.

> [!answer]- Check
> 28x³ + 3/x². *(−3x⁻¹ → +3x⁻²)*

## A tempting idea

The derivative of a *sum* is the sum of the derivatives. So maybe the derivative of a *product* is the product of the derivatives?

Don't trust it. **Test it** on something you already know. Take x · x², which is x³.

> [!question] Your turn
> What's the derivative of x³? What do you get by multiplying the derivatives of x and x² instead?

> [!answer]- Check
> The truth is 3x². Multiplying gives 1 · 2x = **2x**. Not the same, so the idea is wrong.

This is a good habit for life in math: when unsure of a rule, try it on an easy case.

## What really happens

Picture a rectangle with sides f and g. Its area is f × g. Now both sides grow a little.

![[product-strips.svg|Where does the new area come from?]]

> [!question] Look at the picture
> Name the pieces of *new* area. Which one hardly matters when the growth is tiny?

> [!answer]- Check
> A strip g × Δf on the side, a strip f × Δg along the bottom, and a corner Δf × Δg. If each side grows by 0.001, the corner is 0.000001. It vanishes.

So the rate the area grows is made of the two strips:

> [!key] Product rule
> (f·g)′ = **f ′·g + f·g′**
> "One changes while the other stands still, then swap."

Check it on x · x²: 1·x² + x·2x = 3x² ✓

## Together, then alone

**Done for you.** y = x²·(3x + 1)

- f = x², so f ′ = 2x. g = 3x + 1, so g′ = 3.
- y′ = 2x(3x + 1) + x²·3 = 6x² + 2x + 3x² = **9x² + 2x**
- *Check:* multiply out first: 3x³ + x² → 9x² + 2x ✓

> [!question] Your turn
> y = (x³ + 2)(5x − 4). Write f, f ′, g and g′ before anything else. Don't simplify at the end.

> [!answer]- Check
> f ′ = 3x², g′ = 5. y′ = **3x²(5x − 4) + (x³ + 2)·5**. On the exam you can stop right there.

## Quotients, without memorizing anything new

Let q = f/g. Then **q·g = f**. That's a product, and you know what to do:

1. q′g + qg′ = f ′
2. q′ = (f ′ − q·g′)/g
3. Put q = f/g back in, and tidy up:

> [!key] Quotient rule
> (f/g)′ = **(f ′·g − f·g′) / g²**
> It's the product rule with a minus sign, over g². The order matters, because of that minus.

> [!question] Your turn
> y = x/(x + 1)

> [!hint]- Set it out
> f = x, f ′ = 1. g = x + 1, g′ = 1. Put brackets around everything.

> [!answer]- Check
> [1·(x + 1) − x·1]/(x + 1)² = **1/(x + 1)²**
> It's always positive. Does that make sense? As x grows, x/(x + 1) creeps up toward 1, so yes.

## Find the mistake

> [!mistake] Leo differentiates (3x − 1)/(x² + 2):
> [3·x² + 2 − 3x − 1·2x] / (x² + 2)²

> [!answer]- Two things are missing. Which?
> **Brackets.** It should be [3**(**x² + 2**)** − **(**3x − 1**)**(2x)]/(x² + 2)². Without them, the 3 only multiplies x², and the minus sign only reaches 3x. This is the most common way to lose this point.

## The way it's really tested

No formulas this time, only a table:

| x | f | f ′ | g | g′ |
|---|---|---|---|---|
| 3 | 2 | 5 | −1 | 4 |

> [!question] Exam style
> (a) If h = f·g, find h′(3). (b) If k = f/g, find k′(3).

> [!hint]- How to start
> Write the rule in letters first. Then replace each letter with its number.

> [!answer]- Check
> (a) f ′g + fg′ = 5(−1) + 2(4) = **3**
> (b) (f ′g − fg′)/g² = [5(−1) − 2(4)]/(−1)² = **−13**

> [!question] One step further
> If m(x) = x²·f(x), find m′(3).

> [!answer]- Check
> The product is x² times f. m′ = 2x·f + x²·f ′ = 6·2 + 9·5 = **57**

## Before you go

Draw the growing rectangle from memory and use it to explain the product rule. If you can draw it, you never have to memorize it.
=== Unit 2 Derivatives/Lesson 4, Sines and Exponentials
> [!question] Warm up
> If f(2) = 3, f ′(2) = −1, g(2) = 4 and g′(2) = 6, what's (f·g)′(2)?

> [!answer]- Check
> (−1)(4) + (3)(6) = **14**

## Read a derivative off a graph

You can't use brackets and powers on sin x. But you can *look* at its slope.

![[sine-slopes.svg|Top: sin x with its slope marked. Bottom: those slopes, plotted.]]

> [!question] Look at the green dots
> At x = 0 the slope is 1. At the top of the hill it's 0. Then −1, 0, and 1 again. Which function goes 1, 0, −1, 0, 1?

> [!answer]- Check
> **cos x.** So the derivative of sin x is **cos x**.

> [!question] Now without a picture
> cos x starts at the top of a hill at x = 0, then goes *down*. So is its derivative sin x or −sin x?

> [!answer]- Check
> **−sin x.** Just after 0, cos is falling, so its slope must be negative, and sin x is positive there. You need the minus.

That picture is worth more than the rule. If you ever forget which one has the minus sign, ask: *is it going up or down just after 0?*

## The function that is its own slope

Try 2ˣ. The gap formula gives:

(2^(x+h) − 2ˣ)/h = 2ˣ · **(2ʰ − 1)/h**

The part in bold has no x in it. It's just a number. With a calculator and h = 0.001:

| Base | (baseʰ − 1)/h |
|---|---|
| 2 | about 0.69 |
| 3 | about 1.10 |

So the slope of 2ˣ is 0.69 times its height, and the slope of 3ˣ is 1.10 times its height.

> [!question] Think
> Somewhere between 2 and 3 there must be a base where the number is *exactly 1*. What would be special about it?

> [!answer]- Check
> Its slope would **equal its height**, everywhere. That base is **e ≈ 2.718**, and that's what e is *for*. The derivative of eˣ is eˣ.

And 0.69 and 1.10? They're ln 2 and ln 3. So the derivative of **aˣ is aˣ · ln a**.

## The logarithm

ln x undoes eˣ, so its graph is the same curve flipped over the line y = x. Flipping swaps "up" and "across", so it turns a slope of m into 1/m.

At the point where ln x is at (x, y), eˣ had height x, so it had slope x. Flipped, that's **1/x**.

> [!key] The ones to know
> sin x → cos x  ·  cos x → −sin x  ·  eˣ → eˣ  ·  ln x → 1/x  ·  aˣ → aˣ ln a

## Where tan comes from

> [!question] Your turn
> tan x = sin x / cos x. Use the quotient rule. (sin²x + cos²x = 1)

> [!answer]- Check
> [cos x·cos x − sin x·(−sin x)]/cos²x = (cos²x + sin²x)/cos²x = 1/cos²x = **sec²x**
> You've just *made* a rule other people memorize.

## Practice, getting harder

> [!question] 1.
> y = 3 sin x − 2eˣ + ln x

> [!answer]- Check
> 3 cos x − 2eˣ + 1/x

> [!question] 2.
> y = x²·eˣ

> [!answer]- Check
> Product: 2x·eˣ + x²·eˣ, or eˣ(x² + 2x)

> [!question] 3.
> y = ln x / x

> [!answer]- Check
> [(1/x)·x − ln x·1]/x² = **(1 − ln x)/x²**

> [!question] 4. Exam style
> Find the tangent line to y = eˣ·cos x at x = 0.

> [!hint]- What does a line need?
> A point and a slope. Find y at 0, then y′ at 0.

> [!answer]- Check
> Point: e⁰·cos 0 = 1, so (0, 1).
> y′ = eˣ cos x − eˣ sin x. At 0: 1 − 0 = 1.
> Line: **y − 1 = 1(x − 0)**, or y = x + 1.
=== Unit 2 Derivatives/Lesson 5, What It Means
You can calculate derivatives. This lesson is about *understanding* them, which is what the free-response questions ask for.

> [!question] Warm up
> Derivative of x·sin x?

> [!answer]- Check
> sin x + x cos x

## A tank with a leak

W(t) is the liters of water in a tank after t minutes. You don't get a formula, only this:

| t (min) | 0 | 4 | 10 | 12 |
|---|---|---|---|---|
| W (L) | 80 | 68 | 41 | 35 |

> [!question] Before calculating
> Will W′(7) be positive or negative? What are its units?

> [!answer]- Check
> **Negative**, since the water's going down. Units: **liters per minute**, always "units of the output per unit of the input".

> [!question] Your turn
> Estimate W′(7) as well as the table allows.

> [!hint]- Which two columns?
> The closest ones on each side of 7.

> [!answer]- Check
> (41 − 68)/(10 − 4) = −27/6 = **−4.5 liters per minute**
> Show the subtraction *and* the division. On the exam, "−4.5" alone gets no credit.

## Say it in words

A good sentence has four parts: **when, what, which way, how fast**.

> "At t = 7 minutes, the amount of water in the tank is **decreasing** at a rate of about 4.5 liters per minute."

> [!question] Your turn
> T(h) is the temperature in °C at a height of h kilometers. What does T ′(3) = −6.5 mean?

> [!answer]- Check
> "At a height of 3 km, the temperature is **falling by about 6.5 °C for each kilometer** you go up." Not "per hour": time isn't in this problem.

> [!mistake] Ana writes:
> "W′(7) = −4.5 means there are −4.5 liters in the tank at 7 minutes."

> [!answer]- What did Ana mix up?
> The **amount** and the **rate**. W(7) is how much there is. W′(7) is how quickly that's changing.

## Using a slope to look ahead

> [!question] Think it through
> At t = 10 there are 41 liters, and suppose W′(10) = −3. About how much is left at t = 10.5?

> [!answer]- Check
> Half a minute at −3 liters a minute is −1.5. So about 41 − 1.5 = **39.5 liters**.
> You just used the **tangent line**: W ≈ 41 + (−3)(t − 10).

> [!key] Tangent line at x = a
> y − f(a) = f ′(a)(x − a)
> "Start at the point, then move along the slope."

## When there is no derivative

Zoom in on a smooth curve and it starts to look like a straight line. That line's slope is the derivative. So ask: *if I zoom in here, do I see a line?*

> [!question] Your turn
> Zoom in on y = |x| at x = 0. What do you see? Is it continuous there?

> [!answer]- Check
> Still a **corner**, however far you zoom. The slope is −1 on the left and +1 on the right, so there's **no derivative**. But the graph has no break, so it *is* continuous.

So: having a derivative means it's continuous, but not the other way around. There's also no derivative at a break, or where the graph goes straight up.

## Exam style

> [!question] Make it smooth
> f(x) = x² for x ≤ 1, and f(x) = mx + b for x > 1. Find m and b so that f has a derivative at x = 1.

> [!hint]- Two things have to match
> The pieces must meet (same height), and be equally steep (same slope).

> [!answer]- Check
> Same slope at 1: 2x = 2, so **m = 2**.
> Same height at 1: 1 = m + b = 2 + b, so **b = −1**.
> The line is y = 2x − 1, which is the *tangent line* to x² at 1. Of course it is!
=== Unit 2 Derivatives/Unit 2 Check
Ten questions, mixed on purpose. On the exam nobody tells you which rule to use, so choosing *is* the skill. Do each on paper before opening it.

> [!question] 1.
> y = 6√x − 2/x

> [!answer]- Check
> 6x^(1/2) − 2x⁻¹ → **3/√x + 2/x²**. Missed it? Lesson 2, rewriting powers.

> [!question] 2.
> y = eˣ sin x

> [!answer]- Check
> **eˣ sin x + eˣ cos x**. Missed it? Lesson 3.

> [!question] 3.
> y = (2x + 1)/(x − 3)

> [!answer]- Check
> [2(x − 3) − (2x + 1)]/(x − 3)² = **−7/(x − 3)²**. If you got −5, you lost the brackets.

> [!question] 4.
> lim h→0 of [ln(3 + h) − ln 3]/h

> [!answer]- Check
> It's the derivative of ln x at 3: **1/3**. Lesson 1, "what you just found".

> [!question] 5.
> f(1) = 4 and f ′(1) = −2. If h(x) = f(x)/x, find h′(1).

> [!answer]- Check
> (f ′·x − f·1)/x² = (−2·1 − 4)/1 = **−6**

> [!question] 6.
> P(t) is the number of people in line t minutes after opening. Explain P′(20) = 3.

> [!answer]- Check
> "20 minutes after opening, the line is **growing by about 3 people per minute**." Did you say when, what, which way, and how fast?

> [!question] 7.
> At which x is the tangent to y = x³ − 3x² parallel to the line y = 9x + 2?

> [!answer]- Check
> Parallel means the same slope. 3x² − 6x = 9 → x² − 2x − 3 = 0 → (x − 3)(x + 1) = 0 → **x = 3 and x = −1**

> [!question] 8.
> Use the tangent line to y = √x at x = 25 to estimate √26.

> [!answer]- Check
> Slope 1/(2·5) = 0.1. So √26 ≈ 5 + 0.1(1) = **5.1**. (Really 5.099.)

> [!question] 9. True or false
> If f is continuous at 2, then f ′(2) exists.

> [!answer]- Check
> **False.** |x − 2| is continuous with a corner at 2.

> [!question] 10. The hard one
> f(x) = x² + 1 for x < 2, and ax + b for x ≥ 2. Find a and b so f ′(2) exists.

> [!answer]- Check
> Slopes: 2x at 2 is 4, so **a = 4**. Heights: 5 = 4·2 + b, so **b = −3**.

## How did it go?

- **9 or 10:** go on to Unit 3. Come back and redo three of these in a week.
- **6 to 8:** redo the lessons named beside what you missed, then those questions again *tomorrow*.
- **5 or fewer:** no problem, go through Lessons 2 and 3 again with a pencil. Reading them isn't enough.
=== Unit 2 Derivatives/One-Page Summary
For looking things up, after the lessons.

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
