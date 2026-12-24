// The notes of the Robotics world (lib/presets/worlds.ts). "=== Unit/Note" starts each one.
export default String.raw`
=== Unit 1 The Season/Season Timeline
Dates depend on your program (FTC, FRC, VEX), but the shape is the same.

1. **Kickoff:** the game is revealed. Read the whole manual before designing.
2. **Week 1:** score the game on paper. What earns the most points per second?
3. **Weeks 1 to 2:** prototype with cardboard and scrap
4. **Weeks 2 to 4:** CAD, then build the drivetrain first
5. **Weeks 4 to 6:** mechanisms, wiring, code
6. **Always:** driver practice

A simple robot that works every match beats a clever one that works twice. Try to have it moving in half the time you think you have.
=== Unit 1 The Season/Jobs on the Team
- **Build:** cutting, drilling, assembly
- **CAD:** designing parts before anyone cuts metal
- **Programming:** driver controls and the autonomous period
- **Electrical:** wiring that survives being hit
- **Strategy and scouting:** watching other teams, picking partners
- **Business and outreach:** sponsors, budget, awards, community events
- **Drive team:** driver, operator, coach

A surprise to most new members: teams win awards for outreach and documentation, not only for the robot. If you write well, you're as useful as the person with the drill.
=== Unit 2 Strategy/Reading the Game
Before anyone draws a robot, **everyone** reads the whole manual.

1. List every way to score, with its points
2. Guess the seconds each takes, then work out points per second
3. Find the limits: size, weight, how many pieces you can hold
4. List every penalty

| Task | Points | Seconds | Per second |
|---|---|---|---|
| Low goal | 2 | 4 | 0.5 |
| High goal | 5 | 8 | 0.63 |
| Endgame climb | 15 | 20 | 0.75 |

Act out a match on the floor with people as robots. You'll learn more in ten minutes than in an hour of talking.
=== Unit 2 Strategy/Choosing a Design
Make three lists: **must do, should do, would be nice**. Build only the first until it works.

## Decision matrix
Score each idea 1 to 5, then multiply by how much it matters.

| Idea | Speed ×3 | Reliable ×5 | Easy ×2 | Total |
|---|---|---|---|---|
| Claw | 2 | 4 | 5 | 36 |
| Roller intake | 5 | 4 | 3 | 41 |

It settles arguments without anybody having to win.

Prototype the top two in cardboard, wood or whatever's lying around, and test each 20 times.
=== Unit 3 Building/Drivetrains
| Type | Good | Bad |
|---|---|---|
| Tank (6 wheels) | Strong, simple | Can't go sideways |
| Mecanum | Moves any direction | Easily pushed, uneven floors |
| Swerve | Fast in any direction | Expensive, hard to program |

**New team? Tank.** Drivers beat drivetrains.

- Drop the center wheel slightly so it turns easily
- Keep the heavy parts (battery) low and central
- Protect every wire and chain
- Leave room to reach the bolts

Get it driving by week three so your drivers can practice while you build the rest.
=== Unit 3 Building/Gears and Torque
**Gear ratio = driven teeth ÷ driving teeth**

A 12-tooth gear turning a 60-tooth gear is 5 to 1: **5 times the torque, one fifth the speed**.

- Lifting something heavy? Gear down.
- Spinning a shooter? Gear up, or go direct.
- An idler gear in the middle changes direction, not ratio.

**Torque** = force × distance from the pivot, so a long arm needs far more than a short one. Add a spring or counterweight before adding a second motor.

If a motor is hot after two minutes, the ratio's wrong.
=== Unit 4 Programming/Autonomous
The robot drives itself for the first part of the match, so points here are the most reliable you'll get.

1. **Version 1:** drive over the line. That's it. Test 20 times.
2. **Version 2:** score one piece you're already holding
3. **Version 3:** pick up another

- Use **sensors** (encoders, gyro), not timers. Batteries drain, and timing drifts.
- Write one for each starting position
- Have a "do nothing" option, for when your partner needs the space
- Put a big label on the driver station so you never run the wrong one
=== Unit 4 Programming/PID in Plain Words
PID makes something move to a target and stay there.

- **P (proportional):** push harder the further away you are
- **I (integral):** push more if you've been stuck a little off for a while
- **D (derivative):** ease off as you arrive, so you don't overshoot

## Tuning
1. Set I and D to 0. Raise P until it wobbles, then halve it.
2. Add D until the wobble stops
3. Add a tiny I only if it stops short

Lifting an arm? Add a constant to hold it against gravity first (feedforward). It makes everything else easier.
=== Unit 5 Documentation/Engineering Notebook
Judges want to see **how you think**, including what failed.

## Every entry
- Date and who was there
- Goal for the day
- What you tried, with a sketch or photo
- What happened, with numbers
- What you'll do next, and why

> Good: "Intake v2 picked up 7 of 10. Rollers slip on wet pieces. Next: softer wheels, same spacing."
>
> Weak: "Worked on intake."

Write it the same day. A notebook filled in the night before judging always looks like one.
=== Unit 5 Documentation/Outreach and Awards
Many awards that send teams on to the next level aren't about the robot.

- **Outreach:** teach workshops, mentor a younger team, show the robot at a library
- **Sponsors:** ask local businesses for money, parts or time. Send them photos after.
- **Sustainability:** how will the team exist in three years?

Keep numbers: people reached, hours, dollars, teams helped.

> "We ran six workshops for 140 students, and 22 of them joined a team."

One good story plus one number beats a page of adjectives. Take photos at everything.
=== Unit 6 Competition/Pit Checklist
## Before every match
- [ ] Fresh battery, strapped down
- [ ] Every connector tugged
- [ ] Wheels and chains turn freely
- [ ] Bolts tight on anything that moves
- [ ] Right autonomous mode picked
- [ ] Bumpers or team numbers on

## In the toolbox
Zip ties, hex keys, spare fuses, electrical tape, a multimeter, safety glasses for guests, and snacks.

## Meeting judges
Two people talk, everyone else keeps working. Start with what makes your robot different, then show it.
=== Unit 6 Competition/Scouting and Alliances
Watch every match, not only yours.

| Team | Auto | Teleop | Endgame | Broke down? |
|---|---|---|---|---|
| 1234 | 2 pieces | 6 | Climbs | No |

- Six people, one robot each, swapping often
- Count what they **did**, not what they say they can do
- Note who's reliable. A steady 20 points beats a sometimes-40.

## Picking partners
Choose teams who do what you can't. If you're not a captain, visit the pits of the teams who are, and hand them one page about your robot.
`;
