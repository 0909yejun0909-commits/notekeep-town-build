=== Unit 1 The Season/How a Season Really Goes
Every program (FRC, FTC, VEX) has a different calendar, but every good season has the same shape: **understand, prototype, build simple, then practice more than feels reasonable.**

![[robot-254.jpg|Barrage, Team 254's 2014 robot, which won the FRC world championship]]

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

## A weekly rhythm

- **Start of the week, 15 minutes:** each group says what it finished, what's next and what it's waiting for. Write the blockers where everyone can see them.
- **Midweek:** design review. Someone who didn't design it asks: How does it break? How do we take it off? How long to replace it?
- **End of the week:** put it all together and *run it*, even if it's ugly. Problems between parts only show up when they're together.

> **Tip:** keep a "week 1 of next year" list all season. By April nobody remembers what hurt in January.
=== Unit 1 The Season/Who Does What
A team fails more often from unclear jobs than from bad engineering. Give every part of the robot **one name**, not a group.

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
=== Unit 2 Strategy/Reading the Game
Before anyone draws a robot, everyone reads the **whole** rulebook. Then take the rulebook quiz: write ten questions, trade, and answer from memory. Penalties lose more matches than slow robots do.

## Step 1: list every way to score

For each one, estimate a full **cycle**: get a game piece, cross the field, line up, score, return.

![[points-per-second.svg|Points per second for made-up tasks. The climb is worth the most for its time, but you can only do it once.]]

**Points per second = points ÷ seconds for the whole cycle.** Time real people walking it on a taped-out floor. Then add 30%, because defense and mistakes happen.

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

## So which one?

- **First or second year, any program:** tank. Spend the time you save on driving.
- **FTC with space to line up and little defense:** mecanum is popular for good reason
- **FRC with money, machined modules and a strong programmer:** swerve. Buy the modules and build a practice base in the *off-season*, never in week 1.

## Hints from robots that last

- **Wide turns better than long.** The further apart left and right wheels are, compared to front and back, the less the wheels scrub.
- Put the battery and other heavy things **low and in the middle**. High weight tips, and off-center weight pulls to one side.
- You should be able to change a wheel in **five minutes** with the robot on a cart. Try it before the event.
- Protect chains and wires from the floor side as well. Bolts, zip ties and other robots' parts end up under you.
=== Unit 3 Drivetrains/Speed and Gearing Math
You choose a gear ratio to get a speed. Too fast and you can't push, accelerate or control it. Too slow and everyone passes you.

![[gear-ratio.svg|Small gear driving a big gear: more torque, less speed]]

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
=== Unit 4 Mechanisms/Intakes
A great intake is the biggest single upgrade most robots can make. The standard is **"touch it, own it"**: the moment the piece touches you, it's yours.

![[intake.svg|The roller's surface has to move faster than the robot does]]

## The speed rule

If the roller's surface moves slower than the robot drives, you'll just **push** the piece along the field. Make it faster than your drive speed. Many top teams aim for about **twice**.

**Surface speed (ft/s) = roller rpm × diameter (in) × π ÷ 720**

*Example:* you drive at 10 ft/s and want 20. With a 2-inch roller: 20 × 720 ÷ (2 × 3.14) = **2,290 rpm**.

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

## Money

Give sponsors a clear menu (logo on the robot, a demo at their office), invite them to an event, and send a photo and thank-you within a week. Keeping a sponsor is far easier than finding one.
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

## If you won't be a captain

Make it easy to choose you. Visit likely captains before Saturday with **one page**: photo, what you do, your real numbers, and the job you want on their alliance. Then go and do exactly that in your last matches while they watch.

![[ftc-robot.jpg|FTC robots from the 2024-25 season. Robots that fit together make a better alliance than two that do the same thing.]]
=== Unit 8 Competition/What to Watch and Read
## YouTube

- [FIRST Robotics Competition](https://www.youtube.com/results?search_query=FIRST+Robotics+Competition): the game reveal and official matches. Watch old finals with the sound off and count cycles.
- [FUN Robotics Network](https://www.youtube.com/results?search_query=FUN+Robotics+Network+Behind+the+Bumpers): "Behind the Bumpers" interviews, where teams explain how their robots really work. The fastest way to steal a good idea.
- [RAMP by the Greybots (Team 973)](https://www.youtube.com/results?search_query=973+RAMP+Greybots): short lessons on motors, arms, elevators and drivetrains
- [0 to Autonomous](https://www.youtube.com/results?search_query=0+to+Autonomous+FRC): FRC programming from the first line
- [FTC](https://www.youtube.com/results?search_query=FIRST+Tech+Challenge) and [VEX Robotics](https://www.youtube.com/results?search_query=VEX+Robotics) official channels

## Free things to read

- [NASA's Robot Design Guide](https://robotics.nasa.gov/downloads/nasarap-rdc-v101.pdf): 300 pages from Team 118. Much of this world's mechanism advice comes from it. Start with intakes and arms.
- [WPILib documentation](https://docs.wpilib.org/): wiring, tuning and code. The tuning pages have simulators you can play with.
- [Game Manual 0](https://gm0.org/): the best FTC guide there is
- Teams' **technical binders**. Search "FRC technical binder" and a top team's number.

## How to watch a match so it helps

1. Pick one robot. Time every cycle.
2. Where does it lose time: getting, driving, lining up or scoring?
3. Pause at each pickup. How was the piece touched? How wide's the intake?
4. Write down one thing to try

Ten matches watched like this teach more than a hundred watched for fun.
=== Unit 8 Competition/Picture Credits
The photographs in this world come from Wikimedia Commons, shared by the people below under free licences. Thank you to all of them. The diagrams were drawn for this world.

| Picture | By | License |
|---|---|---|
| [FIRST Robotics Competition (FRC) 2024 Crescendo Playing Field](https://commons.wikimedia.org/wiki/File:FIRST_Robotics_Competition_%28FRC%29_2024_Crescendo_Playing_Field.jpg) | Dmhll | CC BY 4.0 |
| [INTO THE DEEP 25268 and 19280](https://commons.wikimedia.org/wiki/File:INTO_THE_DEEP_25268_and_19280.png) | Techdude113 | CC0 |
| [506 Pandara Drivetrain](https://commons.wikimedia.org/wiki/File:506_Pandara_Drivetrain.png) | AP303 | CC BY-SA 4.0 |
| [Change with Kd](https://commons.wikimedia.org/wiki/File:Change_with_Kd.png) | Skorkmaz | Public domain |
| [PID varyingP](https://commons.wikimedia.org/wiki/File:PID_varyingP.jpg) | TimmmyK | CC0 |
| [Cheesy Poofs' Barrage](https://commons.wikimedia.org/wiki/File:Cheesy_Poofs%27_Barrage.jpg) | Cheesy Poofs | CC BY 2.0 |

Photographs were made smaller to fit the page. If you copy one into your own work, name its author and its license the same way.
