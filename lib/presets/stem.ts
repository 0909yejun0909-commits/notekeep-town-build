// The notes of "Formula Flats", the maths and science world. "=== Region/House/Note" starts a note.
export default String.raw`
=== Math/Algebra/Solving Equations
# Solving Equations

Whatever you do to one side, do to the other.

**Linear:** 3x + 7 = 22 → 3x = 15 → x = 5

**Quadratic:** get zero on one side, then
1. try factoring: x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or 3
2. or use the formula: x = (−b ± √(b² − 4ac)) ÷ 2a

## The discriminant, b² − 4ac
- Positive: two real solutions
- Zero: one
- Negative: none that are real

**Check by plugging back in.** It takes ten seconds and catches most sign mistakes.
=== Math/Algebra/Lines and Slopes
# Lines and Slopes

- **Slope:** m = (y₂ − y₁) ÷ (x₂ − x₁), rise over run
- **Slope-intercept:** y = mx + b
- **Point-slope:** y − y₁ = m(x − x₁), the quickest when you have one point

Parallel lines have the **same** slope. Perpendicular slopes multiply to **−1**, so flip it and change the sign: 2 becomes −1/2.

**Example:** through (2, 3) and (6, 11): m = 8 ÷ 4 = 2, so y − 3 = 2(x − 2), which is y = 2x − 1.

Horizontal lines have slope 0. Vertical lines have no slope at all.
=== Math/Algebra/Exponents and Logs
# Exponents and Logs

- xᵃ · xᵇ = xᵃ⁺ᵇ
- (xᵃ)ᵇ = xᵃᵇ
- x⁰ = 1 (when x isn't 0)
- x⁻ⁿ = 1 ÷ xⁿ
- x^(1/2) = √x

A **log** asks "what power?" log₂ 8 = 3 because 2³ = 8.

- log(ab) = log a + log b
- log(a ÷ b) = log a − log b
- log(aⁿ) = n · log a

**Common mistake:** log(a + b) does **not** split up. Neither does √(a + b) or (a + b)².
=== Math/Geometry/Triangles
# Triangles

- Angles add to 180°
- **Pythagoras:** a² + b² = c², right triangles only
- Area = ½ × base × height

## Special right triangles
| Angles | Sides |
|---|---|
| 45-45-90 | 1, 1, √2 |
| 30-60-90 | 1, √3, 2 |

## Proving triangles congruent
SSS, SAS, ASA, AAS, and HL for right triangles. **SSA doesn't work.**

For **similar** triangles, two matching angles (AA) are enough. If sides scale by k, areas scale by k².
=== Math/Geometry/Circles and Solids
# Circles and Solids

- Circumference = 2πr
- Area = πr²
- Arc length = (angle ÷ 360) × 2πr
- Circle's equation: (x − h)² + (y − k)² = r²
- An inscribed angle is **half** its arc, so any angle in a semicircle is 90°

| Solid | Volume |
|---|---|
| Prism or cylinder | base area × height |
| Pyramid or cone | ⅓ × base area × height |
| Sphere | (4/3)πr³ |

Sphere surface area is 4πr². Double a solid's lengths and its volume goes up 8 times.
=== Math/Precalculus/Trigonometry
# Trigonometry

**SOH CAH TOA:** sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent

| Angle | sin | cos | tan |
|---|---|---|---|
| 0° | 0 | 1 | 0 |
| 30° | 1/2 | √3/2 | √3/3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |
| 90° | 1 | 0 | none |

- sin²x + cos²x = 1
- π radians = 180°
- **Law of sines:** a/sin A = b/sin B = c/sin C
- **Law of cosines:** c² = a² + b² − 2ab·cos C
=== Math/Precalculus/Functions
# Functions

A function gives each input exactly **one** output. On a graph, no vertical line hits it twice.

## Moving a graph
- f(x) + 3: up 3
- f(x + 3): **left** 3 (the backwards one)
- −f(x): flipped top to bottom
- 2f(x): stretched to twice as tall

## Inverses
Swap x and y, then solve for y. The graph reflects over the line y = x.

For f(x) = 2x + 6: x = 2y + 6, so the inverse is (x − 6) ÷ 2.

**Domain:** watch for dividing by zero, square roots of negatives, and logs of zero or less.
=== Math/Calculus/Derivatives
# Derivatives

The derivative is the slope at a single point: how fast something is changing **right now**.

- Power rule: xⁿ → n·xⁿ⁻¹
- sin x → cos x, and cos x → −sin x
- eˣ → eˣ, and ln x → 1/x
- **Product:** f′g + fg′
- **Quotient:** (f′g − fg′) ÷ g²
- **Chain:** outside's derivative × inside's derivative

**Example:** (3x + 1)⁵ → 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴

If f′ = 0, look for a maximum or minimum. If f″ is positive there, it's a minimum.
=== Math/Calculus/Integrals
# Integrals

An integral adds up infinitely many thin slices. It also undoes a derivative.

- ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C (not for n = −1)
- ∫1/x dx = ln|x| + C
- ∫eˣ dx = eˣ + C
- ∫cos x dx = sin x + C

**Fundamental theorem:** the area from a to b is F(b) − F(a).

**Example:** area under x² from 0 to 3 is 3³ ÷ 3 − 0 = 9.

Stuck? Try **u-substitution**: look for a function sitting beside its own derivative. And don't forget the + C.
=== Math/Statistics/Describing Data
# Describing Data

- **Mean:** the average. Pulled around by outliers.
- **Median:** the middle. Outliers barely move it.
- **Standard deviation:** the typical distance from the mean

For a **normal** curve: about 68% of values fall within 1 standard deviation, 95% within 2, 99.7% within 3.

**z-score** = (value − mean) ÷ standard deviation

A test score of 85, with mean 70 and standard deviation 10, has z = 1.5.

**Correlation isn't causation.** Ice cream sales and drownings rise together because of summer.
=== Math/Statistics/Probability
# Probability

- P(A or B) = P(A) + P(B) − P(both)
- P(A and B) = P(A) × P(B), only if they're **independent**
- P(at least one) = 1 − P(none)

**Order matters?** Permutation: n! ÷ (n − r)!
**Order doesn't?** Combination: n! ÷ (r!(n − r)!)

**Example:** picking 2 of 5 friends: 5! ÷ (2! · 3!) = 10 ways.

**Conditional:** P(A given B) = P(A and B) ÷ P(B)

A coin has no memory. After five heads, the next flip is still 50-50.
=== Science/Biology/Cells
# Cells

| Part | Job |
|---|---|
| Nucleus | Holds the DNA |
| Mitochondria | Turn sugar into ATP |
| Ribosomes | Build proteins |
| Rough ER | Folds and moves proteins |
| Golgi body | Packs and ships them |
| Chloroplast | Photosynthesis (plants, algae) |
| Cell membrane | Chooses what gets in and out |

**Prokaryotes** (bacteria) have no nucleus. **Eukaryotes** do.

**Osmosis** is water crossing a membrane toward the side with more dissolved stuff. That's why a slug and salt don't mix.
=== Science/Biology/Genetics
# Genetics

- **Genotype:** the letters (Bb). **Phenotype:** what you see (brown).
- Dominant shows with one copy, recessive needs two

**Bb × Bb** gives BB, Bb, Bb, bb: a 3 to 1 ratio of looks.

## DNA to protein
1. **Transcription:** DNA → mRNA, in the nucleus
2. **Translation:** mRNA → protein, at a ribosome

A pairs with T (or U in RNA), and C pairs with G. Three letters make a codon, and each codon means one amino acid.

**Mitosis:** 2 identical cells, for growth. **Meiosis:** 4 different cells with half the DNA, for sperm and eggs.
=== Science/Biology/Greenhouse/Photosynthesis and Respiration
# Photosynthesis and Respiration

They're the same equation, run in opposite directions.

**Photosynthesis:** 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂

**Respiration:** C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP

## Photosynthesis, in a chloroplast
1. Light reactions split water, give off oxygen, store energy
2. The Calvin cycle uses that energy to build sugar

## Respiration
Glycolysis (cytoplasm), Krebs cycle, electron transport chain (mitochondria). Most of the ATP comes from the last step.

Plants do **both**. They respire all day and all night.
=== Science/Biology/Greenhouse/Ecology
# Ecology

**Levels:** organism → population → community → ecosystem → biome → biosphere

Only about **10%** of energy passes up each step of a food chain. That's why there are many more rabbits than hawks.

## Living together
- **Mutualism:** both gain (bees and flowers)
- **Commensalism:** one gains, the other doesn't care
- **Parasitism:** one gains, the other is harmed

**Carrying capacity** is how many a place can support for the long run. Growth starts out looking like a J and flattens into an S.
=== Science/Chemistry/Atoms and the Periodic Table
# Atoms and the Periodic Table

- **Atomic number** = protons. It decides the element.
- **Mass number** = protons + neutrons
- **Isotopes:** same protons, different neutrons
- **Ions:** electrons gained or lost

## Reading the table
- Columns (groups) share valence electrons, so they react alike
- Atoms get **bigger** going down and left
- Electronegativity goes up toward **fluorine**, at the top right

**Bonds:** metal and nonmetal, ionic, electrons given away. Two nonmetals, covalent, electrons shared.
=== Science/Chemistry/Moles and Reactions
# Moles and Reactions

One mole is 6.022 × 10²³ things. Its mass in grams is the number on the periodic table.

**Grams → moles → moles → grams** solves nearly every problem.

**Example:** 2H₂ + O₂ → 2H₂O. How much water from 4 g of H₂?
1. 4 g ÷ 2 g/mol = 2 mol H₂
2. 2 mol H₂ makes 2 mol H₂O
3. 2 mol × 18 g/mol = **36 g**

The **limiting reactant** runs out first and decides how much you can make.

Balance equations by changing the big numbers in front, never the small ones.
=== Science/Chemistry/Acids and Gases
# Acids and Gases

**pH** = −log[H⁺]. Below 7 is acidic, above is basic. Each step is **10 times** stronger.

Acid + base → salt + water

## Gas laws
- **PV = nRT**, with T in **kelvin** (°C + 273)
- Squeeze a gas and its pressure rises (Boyle)
- Heat a gas and it expands (Charles)
- R = 0.0821 L·atm/(mol·K)

At 0 °C and 1 atm, one mole of an ideal gas fills about 22.4 L.

**Lab rule:** add acid to water, never water to acid. The heat can make it spit.
=== Science/Physics/Motion
# Motion

For constant acceleration:

- v = v₀ + at
- x = v₀t + ½at²
- v² = v₀² + 2ax

On Earth, g is about 9.8 m/s² downward.

## Projectiles
Treat across and down as **two separate problems** that share the same time. Across, the speed never changes. Down, gravity does all the work.

**Example:** drop a ball from 20 m. t = √(2 × 20 ÷ 9.8), about 2.0 s.

Speed has no direction. Velocity does.
=== Science/Physics/Forces and Energy
# Forces and Energy

## Newton
1. Things keep doing what they're doing unless a net force acts
2. **F = ma**
3. Every push has an equal and opposite push, **on the other object**

Always draw the free-body diagram first.

## Energy
- Kinetic: ½mv²
- Gravitational: mgh
- Work: force × distance (along the force)
- Power: work ÷ time

With no friction, kinetic + potential stays the same.

**Momentum** (p = mv) is conserved in every collision. Kinetic energy only in perfectly elastic ones.
=== Science/Physics/Electricity and Waves
# Electricity and Waves

**Ohm's law:** V = IR. **Power:** P = IV

| | Series | Parallel |
|---|---|---|
| Current | Same everywhere | Splits |
| Voltage | Splits | Same everywhere |
| Resistance | Adds up | Total is less than the smallest |

## Waves
- speed = frequency × wavelength
- Sound needs something to travel through. Light doesn't.
- **Doppler effect:** a siren sounds higher coming toward you, lower going away

In a vacuum, all light travels at about 3 × 10⁸ m/s.
=== Science/Earth and Space/Inside the Earth
# Inside the Earth

**Crust → mantle → outer core (liquid) → inner core (solid)**

## Plates
- **Move apart:** new crust forms (Mid-Atlantic Ridge)
- **Collide:** mountains, or one dives under the other and makes volcanoes
- **Slide past:** earthquakes (San Andreas Fault)

## Rocks
- Igneous: cooled from melted rock
- Sedimentary: layers pressed together, where the fossils are
- Metamorphic: changed by heat and pressure

P waves arrive first and pass through liquid. S waves can't, which is how we know the outer core is liquid.
=== Science/Earth and Space/Stars and Seasons
# Stars and Seasons

**Seasons come from Earth's tilt**, about 23.5°, not from how near the Sun is. In early January, Earth is at its closest.

## A star's life
Nebula → main sequence → red giant → then
- a Sun-sized star: a white dwarf
- a huge star: a supernova, then a neutron star or black hole

Hot stars are blue. Cool ones are red.

**Moon phases** come from how much of the lit half we can see, not Earth's shadow. Earth's shadow makes a lunar **eclipse**.

A light-year is a distance: about 9.5 trillion km.
=== Computing/Python/Basics
# Python Basics

~~~python
name = "Ada"
scores = [88, 92, 79]

for s in scores:
    if s >= 80:
        print(name, "passed with", s)

def average(nums):
    return sum(nums) / len(nums)
~~~

- Lists start at **0**. The last item is scores[-1].
- = puts a value in, == compares
- Indentation is part of the language
- range(5) gives 0, 1, 2, 3, 4

**Reading an error:** start at the bottom line. It names the problem, and the line above says where.
=== Computing/Python/Debugging
# Debugging

1. **Read the error.** Really read it.
2. Make it happen again, on purpose
3. Print the variable you're most sure about
4. Cut the problem in half until it's small
5. Change **one** thing at a time

## Usual suspects
- Off by one in a loop
- = where you meant ==
- A string "5" that should be the number 5
- A function that prints but doesn't return
- Changing a list while looping over it

Explain the code out loud, line by line, to anyone or anything. A rubber duck works well.
=== Computing/Algorithms/Big O
# Big O

How the work grows as the input grows.

| Big O | Example |
|---|---|
| O(1) | Look up a dictionary key (on average) |
| O(log n) | Binary search |
| O(n) | Look at every item once |
| O(n log n) | Good sorting (merge sort) |
| O(n²) | A loop inside a loop |

Keep only the biggest term and drop constants: 3n² + 5n is O(n²).

**Binary search** needs a **sorted** list. It finds one name in a million in about 20 steps.
=== Computing/Algorithms/Data Structures
# Data Structures

- **Array or list:** quick to read by position, slow to insert in the middle
- **Dictionary (hash map):** quick lookup by key
- **Stack:** last in, first out. The undo button.
- **Queue:** first in, first out. The lunch line.
- **Set:** no duplicates, quick "is it in here?"
- **Tree:** branching data, like folders
- **Graph:** things and links, like maps or friends

**Choosing:** ask what you'll do most. Look up by name? Dictionary. Keep in order? List. Check for repeats? Set.
=== Study Skills/Study Lab/How to Actually Remember
# How to Actually Remember

Rereading and highlighting feel good and do little. These work:

- **Test yourself.** Close the book and write what you know.
- **Space it out.** Three 20-minute sessions beat one hour.
- **Mix it up.** Blend problem types so you practice choosing a method.
- **Teach it.** Where you get stuck is what to study.

## A simple schedule
Learn it on day 0. Test yourself on day 1, day 3, day 7 and day 14.

Sleep is when memories settle in. An all-nighter trades tomorrow's thinking for tonight's reading.
=== Study Skills/Study Lab/Lab Reports
# Lab Reports

1. **Title:** what you changed and what you measured
2. **Question and hypothesis:** if... then... because...
3. **Materials and method:** clear enough for a stranger to repeat
4. **Data:** tables with units, then a graph
5. **Analysis:** what the numbers show
6. **Conclusion:** was the hypothesis supported? (never "proven")
7. **Error:** what could have skewed it, and which way

**Graphs:** what you changed goes on the x-axis, what you measured on the y-axis. Label both, with units.

"Human error" isn't a source of error. Say which one: "timer started by hand, about 0.2 s late."
=== Study Skills/Study Lab/Before a Test
# Before a Test

## A week before
- [ ] List every topic, mark each green, yellow or red
- [ ] Do the reds first

## The night before
- [ ] One practice test, timed
- [ ] Fix only what you missed
- [ ] Pack a calculator, pencils, water
- [ ] Bed on time

## During
- Skim the whole thing first
- Easy ones first, star the hard ones
- Show your work. Half credit is real.
- Units on every answer

Panicking? Put the pencil down and breathe out slowly four times. Then do the easiest question left.
`;
