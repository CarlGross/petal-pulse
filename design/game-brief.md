# Game Brief: Petal Pulse

## In your words
"simple rhythm game that is just clicking one button when a loop overlaps a circle"
1. Loop: shrinking ring
2. Failing: can fail and grade at the end for now
3. Song: for now just one song that the game makes from its own sounds
4. Feel: sharp windows
5. Look: softer look
6. Challenge: gets harder at around 15 seconds
7. Scope: start to finish

**Pitch:** A ring shrinks onto a circle in time with the music; click the moment they meet. Each hit is graded, and every miss costs you.

**Genre:** rhythm (one button)

**Controls:** left click or space, both doing the same thing. *(inferred (strong))*

**Question:** Is one well-timed click on a shrinking ring satisfying for a whole song?

**Hooks:** One input only; the ring closing onto the circle is the whole language of the game.

**Intent:**

## Look and references
- Look: soft pastel papercraft. A warm cream-to-peach paper background with a faint fibre texture. The target is a cut-paper flower disc with layered petals; the ring is a soft, thick paper band with a drop shadow. Palette roles: blush pink for the target, sage for Perfect, butter yellow for Good, dusty lavender for Miss, deep plum for text. Signature detail: a good hit makes the petals bloom outward and drift away. Every figure drawn, no emoji, no plain circles. *(provisional)*
- References: none given.
- View: 2D · Camera: static, target in the centre of the screen.

## First minute
A tap-to-calibrate screen first: tap along to 8 soft clicks, which sets this device's delay. Then the song starts: a gentle kick, and one ring closing on each strong beat, slow and spaced, so the first clicks teach the timing. By 10 seconds a hi-hat joins as the combo grows. At 15 seconds off-beat rings and quick doubles arrive, the bass comes in, and the flower blooms on each Perfect. *(guessed)*

## Challenge
The first real trouble at about 15 seconds *(you said)*: off-beats and doubles. Tight windows: Perfect ±45 ms, Good ±90 ms *(provisional)*. A miss resets the combo and drains health; at zero the song ends early and goes to results. The last 20 seconds are a dense burst. A loss means playing the song again from the start.

## Core loop
- A ring shrinks toward the circle on the song's clock.
- You click: Perfect, Good or Miss flashes at the circle; score and combo change.
- A streak adds layers to the music; a miss drops a layer and drains health.
- The song ends (or health runs out), results show, one key plays again.

## Goal & fail state
- Goal: finish the song with the best grade you can (S/A/B/C/D from accuracy).
- Fail: the health bar empties and the song ends early, still graded. *(you said)*

## Features
- [x] Shrinking ring onto a circle, judged by the audio clock at the moment of the click
- [x] Perfect / Good / Miss grades flashed at the circle
- [x] Tap-to-calibrate before the song, shifting the judging as well as the sound
- [ ] One ~75-second song the game makes from its own synth sounds, charted to teach then ramp from 15 s
- [x] Combo counter and score; a miss resets the combo
- [x] Health bar drained by misses; at zero the song ends early
- [ ] Music layers that swell with the streak (drums → bass → melody) and drop on a miss
- [x] Results screen with grade, accuracy and best combo; one key to replay

## Keep
-

## Avoid
- A cluttered or harsh look (you asked for softer)
- Any input other than the one button

## Out of scope
- Licensed songs and a song list: grow it
- Modifiers: faster or hidden rings: change it after play
- Two players on one keyboard: change it after play
- Leaderboards per song: needs a server: not built yet

## Build order
1. The slice: calibration → one song with ramping rings, judging, combo, health, swelling layers → results with a grade, and replay. Lose by draining health.

---
**Kill condition:** if the click still feels off-time after calibration and one round of tuning the windows. *(guessed)*

**Who it's for / what they feel:** anyone who wants a two-minute hit of calm look, sharp satisfying timing. *(guessed)*

**Games you love / don't:** none given.
