=== Unit 1 The Season/How a Season Really Goes
Every program (FRC, FTC, VEX) has a different calendar, but every good season has the same shape: **understand, prototype, build simple, then practice more than feels reasonable.**

![[robot-254.jpg|Barrage, Team 254's 2014 robot, which won the FRC world championship]]

> [!question] Warm up
> Two teams have eight weeks. One finishes a brilliant robot on the last night. The other finishes a plain one in week five. Which would you bet on?

> [!answer]- Check
> The plain one. It's had three weeks of *driving* and of finding out what breaks. The brilliant one will find out in its first match, in front of everybody.

## The plan that works

| Phase | FRC (about 8 weeks) | FTC or VEX (months) | What "done" looks like |
|---|---|---|---|
| Read and strategize | Days 1 to 3 | Week 1 | A ranked list of what the robot must do |
| Prototype | Days 3 to 10 | Weeks 2 to 4 | Numbers: compression, speed, angle |
| Drivetrain rolling | End of week 2 | Week 4 | A driver is practicing |
| Mechanisms on | Weeks 3 to 5 | Weeks 5 to 9 | Scores by hand control |
| Automate | Weeks 5 to 7 | Weeks 8 on | Buttons do whole sequences |
| Practice and fix | From week 5 until you can't | Always | Full matches without a breakdown |

## Three rules teams learn the hard way

1. **Your schedule is wrong, so cut now.** Plan to finish in two thirds of the time you have. The last third disappears into broken parts and software.
2. **A robot that does two things every match beats a robot that does five things sometimes.** Go through the results of any event and look at who's picked: they're reliable, not flashy.
3. **Weight and wiring always lose.** If you don't give them owners in week 1, you'll be drilling holes and chasing loose wires in week 6.

> [!why] Why does everything take longer than you planned?
> You plan the steps you can *see*: cut, assemble, wire. You don't plan the part that arrives wrong, the hole that's off by a finger, or the evening when nobody has the key. They always come, only you never know which. So plan for two thirds of the time, and let the surprises have the rest.

## A weekly rhythm

- **Start of the week, 15 minutes:** each group says what it finished, what's next and what it's waiting for. Write the blockers where everyone can see them.
- **Midweek:** design review. Someone who didn't design it asks: How does it break? How do we take it off? How long to replace it?
- **End of the week:** put it all together and *run it*, even if it's ugly. Problems between parts only show up when they're together.

> **Tip:** keep a "week 1 of next year" list all season. By April nobody remembers what hurt in January.
=== Unit 1 The Season/Who Does What
A team fails more often from unclear jobs than from bad engineering. Give every part of the robot **one name**, not a group.

> [!why] Why one name, and not a group?
> If "electrical" owns the battery straps, three people each think that another one checked. If **Maya** owns them, Maya checks. It isn't about blame. It's about there being one person who *lies awake* over it.

## The jobs

| Group | Does | Good first task for a new member |
|---|---|---|
| Design (CAD) | Every part before it's cut | Model a bracket that already exists |
| Build | Cutting, drilling, assembly | Deburr and tap parts, then assemble a gearbox |
| Electrical | Layout, wiring, labels, batteries | Crimp 20 connectors and pull-test each |
| Programming | Teleop, sensors, autonomous | Make a light change when a sensor sees something |
| Strategy | Rules, priorities, scouting | Summarize one section of the rulebook |
| Business and outreach | Money, awards, sponsors, events | Write one thank-you letter with a photo |
| Drive team | Driver, operator, coach, human player | Learn every rule that gets a penalty |

## What separates strong teams

- **Drive team picked by tryouts**, on time through a course and calm after a mistake, not by seniority. Pick them early so they get the hours.
- **One person owns weight.** They keep a spreadsheet: part, estimated weight, real weight. Estimates are nearly always low, so add 15%.
- **One person owns integration**: the space and wiring between mechanisms, which otherwise belongs to nobody.
- **Mentors ask questions.** If a mentor's hands are on it, a student should be next to them learning how.

## Teaching the next group

Pair every experienced member with someone new for one job each week. When the new person can teach it to someone else, they own it. Teams that skip this rebuild from nothing every three years.
=== Unit 1 The Season/Practice, Save This Season
> **It's the start of week 5 of 8.** The drivetrain rolls. The arm is on, but the claw isn't finished. The climber exists only as a drawing. The wiring is "nearly done". Nobody has driven. The robot weighs 118 of 125 pounds, and the climber will weigh 14.

> [!question] 1. What's the biggest problem?

> [!answer]- Check
> Not the claw. **Nobody has driven**, and they're counting on something that can't be bolted on: 118 + 14 = 132 pounds, 7 over the limit. Both were decided weeks ago, by nobody.

> [!question] 2. What do you cut, and how do you say it to the people who designed it?

> [!answer]- One way
> The climber. "**Your drawing is good, and we're putting it in the notebook with the math. It isn't going on this robot, because we don't have the weight or the weeks.** We need you two on the claw, since that's what we'll score with." Today, in person, with a reason, and with a real job.

> [!question] 3. Plan the last four weeks in one line each

> [!answer]- One way
> **5:** claw on, wiring finished and labeled. Someone drives every evening, even without the claw. **6:** scoring by hand control; a drive-forward auto that works 20 times out of 20. **7:** full practice matches, and fix what breaks. **8:** nothing new. Spares, checklists, driving.

> [!question] 4. On Friday of week 6 a member has "a much better idea" for the claw. What do you ask?

> [!answer]- One way
> "**What does ours miss, out of 20?**" If ours gets 17, the idea goes into the off-season list. If it gets 6, give them two days and a date: "If yours beats it by Sunday night, we'll switch."

> [!why] Why is nothing new allowed in the last week?
> A new part brings *new ways to break*, and you'll have no time left to find them. A robot whose faults you know is worth more than a better one you don't know.
=== Unit 2 Strategy/Reading the Game
Before anyone draws a robot, everyone reads the **whole** rulebook. Then take the rulebook quiz: write ten questions, trade, and answer from memory. Penalties lose more matches than slow robots do.

## Step 1: list every way to score

For each one, estimate a full **cycle**: get a game piece, cross the field, line up, score, return.

![[points-per-second.svg|Points per second for made-up tasks. The climb is worth the most for its time, but you can only do it once.]]

**Points per second = points ÷ seconds for the whole cycle.** Time real people walking it on a taped-out floor. Then add 30%, because defense and mistakes happen.

> [!why] Why divide by the seconds, and not just take the most points?
> Time is the only thing you can't get more of. Every match is 135 seconds for everyone. A 12-point task that takes a minute is worse than a 3-point one you can do ten times. So always ask, *what else could I have done in that time?*

## Step 2: what can one robot really do?

Say a cycle takes 15 seconds and teleop is 135 seconds. That's 9 cycles at best, and good teams get perhaps 6 or 7. Multiply by the points. Now compare that with a robot that does the lower goal in 9 seconds.

**Worked example**
- High goal: 5 points, 15 s, 80% go in. 135 ÷ 15 = 9 tries × 0.8 × 5 = **36 points**
- Low goal: 3 points, 9 s, 98% go in. 135 ÷ 9 = 15 tries × 0.98 × 3 = **44 points**

The easier goal wins. This is why accuracy belongs in the math from the start.

## Step 3: look for the odd rules

- Bonus ranking points: often worth more than winning by a lot
- Endgame: a few seconds of work for the price of several cycles
- What the *alliance* can do together that no single robot can
- Places on the field where you can't be touched

> **Tip:** act it out. Six people, tape on the floor, a stopwatch, and cardboard boxes as robots. You'll find traffic jams no spreadsheet shows.
=== Unit 2 Strategy/Choosing What to Build
Now turn the numbers into a robot you can finish.

## Three lists

1. **Must:** without this we can't play (drive, get a piece, score it somewhere)
2. **Should:** wins matches (fast intake from the floor, a working auto)
3. **Could:** nice (a second scoring height, a trick endgame)

Build **every must before any should**. Most teams reverse this without noticing, because the *could* list is more fun.

## The decision matrix

Score each idea 1 to 5, and multiply by how much it matters **to your strategy**.

| Idea | Speed ×3 | Reliable ×5 | Can we build it ×4 | Weight ×2 | Total |
|---|---|---|---|---|---|
| Claw arm | 2 | 4 | 5 | 4 | 54 |
| Roller intake and elevator | 5 | 4 | 3 | 2 | 51 |
| Catapult | 3 | 2 | 3 | 3 | 37 |

Agree on the weights **before** scoring, or people pick weights that let their idea win. If two are close, prototype both.

> [!why] Why agree on the weights first?
> If you score first, everybody sees which idea is winning, and suddenly "weight" matters a lot to the person whose idea is light. Decide what matters while nobody knows whom it helps.

## Prototype to get numbers, not opinions

Wood, screws, a hand drill for a motor. The goal of a prototype is to fill in a table:

| Compression | Roller speed | Grabbed out of 20 |
|---|---|---|
| 1/4 in | slow | 9 |
| 1/2 in | slow | 14 |
| 1/2 in | fast | 19 |
| 1 in | fast | 12, jams |

Change **one thing at a time**, 20 tries each. Those numbers go straight into the final design.

## Kill ideas early

Give each prototype a date. If it isn't working by then, it's off the robot, and nobody's feelings get a vote. The hours you save go to driver practice.
=== Unit 2 Strategy/Playing the Match
The best strategy fits on a sticky note. The driver should be able to say it back in ten seconds.

## Before the match (two minutes with your partners)

1. "What do you do *best*?" Believe your scouting, not their answer.
2. Agree on lanes: who goes left, who goes right. Crossing paths costs everyone.
3. Who starts where, and does each auto stay out of the others' way? Ask for a "just drive forward" auto as a backup.
4. Endgame: who, where, and **when you leave to do it**. Say a number of seconds.

## During

The **coach** watches the clock, the score and the whole field, so the driver never has to look away. Use few words, the same every time: "Two more, then climb." "Defense, left." "Thirty."

> [!why] Why only a few words, always the same?
> The driver is watching a robot 40 feet away, among five others. A sentence takes two seconds to understand. "Thirty" takes none, because they've heard it in fifty practices and know exactly what to do.

## Playing defense

- Slow down their **best** scorer where it hurts most: in the narrow part of their path, not at the goal
- Know the pinning rule by heart, and count out loud
- Ten seconds of good defense on a robot that scores 40 is worth more than one extra cycle by a robot that scores 10

## Beating defense

- Keep moving. A robot that stops to line up is easy to push.
- Have two places you can score from
- Spin off a hit instead of pushing back

![[bumpers.svg|Bumper height matters: whoever's lower lifts the other robot's front wheels]]

Corners cut at an angle, or rounded, also make it easier to spin out when someone hits you square on the side.
=== Unit 2 Strategy/Practice, Which Robot Would You Build
A made-up game. Teleop is **120 seconds**.

| Task | Points | Full cycle | Goes in |
|---|---|---|---|
| High shelf | 6 | 20 s | 90% |
| Middle shelf | 4 | 12 s | 75% |
| Floor box | 2 | 6 s | 95% |
| Climb (once) | 12 | 15 s | depends on you |

> [!question] 1. How many points can each scoring task bring in 120 seconds?

> [!answer]- Check
> **High:** 6 cycles × 0.9 × 6 = **32**. **Middle:** 10 × 0.75 × 4 = **30**. **Floor:** 20 × 0.95 × 2 = **38**. The humble floor box wins, and it's the easiest one to build.

> [!question] 2. Is the climb worth it, if you make it 6 times out of 10?

> [!answer]- Check
> It's worth 0.6 × 12 = **7.2** points on average. In the same 15 seconds, the floor box brings 2.5 cycles × 0.95 × 2 = **4.75**. So yes, by about 2 points.

> [!question] 3. How reliable must it be, at least?

> [!answer]- Check
> 4.75 ÷ 12 = about **40%**. Below that you'd do better to keep scoring. Now the whole team has a number to aim at, and a reason to leave the climber off if it doesn't get there.

> [!question] 4. In your prototype the floor cycle takes 9 seconds, not 6. What changes?

> [!answer]- Check
> 120 ÷ 9 = 13 cycles × 1.9 = **25**. Now the *high shelf* is best. **One** measurement turned the whole strategy over. That's why you tape out the floor and time real people before anyone draws a robot.

> [!why] Why is your guess for the cycle time always too good?
> You picture a clear field, a perfect pickup and a calm driver. Real matches have five other robots in them. Add 30%, and be glad if you're wrong.

> [!question] 5. Must, should or could? *Drive. Pick up from the floor. A camera. Score in the floor box. Climb. LED lights.*

> [!answer]- Check
> **Must:** drive, pick up, score in the box. **Should:** climb (if it passes 40%). **Could:** the camera, the lights. (Though a light that says "I've got one" costs ten minutes, and saves the driver looking.)
=== Unit 3 Drivetrains/Choosing a Drivetrain
> The drivetrain is the most important mechanism on the robot. If it fails, nothing else matters. Never trade it away for something fancier.

![[drivetrains.svg|How each type moves]]

| Type | Good at | Watch out for |
|---|---|---|
| **6-wheel tank** | Pushing, simple, cheap, tough | Can't slide sideways |
| **8-wheel tank** | Rocks less than 6-wheel, crosses bumps | A little more drag when turning |
| **Mecanum** | Sliding sideways, lining up | Easily pushed, loses power, needs a flat floor |
| **X-drive** | Like mecanum, faster on the diagonal | Awkward frame, easily pushed |
| **H-drive** | Tank plus a sideways wheel | Heavy, and the middle wheel must be pressed down |
| **Swerve** | Everything at once | Cost, weight, programming, many parts |

![[mecanum.jpg|A mecanum drivetrain by FTC Team 506. The rollers sit at 45 degrees.]]

> [!why] Why can mecanum slide sideways, and why is it easy to push?
> Its rollers sit at 45 degrees, so each wheel pushes *diagonally*. Turn the front and back wheels against each other, and the forward parts cancel, while the sideways parts add up. But the rollers also turn freely. When someone hits you, they simply roll, and there's little to hold you in place.

## So which one?

- **First or second year, any program:** tank. Spend the time you save on driving.
- **FTC with space to line up and little defense:** mecanum is popular for good reason
- **FRC with money, machined modules and a strong programmer:** swerve. Buy the modules and build a practice base in the *off-season*, never in week 1.

> [!why] Why does wide turn better than long?
> When a tank robot turns, its front and back wheels must slide *sideways* over the floor. The further they are from the middle, the longer that slide. Wheels far apart to the *left and right* do the opposite: they have a longer lever to turn you with.

## Hints from robots that last

- **Wide turns better than long.** The further apart left and right wheels are, compared to front and back, the less the wheels scrub.
- Put the battery and other heavy things **low and in the middle**. High weight tips, and off-center weight pulls to one side.
- You should be able to change a wheel in **five minutes** with the robot on a cart. Try it before the event.
- Protect chains and wires from the floor side as well. Bolts, zip ties and other robots' parts end up under you.
=== Unit 3 Drivetrains/Speed and Gearing Math
You choose a gear ratio to get a speed. Too fast and you can't push, accelerate or control it. Too slow and everyone passes you.

![[gear-ratio.svg|Small gear driving a big gear: more torque, less speed]]

> [!why] Why does a gearbox give you strength and take your speed?
> A small gear must go around several times to turn a big one once. So the big one is slower. But the motor has pushed through several turns to make that one turn, and all of that pushing is gathered in it. You never get anything for free: **ten times the twist, a tenth of the speed.**

## The formula

**Top speed (ft/s) = motor rpm ÷ ratio × wheel diameter (in) × π ÷ 12 ÷ 60**

Real robots reach about 80% of that because of friction and weight.

**Worked example.** A motor spins at 5,700 rpm through an 8.5 : 1 gearbox on 4-inch wheels.

1. Wheel rpm: 5,700 ÷ 8.5 = 671
2. Inches per minute: 671 × 4 × 3.14 = 8,428
3. Feet per second: 8,428 ÷ 12 ÷ 60 = **11.7 ft/s** free, or about 9.4 in real life

## What's normal?

- **FTC:** a free speed of around 4.5 to 6 ft/s is solid. With 4-inch wheels that's a ratio of about 16 : 1 to 20 : 1. Ratios like 40 : 1 are nearly always too slow for driving.
- **FRC tank:** roughly 10 to 14 ft/s free for one speed

## Short sprints matter more than top speed

Most trips are 10 to 25 feet. A robot geared for 18 ft/s may never get there before it has to brake, and it'll draw huge current trying. Gear for how fast you cover **your usual cycle distance**. Free online calculators plot this for you.

## Be traction-limited

You want the wheels to **slip before the motors stall** in a pushing match. Slipping wheels are safe. Stalled motors pull hundreds of amps, heat up and drain the battery (see [[Batteries and Brownouts]]). If they stall first, gear lower or set a current limit.
=== Unit 3 Drivetrains/Building One That Lasts
## Drop center: why six wheels turn at all

![[drop-center.svg|The middle wheel sits 1/16 to 3/16 inch lower]]

If all six wheels touched the floor, turning would drag the corners sideways. Lowering the center pair by **1/16 to 3/16 inch** leaves only four wheels down at a time. More drop turns more easily, but rocks more, which hurts a tall robot and a precise auto. Eight wheels, with the middle four lower, rock less.

> [!question] Think first
> You push a shopping cart whose wheels don't swivel, and try to turn it. What happens, and what has it got to do with six wheels?

> [!answer]- Check
> It scrapes and fights you, because every wheel wants to roll *straight*. If you tip it onto two wheels, it spins easily. Dropping the center wheels does the same: at any moment you're rocking on four wheels that are close together.

## Chain

![[chain.svg|Two sizes of roller chain and how they're put together]]

- **#25** chain is light and strong enough for most things. **#35** is heavier, and forgives sloppy alignment, so it's good if you don't have precise machines.
- **Avoid master links and half links** on the final robot. A chain with a master link breaks *at the master link*. Use a chain tool, and design center distances that need an even number of links.
- For two equal sprockets, make the distance a multiple of **0.25 in for #25** or **0.375 in for #35**. Many teams add about 0.018 in (#25) or 0.012 in (#35) to keep it snug.
- Check tension with a finger: a little play is fine, and flopping isn't. Chain stretches in its first hours, so check again.

## Bolts that stay in

Vibration undoes everything.

- **Nylon lock nuts** wherever you can reach both sides
- **Blue 242** threadlocker for small bolts (#8 and under). **Red 262** for #10 and up.
- Never put threadlocker on **polycarbonate**: it cracks. And never together with nylon lock nuts: it ruins the nylon.
- Draw a line across the bolt head and the part with a paint pen. If the line's broken, it's coming loose.

## The first-hour test

Run it on blocks for ten minutes each way. Feel the gearboxes: warm is fine, hot isn't. Then drive hard for ten minutes and re-tighten everything. Do this at home, not at the event.
=== Unit 3 Drivetrains/Practice, Gear It Yourself
Have a calculator ready. Use: **top speed = rpm ÷ ratio × diameter × π ÷ 12 ÷ 60**.

> [!question] 1. A 6,000 rpm motor, a 10 : 1 gearbox, 4-inch wheels. Top speed? And in real life?

> [!answer]- Check
> 600 rpm × 4 × 3.14 = 7,540 inches a minute. ÷ 720 = **10.5 ft/s**. Real: 80%, so **8.4 ft/s**.

> [!question] 2. You'd like 12 ft/s free. Which ratio?

> [!answer]- Check
> Backward: 12 × 720 = 8,640 inches a minute. ÷ 12.57 = 687 rpm at the wheel. 6,000 ÷ 687 = **8.7 : 1**.

> [!question] 3. A 12-tooth gear drives a 60-tooth one. On the same shaft, a 20-tooth sprocket drives a 40-tooth one. What's the whole ratio?

> [!answer]- Check
> 60 ÷ 12 = 5, and 40 ÷ 20 = 2. **Multiply: 10 : 1.** *Driven* divided by *driving*, for each step.

> [!question] 4. Your usual trip is 15 feet. Your teammate wants 18 ft/s. What do you say?

> [!answer]- One way
> "We'd be braking before we got there." Higher gearing means less push at the wheels, so it takes *longer* to get going. Over 15 feet a robot geared for 11 often arrives first. "Let's plot both on a calculator, and look at the time for 15 feet, not the top speed."

> [!question] 5. In pushing matches your robot stops dead, the wheels don't slip, and the lights dim. What's wrong, and what are two fixes?

> [!answer]- Check
> The motors stall *before* the wheels slip, and pull enormous current. **Gear lower**, or set a **current limit**. You *want* the wheels to spin on the carpet: a slipping wheel does no harm.

> [!why] Why is there no single right speed?
> Speed and push come from the same motor, and the gearbox only trades one for the other. So the question is never "how fast can we go?" but "**what do we do most?**" Short trips and shoving: go lower. Long empty runs: go higher.

> [!question] 6. The robot turns well, but rocks when it stops, and the lift sways. What do you change?

> [!answer]- Check
> Less **drop** on the center wheels, say 1/16 inch in place of 3/16. And move the heavy things lower. You'll turn a bit less easily, so test it.
=== Unit 4 Mechanisms/Intakes
A great intake is the biggest single upgrade most robots can make. The standard is **"touch it, own it"**: the moment the piece touches you, it's yours.

![[intake.svg|The roller's surface has to move faster than the robot does]]

## The speed rule

If the roller's surface moves slower than the robot drives, you'll just **push** the piece along the field. Make it faster than your drive speed. Many top teams aim for about **twice**.

**Surface speed (ft/s) = roller rpm × diameter (in) × π ÷ 720**

*Example:* you drive at 10 ft/s and want 20. With a 2-inch roller: 20 × 720 ÷ (2 × 3.14) = **2,290 rpm**.

> [!why] Why faster than the robot?
> Think of the piece lying on the floor while you drive at it at 10 feet a second. If the roller pulls it in at 6, you reach it faster than it moves, so you *hit* it, and it bounces away. At 20 it's gone inside before you arrive.

## Compression

The roller must squash the piece, or the piece must squash the roller. Soft wheel on hard piece, hard wheel on soft piece. Prototype a few gaps and count, as in [[Choosing What to Build]]. Too little slips, and too much jams or stalls the motor.

## Which shape?

| Shape | Good for |
|---|---|
| Top roller | Balls: pulls them under and in |
| Top roller with a "dustpan" plate | Flat things: rolls them up onto a thin plate |
| Side rollers | Boxes and cones, gripped from both sides |
| Two rollers (a roller claw) | Big, soft balls |
| Pincher | Simple, but not "touch it, own it": you have to line up |

## Hints

- **Wide is forgiving.** Every extra inch is an inch the driver doesn't have to be accurate.
- Mecanum wheels on the outside of a roller push pieces toward the **middle**
- Use **polycarbonate**, not acrylic, for side plates. Acrylic shatters when hit.
- It's outside your bumpers, so it *will* be hit. Let it fold back or flex, and carry a spare.
- Add a sensor that sees the piece. Stop the roller, or drop to a gentle hold, so the motor doesn't cook while stalled.
- Set a **current limit**. A sudden current spike is also a free sensor: it means you've got one.
=== Unit 4 Mechanisms/Elevators and Linear Slides
Elevators (FRC) and linear slides (FTC) lift things straight up. They're strong and easy to aim, and the hard part is keeping them from jamming.

![[elevators.svg|Two ways to string a two-stage lift]]

| | Cascade | Continuous |
|---|---|---|
| Moves | All stages together | Top stage first |
| Load on the motor | Higher | Lower |
| Rigging | Simpler | Trickier |
| Wires to the top | Easier to manage | Harder |

Start with **one stage** if it reaches. A single stage nearly doubles your height, and every extra one adds slop.

## Why lifts jam, and the fix

- **Not enough overlap.** Keep the bearings in each stage spread well apart: at full height, leave overlap of at least a quarter of the stage's length. The lowest stage needs the most.
- **Pulled from one side.** Pull in the center, or both sides equally
- **Not square.** Measure both diagonals of the frame. They should match.

> [!why] Why does a drawer jam when you pull it at one corner?
> It twists a little, and its two sides wedge themselves against the frame. The harder you pull, the harder they wedge. A lift is a drawer standing up. **Bearings far apart** resist the twist, and pulling in the middle never starts it.

## Counterbalance

Constant-force springs or surgical tubing can carry the weight for you. If the springs add up to the weight of what's lifted, the motor only has to *move* it, not hold it. That means a faster gear ratio, less heat, and it won't crash down when power's cut. Constant-force springs can cut you: wear glasses and gloves.

## Hints

- **Hard stops** top and bottom that can take full speed, because one day the code will be wrong
- A limit switch at the bottom to set zero every time
- Belt or strong cord (Dyneema) is light. Chain is easy to work with but heavy.
- Pre-stretch cord overnight with a weight, then re-tension after the first practice
- Plan the wires on day one: a loop, a chain carrier or a retractable cable
=== Unit 4 Mechanisms/Arms
Arms are simpler to build than lifts, but harder to hold still.

> [!question] Warm up
> Hold a full bottle with your arm straight out. Then hold it close to your chest. Same bottle. Why is one so much harder?

> [!answer]- Check
> It's the **distance**. Weight far from your shoulder twists it much more. That's *torque*: weight times distance. Straight out is worst, and with your arm hanging down it's nearly nothing, for a robot as well.

## Torque: do this math first

**Torque needed = weight × distance from the pivot**, worst when the arm is **level**.

*Example:* a 5 lb claw at the end of a 24 in arm, plus a 4 lb arm whose middle is at 12 in.
(5 × 24) + (4 × 12) = 120 + 48 = **168 in-lb**

If your motor should work at about 4 in-lb, you need 168 ÷ 4 = 42 : 1. Allow for friction and safety and choose about **60 : 1**.

Never design for a motor's *stall* torque. Aim for a quarter or so of it.

![[motor-curve.svg|A motor is happiest well below stall. At stall it makes only heat.]]

## Make the end light

Moving a 1 lb motor from the claw to the pivot saves more than its weight, because distance multiplies it. Drive the claw with a belt or chain running down the arm.

## Counterbalance it

![[arm-spring.svg|A spring behind the pivot pulls against the weight]]

Extend the arm a little past the pivot and add a spring or surgical tubing from there to the frame. Your motor needs less gearing, uses less power, and the code gets easier. An arm that swings over the top needs a cleverer setup, since the pull has to change direction halfway.

## Take out the wobble

Slop in the gears (backlash) turns into inches at the end of a long arm.

- Put your **biggest reduction last**, right at the pivot
- Make the final stage a tensioned chain on a large sprocket
- Mount the **sensor at the pivot**, not on the motor, so it measures the arm and not the slop
- Use an **absolute encoder**. It knows the angle when you switch on, wherever the arm is.
- Clamp or pin hubs to shafts. A set screw alone will spin.
=== Unit 4 Mechanisms/Shooters
A shooter's job isn't power. It's doing **exactly the same thing** every time.

## Flywheels

A spinning wheel presses the ball against a curved hood and throws it.

- Exit speed is about **half** the wheel's surface speed with one wheel (the hood isn't moving), and close to the full speed with two
- **More wrap** around the wheel means more contact, more speed and a flatter shot
- **Compression** has to be even all along, or shots spray

## Why the second shot misses

Each ball steals energy, so the wheel slows down. Fixes, from cheapest:

1. **Wait** until it's back up to speed before feeding. Check the speed in code; don't guess with a timer.
2. Use feedforward plus P control (see [[Tuning PID]]) so it recovers fast
3. Add **inertia**: heavy material at the *rim* counts most
4. Gear a small, heavy wheel to spin much faster than the shooter. NASA's Team 118 used a 1.5 lb brass wheel that acted like a 15 lb one.

> [!why] Why does weight at the rim help more than weight in the middle?
> A heavy rim is moving *fast*, so it stores far more energy than the same weight near the axle. The ball takes its bite, and the wheel hardly notices. It's the same reason that a skater spins slower with arms out: weight far from the center counts much more.

## Consistency checklist

- [ ] Balls enter in the same place, at the same speed
- [ ] New and worn balls both tested
- [ ] Wheel speed logged for every shot
- [ ] Hood can't flex: push on it and watch
- [ ] Bearings rated for the speed. Round bores vibrate less than hex.

## Finding your shots

Park at five distances. At each one, find the wheel speed (and hood angle) that makes 9 of 10. Put them in a table and have the code **interpolate** between them using the distance from a camera. That's how most good teams do it, and it beats a physics formula.

## Catapults and punchers

Better for odd or squishy shapes that change size, because they don't depend on compression. Watch the pressure: if they're pneumatic, a half-empty tank shoots short.
=== Unit 4 Mechanisms/Practice, Arm, Intake, Shooter
> [!question] 1. A 3 lb claw sits at the end of a 20 in arm. The arm itself weighs 2 lb, and its middle is at 10 in. What torque holds it level?

> [!answer]- Check
> (3 × 20) + (2 × 10) = 60 + 20 = **80 in-lb**.

> [!question] 2. Your motor is comfortable at 4 in-lb. Which ratio?

> [!answer]- Check
> 80 ÷ 4 = **20 : 1** at the least. With friction and safety, take about **30 : 1**.

> [!question] 3. You move a 1 lb motor from the claw down to the pivot. What do you save?

> [!answer]- Check
> 1 × 20 = **20 in-lb**, a quarter of the whole load, for moving *one pound*. Look for this first, before you buy a stronger motor.

> [!question] 4. The arm is raised to 60 degrees above level. Does it need more torque, or less?

> [!answer]- Check
> **Less, about half.** What counts is how far *out* the weight is, not how far *along*. At 60° it's only half as far out (cos 60° = 0.5). Straight up it needs none. That's why real arm code has a cosine in it.

> [!question] 5. You drive at 8 ft/s, and want the roller twice as fast. It's 3 inches across. What rpm?

> [!answer]- Check
> 16 × 720 ÷ (3 × 3.14) = about **1,220 rpm**.

> [!question] 6. Your intake grabs 19 of 20 at home. At the event it's 12 of 20. What do you look at?

> [!answer]- One way
> **What's different?** New game pieces are stiffer or more slippery than your worn ones. The carpet is newer. The roller has picked up dust. A hit bent it, and the *gap* has changed: measure it. Don't redesign before you've measured.

> [!question] 7. The first shot goes in, and the next two fall short. Why, and what's the cheapest fix?

> [!answer]- Check
> The first ball took energy from the wheel, and it hasn't got back to speed. Cheapest: **don't feed the next ball until the measured speed is back.** It's one line of code. Then faster recovery (feedforward and P), then a heavier rim.

> [!why] Why fix it in code before you fix it in metal?
> Code costs minutes, and you can take it back. But code can only *wait*. If waiting costs you two cycles a match, that's when metal is worth it.
=== Unit 5 Electrical/Motors and Current
## The trade-off

Every motor slows down as it works harder. **Power is highest at half its top speed**, but it runs hot there. Design so that normal work happens at 70 to 90% of free speed.

![[motor-curve.svg|Speed falls in a straight line as torque rises]]

| Word | Means |
|---|---|
| Free speed | rpm with nothing attached |
| Stall torque | The most it can twist, when it isn't turning |
| Stall current | The huge current it draws then |
| Continuous | What it can do without overheating |

**Two motors on one gearbox** give twice the torque at the same speed. **A higher ratio** gives more torque and less speed.

> [!why] Why does a stalled motor get so hot?
> A motor that's turning also works as a little generator, and that pushes *back* against the battery. So only a small current flows. When it stops turning, nothing pushes back. The full current rushes in, does no work at all, and becomes heat.

## Brushed or brushless?

Brushless motors are more efficient, last longer and can report their own speed, but they need their own controllers. Brushed ones are cheap and simple. Small fan-cooled motors die within seconds if stalled, because the fan stops as well.

## Current limits: free reliability

Set one on every mechanism. Starting points for FRC-size motors:

| Mechanism | Limit |
|---|---|
| Intake roller | 20 to 30 A |
| Arm or elevator | 30 to 40 A |
| Drive, each motor | 40 to 60 A |

Then tune: lower until it can't do its job, and go back up a bit. You'll have fewer popped breakers, cooler motors and a stronger battery at the end of the match.

> **Tip:** self-resetting breakers trip *more easily* after they've tripped once. If one pops in a match, replace it.
=== Unit 5 Electrical/Wiring That Survives
Most "the robot just died" moments are a wire. Build it as if someone will shake it for three hours, because they will.

## The rules

1. **Tug every connection** the day you make it, and again before each event. If a battery lug can be turned by hand, it's too loose.
2. **Strain relief:** tie the wire down close to every connector, with a little slack at the connector itself, so a pull never reaches it
3. No **whiskers**: one stray strand can short out a controller
4. **Label both ends** of every wire with the device and its number
5. Keep a one-page map: device, port, ID, breaker size. Tape a copy inside the robot.
6. Keep wires away from anything that moves, **including where it goes when it's bent or broken**

## The CAN bus

Many FRC devices share one pair of wires.

![[can-bus.svg|One line from the controller to the power panel]]

- **A chain, not a star.** In and out of each device, one after the next.
- A **120 ohm** resistor at each end. They're usually built in to the controller and the power panel, so make those the ends.
- With the power off, measure across the pair: **about 60 ohms** is healthy. About 120 means one end is missing or the line's broken. Near 0 is a short.
- Twist the pair, and never leave a device's ID at the factory number. Two devices with the same ID cause baffling faults.

## Finding a break fast

Unplug at the middle and test each half. Then halve again. A bus with 16 devices takes four checks, not sixteen.

> [!why] Why should it read 60 ohms and not 120?
> There are two resistors of 120 ohms, one at each end, side by side. Current has *two* ways to go, so it's twice as easy, and together they read half: 60. If you read 120, only one of them is connected, so the line is broken somewhere, or an end is missing.

## Protect the radio

It's built for a shelf, not a robot. Mount it on foam, away from motors, somewhere its lights can be seen, and give it a second power path if the rules allow.
=== Unit 5 Electrical/Batteries and Brownouts
A **brownout** is when the battery's voltage dips so far that the robot switches its own outputs off to save its brain. It looks like the robot stuttering or freezing in a pushing match.

![[brownout.svg|What the roboRIO does as the voltage drops]]

On an FRC roboRIO:

| Volts | What happens |
|---|---|
| Below 6.8 | Servo power starts to fade |
| Below **6.3** (6.75 on the 2.0) | All motor outputs are cut until it's back above 7.5 |
| Below about 4.5 | It restarts, and you lose many seconds |

## Why it happens

A fresh battery sags badly if you pull more than about 240 A for over a second or two. Four drive motors at 60 A each is already 240, before you lift anything.

> [!why] Why does the voltage drop when you pull hard?
> Every battery has a little resistance *inside*. The more current you draw, the more of its voltage is used up in there: 240 amps through 0.015 ohms takes 3.6 volts before anything reaches your robot. An old battery has more resistance, so it loses more. That's why the same robot is fine on one battery, and dies on another.

## Preventing it

1. Set **current limits**, starting with the drive
2. Gear lower, so the wheels slip instead of the motors stalling
3. **Don't do everything at once.** Have code slow the lift while the robot is accelerating.
4. Ramp the joystick: 0 to full in 0.2 to 0.3 seconds is barely noticeable to a driver
5. Check every high-current connection. A loose lug wastes volts as heat: if it's warm after a match, fix it.

## Looking after batteries

- **Number them** and log each use: match, volts before and after
- Test internal resistance. Around 0.015 ohm or less is good, and over about 0.02 is for practice only.
- Charged and rested reads about 12.7 V or more. Never store one flat.
- A **dropped** battery is a bad battery until it's fully tested
- Never carry one by its wires
- Save your two best for the playoffs
=== Unit 5 Electrical/Practice, Why Did It Die
Find the cause, and say how you'd **prove** it, before you open each one.

> [!question] 1. The numbers
> Four drive motors take 60 A each. The arm takes 40 A, the intake 30 A. The battery rests at 12.7 V and has 0.015 ohm inside. What's its voltage when everything pulls at once?

> [!answer]- Check
> 240 + 40 + 30 = 310 A. 310 × 0.015 = 4.65 V lost. 12.7 − 4.65 = **about 8 V**, and the wiring takes some more. You're alive, but close.

> [!question] 2. The same robot with an old battery, 0.025 ohm

> [!answer]- Check
> 310 × 0.025 = 7.75. 12.7 − 7.75 = **about 5 V**: far under 6.3, so the outputs are cut. **Nothing on the robot changed.** That's why you number and test batteries.

> [!question] 3. Name two changes that keep it alive on *both*

> [!answer]- One way
> Limit the drive motors to 45 A: 180 + 70 = 250 A. Lost: 3.75 V on the good one and 6.25 V on the old one, which leaves about 9 and **6.45**. Just enough. And don't run the arm while accelerating: another 40 A less.

> [!question] 4. Everything on the CAN bus after the lift motor has vanished. The meter reads 120 ohms.

> [!answer]- Check
> The wire's **broken right after the lift motor**, so only one end resistor is still connected. It moves with the lift, so it was bent a thousand times. Fix it, *and* move it, or it'll break again.

> [!question] 5. The intake stops in the second minute of each match, and works again in the pit.

> [!answer]- Check
> Its **breaker** is getting hot, trips, and cools down while you walk back. Look at the log for its current. Cause: it's stalling on a held piece. Fix: a current limit, and a gentle hold when the sensor sees a piece. Replace the breaker.

> [!question] 6. After each hard hit, you lose contact for 40 seconds.

> [!answer]- Check
> Something **restarts**: 40 seconds is about what a radio needs to start up. Shake its power plug by hand while someone watches the light. If it flickers, you've proved it.

> [!why] Why prove it before you fix it?
> If you change three things and it works, you don't know which one it was, and it may not have been any of them. In the next match it comes back. One change, one test.
=== Unit 6 Programming/Code a Team Can Live With
At an event someone will be fixing this in four minutes, with a queue forming. Write for that person.

## Structure

- One file or class for each mechanism, holding its motors, sensors and limits. Nothing else touches those motors.
- All the numbers in **one constants file**, with units in the name: `ARM_MAX_ANGLE_DEG`, not `MAX`
- Buttons run **commands** ("score high"), not motors
- Exactly **one** place sets each motor each loop. If two pieces of code fight over it, it stutters.

~~~java
// Good: the mechanism protects itself, whoever calls it.
public void setAngle(double degrees) {
  target = clamp(degrees, MIN_ANGLE_DEG, MAX_ANGLE_DEG);
}
~~~

## Give the driver less to do

One button for "get ready to score", one for "score". Behind them the code raises the lift, waits until it's up, then opens the claw. This is called a **state machine**: a list of states, and what moves you from one to the next.

| State | Does | Next, when |
|---|---|---|
| Intaking | Rollers in | Sensor sees a piece → Holding |
| Holding | Gentle grip, lift down | Button → Raising |
| Raising | Lift to height | Within 1 inch → Ready |
| Ready | Waits | Button → Scoring |
| Scoring | Rollers out | 0.4 s → Intaking |

> [!why] Why is "score high" better on a button than "lift motor up"?
> The driver has two thumbs and 135 seconds. If they run motors, their head is full of motors. If they say *what they want*, the code does the rest, the same way each time, even in the last ten seconds when hands shake.

## Safety nets

- Soft limits in code **and** hard stops in metal
- What happens if a sensor is unplugged? Pick a safe answer now. An encoder stuck at 0 can drive an arm through the frame.
- A manual override for every automatic thing

## Git, the short version

Commit when something works. Make a tag before each event (`event1-ready`). Never "just quickly" change the main branch in the queue without running it on blocks.
=== Unit 6 Programming/Lesson, Be the Controller
Most people meet PID as a formula, change numbers until the robot stops shaking, and never learn why it worked. Here you'll do the controller's job by hand for a few steps. Each part of PID will turn up because you *need* it.

You'll want paper and a calculator.

## The job

An elevator is at **0 cm**. You want it at **100 cm**. You choose the motor power, from −1 to 1. At full power it rises **20 cm per step**, at half power 10 cm, and so on.

> [!question] Think first
> The simplest plan: full power until it reaches 100, then off. What goes wrong on a real robot?

> [!answer]- Check
> It arrives at top speed, and a heavy carriage doesn't stop at once, so it sails past. Then what? Full power down, past again... This is called *bang-bang* control, and it shakes itself to pieces.

## A better idea: ease off as you get close

Let the power depend on how far you still have to go. That distance is the **error**:

error = target − where you are

power = 0.01 × error

At 0 cm the error is 100, so power is 1.0. It moves 20 cm.

> [!question] Your turn
> Now it's at 20 cm. Work out the error, the power, and where it ends up. Then do one more step.

> [!answer]- Check
> | At | Error | Power | Moves | Ends at |
> |---|---|---|---|---|
> | 0 | 100 | 1.00 | 20 | 20 |
> | 20 | 80 | 0.80 | 16 | 36 |
> | 36 | 64 | 0.64 | 12.8 | 48.8 |
> | 48.8 | 51.2 | 0.51 | 10.2 | 59 |

Quick at first, gentle at the end. That's **P**, for *proportional*, and the 0.01 is called **kP**.

> [!question] Predict
> What if kP were 0.02? What about 0.002?

> [!answer]- Check
> **0.02:** stronger, so it gets there sooner. (Power can't go above 1, so the first steps look the same.) **0.002:** full of good intentions, but only 0.2 power at the very start. It crawls.

## Now add gravity

We forgot something. An elevator is heavy. Say it takes **0.2 power just to hold it still**. With less than that, it sinks.

> [!question] Think it through
> Same rule, power = 0.01 × error. At what height does it *stop rising*?

> [!hint]- When does it stop?
> When the power is exactly enough to hold it, and no more: 0.01 × error = 0.2.

> [!answer]- Check
> error = 20, so it stops at **80 cm**. Twenty short, and it stays there.
> It can't do better: any closer, and P asks for less power than gravity needs.

This happens on real robots constantly: "*It always stops a bit low.*"

> [!question] What would you try?
> Your teammate says, "Raise kP." If kP were 0.1, how far short would it stop? Is there a catch?

> [!answer]- Check
> 0.1 × error = 0.2 → error = **2 cm**. Better! But now 10 cm away it already uses full power, so it races in and overshoots, then drops, then races up again. Raising P to beat gravity swaps "too low" for "shaking".

## The right fix

You already *know* gravity needs 0.2. So don't wait for an error to tell you. Just add it, always:

power = **0.2** + 0.01 × error

> [!question] Check it
> What's the power at 100 cm, when the error is 0?

> [!answer]- Check
> 0.2 + 0 = **0.2**, exactly enough to hold it. It stays at 100.

> [!key] Feedforward and feedback
> **Feedforward** is what you know beforehand (gravity, friction, the speed you want). **Feedback** (PID) fixes what you couldn't know. Let feedforward do most of the work.
> The 0.2 is called **kG**.

![[ff-pid.svg|Your 0.2 is the top path. Your 0.01 × error is the bottom path.]]

## Where D comes in

A real carriage has weight, so it keeps moving after the power drops. Suppose it's 5 cm from the target and rising fast.

> [!question] Think
> P only sees "5 cm to go" and says *push up a little*. What would *you* do, seeing how fast it's moving?

> [!answer]- Check
> Brake. You looked at the **speed**, not only the distance. That's **D**: it pushes against fast movement, and does nothing when it's still.

And **I**? It adds up error over time, to beat a small leftover error. You fixed that properly with kG. Most FRC teams leave I at zero, since it keeps pushing after it should have stopped.

## Now diagnose

Each of these comes from a real kind of problem. Decide *what you'd change first, and why*, then check.

> [!question] 1.
> The arm rises smoothly, stops 4 degrees low, and stays there.

> [!answer]- Check
> Holding still with an error means it lacks steady power: **kG is too small**. Not P.

> [!question] 2.
> It reaches the target, goes past, comes back, goes past, in smaller and smaller swings.

> [!answer]- Check
> Arriving too fast. **Lower P**, or add **a little D**.

> [!question] 3.
> When enabled, it slams *down* at full power, away from the target.

> [!answer]- Check
> **Disable!** The motor or the sensor is reversed. Error grows, so power grows, so error grows. No gain can fix a wrong sign. Move it by hand and watch the sensor's number.

> [!question] 4.
> It sits at the target, but buzzes.

> [!answer]- Check
> Too much **D** on a noisy sensor, or P so high that tiny errors matter. Halve D first.

> [!question] 5. The tricky one
> Perfect all morning. After lunch it stops 3 cm low, and nobody touched the code.

> [!answer]- Check
> The code didn't change, but the robot did. A tired **battery** gives less push for the same power, or something's rubbing. Check the battery first. (Better: ask for **volts**, not a fraction of whatever the battery has.)

## Try it for real

1. All gains at zero. Raise **kG** until the elevator floats when you let go
2. Raise **P** until it arrives briskly
3. Overshoots? A little **D**
4. **Before each change, say what you expect to happen.** If you're wrong, stop and find out why. That sentence is the difference between tuning and guessing.

Then use [[Tuning PID]] as your checklist in the pit.

## Before you go

Explain to a teammate, without the words P, I or D: *why does an elevator stop low, and why isn't "turn it up" the answer?*
=== Unit 6 Programming/Tuning PID
PID moves something to a target and holds it there. Each loop it looks at the **error**: target minus where you are.

- **P** pushes in proportion to the error. Far away, push hard.
- **I** adds up error over time. Fixes a small, stubborn gap.
- **D** reacts to how fast the error is shrinking. It's the brakes.

![[pid-p.jpg|More P gets there faster, then overshoots and rings]]

## Feedforward first

Don't make PID do everything. **Feedforward** is your best guess at the power needed, before any error appears.

![[ff-pid.svg|Feedforward does most of the work, and PID cleans up]]

| Gain | Covers | Needed for |
|---|---|---|
| kS | Friction: just enough to get moving | Everything |
| kG | Gravity | Arms and lifts |
| kV | Volts for each unit of speed | Everything that moves at a set speed |
| kA | Volts for speeding up | Heavy, fast things |

## Flywheel

1. All gains to zero
2. Raise **kV** until the speed settles at the target. Overshoots? Lower it.
3. Raise **P** until it recovers quickly after a shot, and back off if it buzzes
4. You nearly never need I or D here

## Elevator

1. Raise **kG** as far as you can **without** it creeping up. It should now float when you let go.
2. Raise **kV** until the straight parts of the motion match the plan
3. Raise **kA** until the curves match
4. Raise **P** until it just overshoots, then cut it by **20%**

## Arm

1. Hold it level. Raise **kG** until it stays put. (Real arm code multiplies this by the cosine of the angle, since gravity pulls hardest when it's level.)
2. Raise **kV** until big moves cover the right distance
3. Add **P** until it snaps to the target, then **D** to stop the bounce

![[pid-d.png|The same system with three amounts of D. More D rings less but responds more slowly.]]

## When it goes wrong

| It does this | Try |
|---|---|
| Swings back and forth | Less P, or a little more D |
| Stops just short | Check kG and kS first, then a tiny I |
| Slow, then a big overshoot | Too much I. Set it to 0. |
| Buzzes when still | Too much D, or a noisy sensor |
| Runs away at full power | Sensor or motor is **backwards**. Hit disable! |
| Worked yesterday | Battery, loose encoder, something bent |

Always test with a hand on the disable button, and **move the mechanism by hand first** to check the sensor counts the right way.
=== Unit 6 Programming/Autonomous
Autonomous points are the most dependable you'll ever score: there's no defense and no nerves.

## Build it in layers

1. **Leave the line.** 20 out of 20 before you go on.
2. **Score the piece you start with,** then leave
3. **One more piece**
4. Only now, the clever one

Every layer stays selectable. When a partner needs your lane or something breaks, you drop back a layer instead of doing nothing.

## Never trust a timer alone

A robot on a fresh battery travels further in two seconds than on a tired one.

| Tool | Tells you | Weakness |
|---|---|---|
| Wheel encoders | Distance | Wheels slip |
| Gyro (IMU) | Direction | Drifts slowly |
| Dead wheels | Distance without slip | Extra parts |
| Camera with field tags | Where you really are | Needs a clear view |

Good teams **combine** them: encoders and gyro all the time, corrected by the camera whenever it sees a tag. This is called pose estimation.

> [!why] Why combine sensors, if the camera knows where you are?
> It only knows when it can *see* a tag. In between, somebody's robot is in the way. The wheels always count, but drift a little with every slip. So use the wheels from moment to moment, and let the camera correct them whenever it can. Each covers what the other can't.

## Turning distance into numbers

**Counts per inch = counts per motor turn × gear ratio ÷ (wheel diameter × π)**

*Example:* 28 counts, 19.2 : 1, 4 in wheels: 28 × 19.2 ÷ 12.57 = **42.8 counts per inch**. Now *measure* it: drive 100 inches by the numbers, tape the real distance, and correct.

## Hints

- Speed up and slow down gently (a *motion profile*). Jerky starts slip, and slips ruin everything after them.
- Put a **time limit** on every step, so one missed sensor doesn't freeze the lot
- Start position is half the battle. Make a jig or a mark on the bumper for lining up.
- Test on *competition-like* carpet or tiles. Different floors slip differently.
- Film every run from the same spot. Watching two side by side shows what changed.
=== Unit 6 Programming/Debugging Under Pressure
Stay calm and halve the problem. Ask three questions, in order: **does it have power? is it being told to move? is it able to move?**

## The two-minute checklist

1. **Lights.** Every controller blinks a code. Print the meanings and tape them in the pit.
2. **Driver station messages.** Read the *first* error, not the last.
3. **Feel it** (power off): does it turn by hand?
4. **Swap.** Move the suspect motor's plug to a working one's place. Does the fault follow the motor or stay with the wire?

> [!why] Why swap instead of looking for longer?
> Staring tells you what *might* be wrong. A swap cuts the world in half: if the fault moves with the motor, it's the motor, and if it stays, it's everything behind the plug. One minute, and half of all possible causes are gone.

## Symptoms

| What you see | Likely cause |
|---|---|
| One mechanism dead, others fine | Breaker, loose plug, wrong ID |
| Everything past one point on the bus is dead | Broken CAN wire right there |
| Works, stops, works later | Breaker popping: stalling, or no current limit |
| Stutters | Two pieces of code setting one motor, or a loose connection |
| Won't start, "HAL error" | Two things set to the same port or ID, often old code nobody deleted |
| Loses connection when hit | Radio power, or a loose battery lug |
| Loses connection when pushing | Brownout |
| New motor controller behaves oddly | Its settings and ID weren't loaded |
| Drives in a curve | One side dragging, a dead motor, a flat-worn wheel |

## After every match, two minutes

- Download the log. Look at battery voltage, current for each motor, and loop times.
- Ask the drivers: "Anything feel different?" They notice things before they break.

> **Tip:** when something breaks at an event, write it down with what fixed it. Your list of ten will cover most of next year's.
=== Unit 6 Programming/Practice, Fix This Autonomous
> [!question] 1. Counts
> Encoder: 28 counts per motor turn. Gearbox 20 : 1. Wheels: 4 inches. How many counts for 48 inches?

> [!answer]- Check
> 28 × 20 ÷ (4 × 3.14) = **44.6 counts an inch**. × 48 = about **2,140**.

> [!question] 2. You run it, and it stops at 46 inches. What do you change, the 48 or the 44.6?

> [!answer]- Check
> The **44.6**, because it's wrong for *every* distance. 2,140 ÷ 46 = **46.5 counts an inch**. If you'd changed the 48 to 50, this step would be right, and the next one wrong.

> [!question] 3. "It worked on Thursday. Today it stops 5 inches early."
> The code: *drive at half power for 2.0 seconds.*

> [!answer]- Check
> Half power from a tired battery is less push, so it gets less far in the same time. **Never trust a timer alone.** Drive until the *encoders* say 48 inches, with the timer only as a limit in case something's stuck.

> [!question] 4. The states are *Intaking → Holding → Raising → Ready → Scoring*. A piece falls out while Raising. What does your robot do? What should it do?

> [!answer]- Check
> As written, it goes on raising, says it's ready, and "scores" nothing. Add an arrow: from **Raising** and **Ready**, if the sensor sees no piece for a quarter of a second → back to **Intaking**. For each state ask, "*what if the piece isn't there?*"

> [!why] Why wait a quarter of a second before believing the sensor?
> Sensors blink. A shadow or a bounce can hide the piece for an instant, and you'd throw away a good cycle. Real losses last. Waiting a little filters out the rest.

> [!question] 5. Your partner's auto needs your lane. Yours scores three pieces. What do you have ready?

> [!answer]- Check
> The smaller layers: *score one and stay*, or *leave the line*. They're chosen by a switch, tested, and named out loud. "We can run the one-piece on the left" is what a good partner sounds like.

> [!question] 6. The lift stutters only when the driver holds *two* buttons

> [!answer]- Check
> **Two pieces of code set the same motor**, one after the other, 50 times a second. Give the lift one place that sets it. Buttons should only change the *target*.
=== Unit 7 Documentation/Engineering Notebook
A notebook proves *how you think*. Judges have seen hundreds of robots, but they haven't seen your reasons.

## A page that scores well

1. **Date, people, goal.** "Get intake to 90% on the first touch."
2. **What we tried**, with a labeled sketch or photo
3. **What happened, in numbers.** A small table is perfect.
4. **What we decided, and why.** Include what you *rejected*.
5. **Next step, with a name**

> **Before:** "Worked on the intake. It's getting better."
>
> **After:** "Tested 1/4, 1/2 and 3/4 in compression, 20 tries each: 9, 19 and 14 pickups. 3/4 jammed because the motor stalled. Chose 1/2 in. Tomorrow Priya adds a current limit so jams clear themselves."

> [!why] Why write down what you rejected?
> A finished robot can't show that you *thought*. It might've been luck, or a copy. "We tried 3/4 inch, and it jammed" proves you looked, measured and chose. It also stops next year's team from trying 3/4 inch again.

## Show the whole loop

Judges look for **iteration**: problem → idea → test → change → test again. One mechanism followed through five versions beats five described once.

## Hints

- Write it the **same day**. Give one person the job each meeting and rotate.
- Put failures in. They're the best evidence of real engineering.
- Math counts: a gear ratio worked out by hand, a torque estimate, a decision matrix
- Make it easy to visit: contents page, page numbers, tabs, and a one-page summary at the front
- Never tidy up the past. Fix mistakes with a dated note.
=== Unit 7 Documentation/Awards and Talking to Judges
Many awards send teams to the next level. They reward *a team that will last*, not only a robot.

## Your five-minute pitch

| Time | Say |
|---|---|
| 0:00 | Who we are, in one sentence, and one number we're proud of |
| 0:30 | The **problem** we chose to solve in this game and why |
| 1:30 | Our cleverest piece of engineering: tried this, failed, changed that |
| 3:00 | Who we've helped, with one true story |
| 4:00 | How the team keeps going: money, teaching, next year |
| 4:30 | "What would you like to see?" |

- Everyone speaks. The person who **did it** answers about it.
- Practice being interrupted
- Hand them something to hold: an old version, a broken gear, a chart
- "I don't know, but Sam does. Sam?" is a great answer

## Outreach that counts

One thing done **every month** beats a dozen one-offs. Judges ask three questions: who did it help, how do you know, and would it go on without you?

> "We've taught Saturday robotics at the library for two years. 64 kids came, and 9 have joined teams. Two of them run it now."

Keep a simple log all year: date, event, people reached, hours, a photo. In March you'll be very glad.

> [!why] Why does "would it go on without you?" matter so much?
> A judge is looking for a team that changes something for good. A visit with a robot is a nice afternoon. If the library kids now run it themselves, you've made something that lasts, and that's the point of the whole program.

## Money

Give sponsors a clear menu (logo on the robot, a demo at their office), invite them to an event, and send a photo and thank-you within a week. Keeping a sponsor is far easier than finding one.
=== Unit 7 Documentation/Practice, Make a Judge Believe You
> [!question] 1. Rewrite this notebook entry. Invent sensible numbers.
> "Today we worked on the shooter. It wasn't working so we fixed it. It's much better now."

> [!answer]- One way
> "**Goal:** 9 of 10 from 12 feet. **Test:** 20 shots: first shots 19/20, second shots 8/20. The log showed the wheel 14% slow when the second ball arrived. **Change:** wait until the speed is within 2%. **Again:** 18/20, but 0.4 s slower for each shot. **Decided:** keep it, and try a heavier rim on Saturday. *Tom*." A goal, a test, a cause, a change, a price, a name.

> [!question] 2. A judge asks: "Why did you choose tank drive?" You chose it because it was the easiest.

> [!answer]- One way
> "**Because we're a second-year team, and wanted 30 hours of driving more than we wanted to move sideways.** We timed both on a practice frame: lining up took 1.1 seconds longer with tank, but it was running three weeks earlier." Easy can be a good reason, if you know what it *cost* you.

> [!question] 3. "What would you do differently?"

> [!answer]- One way
> "Weigh the parts from week 1. In week 6 we were 7 pounds over, and drilled holes for two evenings. Now one of us owns the weight list." A real mistake, a number, and what changed. Never say "nothing".

> [!question] 4. Which outreach line is stronger?
> a) "We reached 5,000 people at the county fair."
> b) "Eleven girls came to our Saturday class in the fall. Eight came back in the spring, and two now teach it."

> [!answer]- Check
> **b).** Five thousand people walked past. Eight came *back*. Judges ask who was helped and if it lasts.

> [!why] Why do judges trust you more when you admit a failure?
> Everybody's robot failed at something. If you say yours didn't, they know you're hiding it, or didn't notice. If you tell them and show the fix, they've seen exactly what they came for.

**Practice:** each member explains one part in 60 seconds to someone who's never seen a robot. If *they* can say it back, a judge will understand it too.
=== Unit 8 Competition/The Pit
![[field-2024.jpg|An FRC playing field set up for an event in 2024]]

You may have only a few minutes between matches. The pit is where they're won or wasted.

## The checklist, every match, done by the same two people

- [ ] New battery, **clicked and strapped**, voltage read out loud
- [ ] Tug test: battery, main breaker, radio, every motor plug
- [ ] Wheels turn freely, chains tight, nothing wrapped round an axle
- [ ] Every paint-pen line still lines up
- [ ] Arms and lifts through their whole travel by hand
- [ ] Bumpers: right color, tight
- [ ] Everything runs once on blocks
- [ ] Right auto chosen, *said out loud* to the driver

One reads, one does. Never from memory, however many times you've done it.

> [!why] Why read a list aloud that you know by heart?
> By the eighth match you're tired, and your memory shows you what you *usually* do, not what you just did. Pilots with 20,000 hours still read theirs. The one time it finds a loose battery pays for every other time.

## What to bring

| For | Take |
|---|---|
| Fast fixes | Zip ties, tape, clamps, hook-and-loop |
| Mechanical | A full set of hex keys, chain tool, spare chain, rivets, files, drill |
| Electrical | Multimeter, crimper, connectors, fuses and breakers, spare controller |
| Spares | One of everything outside the frame, already assembled |
| People | Water, food, earplugs, safety glasses for visitors, a first-aid kit |

## Fix it or leave it?

Ask: how long will it take, how long have we got, and **can we play without it?** If the first is more than half the second, pull it off and play simple. A half-fixed mechanism dies on the field.
=== Unit 8 Competition/Driving Practice
Give two teams the same robot, and the one with 40 hours of driving wins easily. It's the cheapest upgrade there is.

## How to practice

1. **Slow is smooth.** Full laps with no contact at half speed, then faster
2. **Drills**, not free driving:
   - Figure eights around two cones, timed
   - Pick up 10 pieces, timed, and count misses
   - Line up from five different angles
   - The full cycle, back to back, for a whole match length
3. **Practice being annoyed.** Have another robot or a person with a trash can lid get in the way
4. **Practice broken.** "Your lift just died. Go." Decide now what you'd do.
5. Finish every session with two real, timed matches

Log cycle times. If the average stops dropping, change the *robot* or the *buttons*, not only the driver.

> [!why] Why drills, and not just driving around?
> When you drive freely you do what you're already good at. A drill makes you repeat the one thing that costs you time, with a clock beside it. Then you can *see* if you're getting better.

## Set up the controls around the driver

- Turn sensitivity down: squaring or cubing the stick gives finer control near the middle
- A "slow mode" trigger for lining up
- Most-used buttons where fingers already rest
- **Rumble** the controller when a piece is picked up, so their eyes stay on the field
- Driver moves, operator handles mechanisms. Neither should have to think about the other's job.

## In the match

Look **ahead of** the robot, where you're going, not at it. After a mistake, say "next" out loud. The coach never says "why did you...?" until it's over.
=== Unit 8 Competition/Scouting and Picking
Good scouting makes an average robot a finalist, because it lets you choose the right friends.

## Collecting

Six people, one robot each, every match. Swap often: tired scouts invent data.

| Count this | Not this |
|---|---|
| Pieces scored, by place | "Good at scoring" |
| Pieces missed | "Seems fast" |
| Endgame: tried / worked | What their poster says |
| Seconds not moving, and why | |
| Fouls | |

Averages lie, so also write down the **worst** match. Eight good ones and two dead ones is a risk in the playoffs.

## Building a pick list

1. Friday night: rank the top 24 or so. Sort by *what you're missing*, not by total points.
2. Two lists: a **scorer** for your first pick, a **specialist** (defense, endgame) for the second
3. Go and look at the ones you like. Is the pit calm? Is it wired neatly? Are the drivers nice to work with?
4. A "do not pick" list, with reasons, kept private

> [!why] Why is the worst match as important as the average?
> In the playoffs one lost match can send you home. A partner who scores 40 and then 0 averages 20, and so does one who scores 20 each time. With the first you'll lose a match you should've won.

## If you won't be a captain

Make it easy to choose you. Visit likely captains before Saturday with **one page**: photo, what you do, your real numbers, and the job you want on their alliance. Then go and do exactly that in your last matches while they watch.

![[ftc-robot.jpg|FTC robots from the 2024-25 season. Robots that fit together make a better alliance than two that do the same thing.]]
=== Unit 8 Competition/Practice, Eight Minutes in the Pit
Your match ended with a hit. **You're on the field again in 20 minutes, and need 6 of those to queue.** The arm droops. The bumper hangs from one bolt. The driver says, "It pulled to the left."

> [!question] 1. What do you do first, second and third? Who does it?

> [!answer]- One way
> **Same moment, three people.** *Bumper:* one bolt, two minutes (you can't play without it). *Battery and the checklist*, always. *Left side:* lift the robot, and spin the wheels by hand: chain? A zip tie around the axle? The arm comes **last**, since you can score without it on the floor.

> [!question] 2. You find that the arm's shaft hub has slipped. The proper repair takes 15 minutes.

> [!answer]- Check
> You have about 14 at best, and a battery to change. **Take it off, or tie it down**, and tell the coach: "*No arm this match. We'll play defense, and take the floor box.*" Do the real repair in the next long break.

> [!question] 3. What do you tell your partners?

> [!answer]- One way
> The truth, early: "Our arm's down for this one. We can defend their best scorer, and still do the floor. Is that useful?" People remember who was honest on Friday when they choose on Saturday.

## Then: whom do you pick?

You score 35 a match on the high shelf, and you're slow on the floor. It's your turn.

| Team | Average | Worst | Notes |
|---|---|---|---|
| **A** | 40 | 0, twice in ten | High shelf, like you |
| **B** | 32 | 25 | Floor, quick, neat wiring |
| **C** | 12 | 8 | Defends well, climbs 9 out of 10 |

> [!question] 4. First pick? Second pick?

> [!answer]- Check
> **B first:** it never fails, and works where you don't, so you won't be in each other's way. **C second:** one good defender and a sure climb. **A** has the best average, but fights you for the same shelf, and is dead in one match out of five.

> [!why] Why not simply take the highest average?
> Points don't add up when two robots want the same place. An alliance is three *jobs*, not three scores. Ask "what are we missing?" before "who's best?"
=== References/Best Places to Study
Other teams will tell you almost everything. Learn from the ones who won.

## Read

| Source | Best for | Use it when |
|---|---|---|
| [NASA's Robot Design Guide](https://robotics.nasa.gov/downloads/nasarap-rdc-v101.pdf) | 300 pages on mechanisms, from Team 118 | designing anything. Start with intakes and arms. |
| [WPILib documentation](https://docs.wpilib.org/en/stable/) | Wiring, tuning and code. The tuning pages have simulators to play with. | you program or wire an FRC robot |
| [Game Manual 0](https://game-manual-0.readthedocs.io/) | The best FTC guide there is | you are in FTC. Start here. |
| [The Blue Alliance](https://www.thebluealliance.com/) | Every FRC match, with scores and video | scouting, or studying a game |

## Watch

| Source | Best for | Use it when |
|---|---|---|
| [FIRST Robotics Competition](https://www.youtube.com/results?search_query=FIRST+Robotics+Competition) | Game reveals and official matches | with the sound off, counting cycles |
| [FUN Robotics Network](https://www.youtube.com/results?search_query=FUN+Robotics+Network+Behind+the+Bumpers) | Teams explaining how their robots really work | looking for an idea |
| [RAMP, by Team 973](https://www.youtube.com/results?search_query=973+RAMP+Greybots) | Short lessons on motors, arms, elevators and drivetrains | you are learning to design |
| [0 to Autonomous](https://www.youtube.com/results?search_query=0+to+Autonomous+FRC) | FRC programming from the first line | you are learning to code |
| [FTC](https://www.youtube.com/results?search_query=FIRST+Tech+Challenge) and [VEX](https://www.youtube.com/results?search_query=VEX+Robotics) | The official channels | that is your program |

## How to watch a match so it helps

1. Pick one robot. Time every cycle.
2. Where does it lose time: getting, driving, lining up or scoring?
3. Pause at each pickup. How was the piece touched? How wide's the intake?
4. Write down one thing to try

Ten matches watched like this teach more than a hundred watched for fun.
=== References/Sources Behind These Notes
Here is where the notes in this world come from, so you can judge how far to trust them.

| Source | What it was used for |
|---|---|
| [NASA's Robot Design Guide](https://robotics.nasa.gov/downloads/nasarap-rdc-v101.pdf) | Much of the advice on intakes, arms, elevators and drivetrains |
| [WPILib: tuning a flywheel, arm and elevator](https://docs.wpilib.org/en/stable/docs/software/advanced-controls/introduction/index.html) | The steps for tuning PID and feedforward |

## Who wrote the rest

An AI assistant wrote these notes for the game. The sources above set the facts about mechanisms and code. The explanations, the examples and the practice problems came from the AI's own general knowledge, in its own words. None of it is copied from a textbook.

> [!key] So check it
> An AI can sound sure and still be wrong. If a note disagrees with your mentor or this year's game manual, **trust them**, and fix the note: press Edit, and the change is yours to keep.

## Using these in your own work

Cite the *original* source, not this game. Open the link, read the part you need, and name that page.
=== References/Picture Credits
The photographs in this world come from Wikimedia Commons, shared by the people below under free licenses. Thank you to all of them. The diagrams were drawn for this world.

| Picture | By | License |
|---|---|---|
| [FIRST Robotics Competition (FRC) 2024 Crescendo Playing Field](https://commons.wikimedia.org/wiki/File:FIRST_Robotics_Competition_%28FRC%29_2024_Crescendo_Playing_Field.jpg) | Dmhll | CC BY 4.0 |
| [INTO THE DEEP 25268 and 19280](https://commons.wikimedia.org/wiki/File:INTO_THE_DEEP_25268_and_19280.png) | Techdude113 | CC0 |
| [506 Pandara Drivetrain](https://commons.wikimedia.org/wiki/File:506_Pandara_Drivetrain.png) | AP303 | CC BY-SA 4.0 |
| [Change with Kd](https://commons.wikimedia.org/wiki/File:Change_with_Kd.png) | Skorkmaz | Public domain |
| [PID varyingP](https://commons.wikimedia.org/wiki/File:PID_varyingP.jpg) | TimmmyK | CC0 |
| [Cheesy Poofs' Barrage](https://commons.wikimedia.org/wiki/File:Cheesy_Poofs%27_Barrage.jpg) | Cheesy Poofs | CC BY 2.0 |

Photographs were made smaller to fit the page. If you copy one into your own work, name its author and its license the same way.
