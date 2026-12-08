# Best AI Shorts Formula — Lock Hook, Caption & Retention

A short, reusable formula for making a 30-second faceless AI Short that people
actually finish. Three parts — hook, captions, retention — plus the toolchain
and settings that make them work, and the whole formula applied to one example
Short.

The program in this repo (`main.ts`) prints the condensed version of this
formula (280 characters or less) to `/output/entry.txt`. This file is the full
version.

## 1. The hook — the first 2 seconds

The hook has three pieces, all inside the first two seconds:

- **Opening visual:** one bold, slightly wrong-looking image. Not a title card,
  not a talking head. Something the eye cannot file away in half a second —
  a balance going up on its own, a screen recording of an agent clicking
  without a human, a number that should not be there.
- **First line / first caption:** one spoken sentence, shown on screen at the
  same time, that states a surprising fact. Keep it under 10 words.
  Template: "My AI [did X] while I [was doing ordinary thing Y]."
- **The planted gap:** end the first line on something unresolved — a number
  with no explanation, a result with no cause, a claim with no proof yet.
  The viewer stays to close the gap. Never answer it in the first 3 seconds.

Hook template:

> [Bold visual] + "My AI ___ while I ___." + [one unexplained number or result]

Bad hook: "Today I want to talk about AI agents and testnets." (No visual, no
fact, no gap — the viewer has already decided this is a lecture.)
Good hook: a terminal printing trades by itself + "My AI farmed a testnet
while I slept." + "$0 overnight." (Visual, fact, gap: why zero?)

## 2. The caption system

- **Word-by-word, not line-by-line.** One or two words appear at a time, in
  sync with the voice. Line-by-line captions let the eye read ahead and the
  ear switch off; word-by-word keeps the eye locked to the voice.
- **Font and placement:** one heavy sans-serif (e.g. Anton / Montserrat Extra
  Bold), all caps, white with a black outline, lower-center, never covering
  the face or the moving element. Two lines maximum on screen at once.
- **What to highlight, and why:** highlight verbs and numbers in yellow, and
  only verbs and numbers. Verbs carry the action ("farmed", "found",
  "crashed"); numbers carry the proof ("$0", "3 a.m.", "17 trades"). Highlight
  everything and nothing stands out; highlight nouns and the sentence reads
  like a shopping list. Keep highlighted words to at most 2 per caption.
- **Pacing:** a new caption every 0.4–0.8 seconds. If a caption sits still
  for more than a second, cut to a new visual or a zoom — stillness reads as
  the video being over.

## 3. The retention structure — a beat every 3 seconds

A 30-second Short is ten 3-second beats. Every beat must do one of three
things: add a fact, raise a question, or change the picture. A beat that does
none of the three is a swipe.

| Seconds | Beat | Job |
| --- | --- | --- |
| 0–2 | Hook | Visual + line + gap |
| 3–5 | Proof | Show the thing is real (screen recording, log, balance) |
| 6–8 | Context | One sentence: what the setup was, no backstory |
| 9–11 | First twist | The first thing that went wrong or right |
| 12–14 | Stakes | What it would mean if this kept going |
| 15–17 | **Re-hook** | A second gap: a new number, a bug, a reversal |
| 18–20 | Payoff, part 1 | Answer the first gap |
| 21–23 | Payoff, part 2 | The cost or the catch |
| 24–26 | Lesson | One sentence the viewer can repeat |
| 27–30 | **Close** | Resolve the gap — or loop back to the hook |

- **Re-hook at 15 seconds:** halfway is where retention falls off a cliff.
  Drop a second surprise exactly there — a bug, a reversal, a number that
  contradicts the first one. The viewer who was about to leave now has a new
  gap to close.
- **The ending:** either resolve the opening gap cleanly ("it made $0 because
  the faucet was dry — and that was the point"), or loop back to the opening
  frame so the Short replays seamlessly and the viewer watches it twice
  before noticing. A loop beats a subscribe plea every time: never end on
  "like and subscribe" — it tells the viewer the video is over.

## 4. Toolchain and settings

- **Script:** write the script first, out loud, in one sitting. Read it back
  at speaking speed; if a sentence takes more than 4 seconds to say, cut it.
- **Voiceover:** AI text-to-speech at 1.05–1.15x speed, one consistent voice
  for the whole Short. Slightly faster than natural reads as energy, not
  rush — but never above 1.2x, where words start to blur.
- **Generation:** one visual style for the whole Short (same model, same
  prompt seed, same aspect 9:16). Mixing styles between beats reads as a
  slideshow of unrelated pictures.
- **Captions:** auto-generate, then fix by hand: split into word-by-word
  groups, check every number and name is spelled right, apply the highlight
  rule (verbs and numbers only).
- **Editing:** jump cuts between beats, no transition longer than 0.2 seconds;
  a subtle zoom (100% → 105%) on any shot that lasts more than 2 seconds;
  background music at −20 dB under the voice, ducking to −30 dB on the hook
  line so the first sentence lands clean.
- **Export:** 1080×1920, 30 fps, H.264, loudness normalized to −14 LUFS.

## 5. Applied example — "I Let My AI Farm a Testnet While I Slept" (30 s, faceless)

| Seconds | What is on screen | Voice / caption |
| --- | --- | --- |
| 0–2 | Terminal, trades printing by themselves | "My AI farmed a testnet while I slept." — hook: "$0 overnight." |
| 3–5 | Screen recording: wallet balance $0.00, transaction log | "Seventeen trades. Zero dollars." (proof) |
| 6–8 | Simple diagram: agent → faucet → testnet | "I gave it a test wallet and one rule: don't lose money." |
| 9–11 | Log scrolling, one trade flagged red | "Then it found a token nobody was watching." |
| 12–14 | Price chart spiking | "For one hour, it was the smartest trader in the room." |
| 15–17 | **Re-hook:** the same chart crashing | "Then the faucet ran dry — and everything it 'earned' vanished." |
| 18–20 | Balance back to $0.00 | "It made $0 because testnet money was never real." |
| 21–23 | The agent's log: "lesson learned: verify liquidity" | "The catch: it never checked whether anyone would buy." |
| 24–26 | One-line summary on a plain background | "Free money is only free if someone else wants it." |
| 27–30 | **Loop close:** back to the terminal printing trades | "My AI farmed a testnet while I slept." — replays into the hook. |

Why this works: the hook's gap ("why $0?") is answered at 18–20, the
re-hook at 15–17 opens a second gap ("what went wrong?") answered at 21–23,
and the ending loops to the opening frame, so a second watch starts before
the viewer decides to swipe.

## How to use the program

```sh
node main.ts                  # prints the condensed formula, writes /output/entry.txt
node main.ts --example "My AI Wrote My Resume"   # same formula, different example title
```

The condensed formula is always 1–280 characters, no trailing newline.
