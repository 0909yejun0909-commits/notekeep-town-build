// The notes of the AP Biology world (lib/presets/worlds.ts). "=== Unit/Note" starts each one.
export default String.raw`
=== Unit 1 Chemistry of Life/Water and Macromolecules
Water is **polar**, so it forms hydrogen bonds. That gives it cohesion, adhesion, a high heat capacity, and ice that floats.

| Molecule | Built from | Does |
|---|---|---|
| Carbohydrates | Monosaccharides | Quick energy, cellulose |
| Lipids | Fatty acids, glycerol | Membranes, stored energy |
| Proteins | Amino acids | Nearly everything |
| Nucleic acids | Nucleotides | Information |

**Dehydration synthesis** joins pieces and releases water. **Hydrolysis** adds water to split them.

A protein's shape comes from its R groups. Change the shape and you change the job.
=== Unit 1 Chemistry of Life/Unit 1 Practice
1. Why can some insects walk on water?
2. What happens to a protein when it's heated too much?
3. A molecule has C, H, O, N and P. What kind is it?
4. Why do oils stay liquid while butter is solid?

## Answers
1. **Cohesion** from hydrogen bonds gives water surface tension
2. It **denatures**: it loses its shape, and so its function
3. A **nucleic acid**. Proteins have N but usually S, not P.
4. Oils are **unsaturated**. Double bonds put kinks in their tails, so they can't pack closely.
=== Unit 2 Cells/Cell Structure and Transport
**Small cells win** because their surface area is large compared to their volume.

- **Passive transport:** down the gradient, no energy (diffusion, osmosis, facilitated diffusion)
- **Active transport:** against the gradient, uses ATP (the sodium-potassium pump)
- **Endocytosis and exocytosis:** big things, in bubbles

## Tonicity
| Outside is | Animal cell | Plant cell |
|---|---|---|
| Hypotonic | Bursts | Firm (happy) |
| Isotonic | Normal | Limp |
| Hypertonic | Shrivels | Pulls off its wall |

**Endosymbiosis:** mitochondria and chloroplasts were once free bacteria. They still have their own DNA and ribosomes, and two membranes.
=== Unit 2 Cells/Unit 2 Practice
1. A cube cell with 2 μm sides: what's its surface area to volume ratio?
2. Which way does water move, toward high or low water potential?
3. Trace a protein leaving the cell
4. Why can't ions slip straight through the membrane?

## Answers
1. 24 ÷ 8 = **3 to 1**
2. Toward **lower** water potential, where there's more solute
3. Ribosome on the **rough ER → Golgi → vesicle → membrane**
4. The middle of the bilayer is **nonpolar**, so charged things need a protein channel
=== Unit 3 Cellular Energetics/Enzymes, Photosynthesis, Respiration
**Enzymes** lower activation energy. They aren't used up. Heat and pH change their shape. A *competitive* inhibitor sits in the active site, and a *noncompetitive* one binds somewhere else.

**Photosynthesis**
- Light reactions (thylakoid): water in, O₂ out, ATP and NADPH made
- Calvin cycle (stroma): CO₂ in, sugar out

**Respiration**
- Glycolysis (cytosol) → Krebs (matrix) → electron transport (inner membrane)
- Oxygen is the **final electron acceptor**

Both use a **proton gradient** to spin ATP synthase. That's the idea the exam loves.
=== Unit 3 Cellular Energetics/Unit 3 Practice
1. What happens to the ETC if there's no oxygen?
2. Where does the oxygen from photosynthesis come from?
3. How do you overcome a competitive inhibitor?
4. A poison lets protons leak across the inner membrane. What happens to ATP?

## Answers
1. It backs up and stops. Cells use **fermentation** to remake NAD⁺ so glycolysis can go on.
2. From splitting **water**, not from CO₂
3. **Add more substrate**
4. Less ATP. The gradient is gone, and the energy escapes as **heat**.
=== Unit 4 Communication and Cell Cycle/Signals and the Cell Cycle
**Signaling:** reception → transduction → response. A cascade **amplifies** the signal, so one molecule outside can change millions inside.

- **Negative feedback** brings things back to normal (body temperature)
- **Positive feedback** pushes further (childbirth, blood clotting)

## Cell cycle
G₁ → S (DNA copied) → G₂ → M (mitosis: prophase, metaphase, anaphase, telophase)

**Checkpoints** stop damaged cells. *Cyclins* and *CDKs* push the cycle on.

**Cancer** is a cycle without brakes: broken tumor suppressors, or overactive proto-oncogenes. **Apoptosis** is planned cell death.
=== Unit 4 Communication and Cell Cycle/Unit 4 Practice
1. A steroid hormone's receptor is usually where, and why?
2. A cell has 8 chromosomes in G₁. How many after mitosis?
3. Is insulin lowering blood sugar positive or negative feedback?
4. A receptor has a mutation and can't bind its signal. What happens to the response?

## Answers
1. **Inside** the cell. Steroids are nonpolar and cross the membrane.
2. **8** in each daughter cell
3. **Negative**: it brings the level back down
4. **No response**, even if everything after the receptor works
=== Unit 5 Heredity/Meiosis and Inheritance
**Meiosis** makes 4 different cells with half the chromosomes. Variety comes from **crossing over**, **independent assortment** and random fertilization.

- **Incomplete dominance:** a blend (pink flowers)
- **Codominance:** both show (AB blood)
- **Sex-linked:** on the X, so more common in males
- **Linked genes:** close together, inherited together. Recombination frequency measures the distance.

**Nondisjunction:** chromosomes don't separate, as in Down syndrome (three copies of 21).

**Chi-square:** add up (observed − expected)² ÷ expected. Bigger than the critical value? Reject the null.
=== Unit 5 Heredity/Unit 5 Practice
1. Aa × Aa: what's the chance of a child with aa?
2. AaBb × AaBb: chance of aabb?
3. A colorblind father and a mother with no colorblind genes. Any colorblind sons?
4. One gene gives 90 : 10 instead of the 75 : 25 you expected, out of 100. What's chi-square?

## Answers
1. **1/4**
2. 1/4 × 1/4 = **1/16**
3. **None.** Sons get his Y. All his daughters are carriers.
4. 15²/75 + 15²/25 = 3 + 9 = **12**, far above 3.84, so reject the null
=== Unit 6 Gene Expression/DNA to Protein
**Replication:** helicase unzips, primase starts, DNA polymerase builds 5′ to 3′. The lagging strand is made in pieces (Okazaki fragments), joined by ligase.

**Transcription** (nucleus): RNA polymerase makes mRNA. Then splicing takes out introns.

**Translation** (ribosome): tRNA brings amino acids, codon by codon.

## Control
- **Operons** (bacteria): *lac* turns on when lactose is there
- **Epigenetics:** methyl groups on DNA silence it. Acetyl groups on histones loosen it.
- **Transcription factors** let cells with the same DNA do different jobs

**Tools:** PCR copies DNA, gel electrophoresis sorts by size (small goes furthest), CRISPR edits.
=== Unit 6 Gene Expression/Unit 6 Practice
1. DNA template 3′-TAC GGA-5′. What's the mRNA?
2. Which is usually worse, swapping one base or deleting one?
3. Your nerve and skin cells have the same DNA. Why are they different?
4. There's no lactose. Is the *lac* repressor on the operator?

## Answers
1. **5′-AUG CCU-3′**
2. **Deleting**. It causes a frameshift, and every codon after it changes.
3. **Different genes are expressed**
4. **Yes**, so the genes stay off
=== Unit 7 Natural Selection/Evolution
Populations evolve, individuals don't. **Natural selection** needs variation, inheritance, and differences in who survives to reproduce.

- **Directional, stabilizing, disruptive** selection
- **Genetic drift:** chance, strongest in small groups (bottleneck, founder effect)
- **Gene flow:** migration

**Hardy-Weinberg:** p + q = 1 and p² + 2pq + q² = 1. It's true only with no mutation, no migration, no selection, random mating and a huge population.

**Evidence:** fossils, homologous structures, shared DNA. **Speciation** happens when groups stop interbreeding. On a cladogram, the closest shared branch point means the closest relatives.
=== Unit 7 Natural Selection/Unit 7 Practice
1. 9% of a population shows a recessive trait. How many are carriers?
2. Ten birds colonize an island. Why does it differ from the mainland?
3. "Bacteria became resistant because they needed to." What's wrong?
4. Are a bat's wing and a fly's wing homologous?

## Answers
1. q² = 0.09, q = 0.3, p = 0.7. 2pq = **42%**
2. **Founder effect**, a kind of genetic drift
3. Resistant ones **already existed**. The antibiotic killed the rest.
4. **No, analogous**: same job, separate origins
=== Unit 8 Ecology/Populations and Ecosystems
- **Exponential growth:** dN/dt = rN, a J
- **Logistic growth:** dN/dt = rN(K − N)/K, an S that levels at the **carrying capacity**

**Density-dependent** limits: food, disease. **Density-independent:** fire, storms.

- **Energy flows**, and about 10% passes to each level. **Matter cycles** (carbon, nitrogen).
- **Keystone species:** remove it and the community collapses (sea otters)
- More **biodiversity** means a tougher ecosystem

**Invasive species** do well because their predators stayed home. **Trophic cascade:** a change at the top runs all the way to the plants.
=== Unit 8 Ecology/Unit 8 Practice
1. Plants hold 20,000 kcal. About how much reaches the third trophic level?
2. N = 500, K = 1000, r = 0.2. What's dN/dt?
3. Otters vanish. What happens to urchins, then kelp?
4. When does logistic growth go fastest?

## Answers
1. 20,000 → 2,000 → **200 kcal**
2. 0.2 × 500 × 0.5 = **50 per unit of time**
3. Urchins **increase**, kelp **decreases**
4. At **half** the carrying capacity
=== Unit Review/The Exam
| Part | Questions | Time | Worth |
|---|---|---|---|
| Multiple choice | 60 | 90 min | 50% |
| Free response | 6 (2 long, 4 short) | 90 min | 50% |

- **Identify** is a few words. **Describe** says what. **Explain** needs *because*.
- For an experiment: name the independent variable, dependent variable, control group and constants
- Graphs: label both axes with units, and plot error bars if you're given them
- Error bars that overlap mean you **can't** claim a real difference
- Answer in sentences, not bullet points

Get the formula sheet from the College Board and practice with it. Check the current format there too.
`;
