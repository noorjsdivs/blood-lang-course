# Coins and themes: narration

**Part 11** · **Tag:** ch11 · **Voice:** about 3:45 (632 words) · **Follows:** The dashboard · **Leads into:** Safe retries

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Coins and themes |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 4 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer understands how the coins move, and why the sums on the page stay in whole paisa and are tested like in Blood |
| Must mention | every movement means something, sums in one tested file, the difference between this random test and Blood's, moving objects without React state, less motion for people who want it |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The plain page, then the finished one | RUN |  |
| 2 | `web/package.json` | GROWS | `three`, `@react-three/fiber` |
| 3 | `web/lib/calc.ts`, `web/lib/calc.test.ts` | TYPE | mark opening + received - sent |
| 4 | Blood's failure from the random histories next to this test's failure | VISUAL | the table from `docs/ch11.md` |
| 5 | `web/components/coins/coin-texture.ts` | SHOW | 3 pages |
| 6 | `web/components/coins/coin.tsx` | SHOW | mark `useFrame` |
| 7 | `setAngle(angle + 0.01)` next to `coin.current.rotation.y += 0.01` | VISUAL |  |
| 8 | `web/components/coins/scene.tsx`, `web/components/coins/flying-coins.tsx` | SHOW | mark the camera, then the flight |
| 9 | `web/components/coins/coin-stage.tsx` | TYPE |  |
| 10 | `web/app/globals.css`, `web/components/theme-toggle.tsx`, `web/app/layout.tsx` | GROWS | mark the variables |
| 11 | `web/lib/motion.ts` | TYPE | mark "reduce" |
| 12 | `web/components/wallet-summary.tsx`, `web/components/send-form.tsx`, `web/lib/money.ts`, `web/components/dashboard.tsx`, `web/components/account-select.tsx`, `web/components/transfer-list.tsx`, `web/app/page.tsx` | GROWS | Delete `web/components/balance-note.tsx` and `web/components/rosette.tsx` |
| 13 | Click a coin, send money, switch the theme, turn on "Reduce motion" | RUN |  |
| 14 | `pnpm --dir web test` | RUN | 8 tests |

## Narration

```text
Now, this is a short one, and it's all about the page. Our Blood code stays as it is. We turn each account into a coin. The one that glows is the wallet that's open, and when you send money, small coins fly across. [pause]

And I have one rule for it. Every movement has to mean something. If it's only there to look nice, it goes.

We need two packages. Three J S draws in three D. And a second one lets us write that scene as React components.

But first, the sums. How much did I send in total, how much did I receive, and what's left after this transfer. They all live in one small file, in whole paisa, without any React.

And that makes them easy to test. Do you remember our random histories in Blood? We do the same here.

A thousand random transfers, and then one rule. What you started with, plus what came in, minus what went out, is your balance. [pause]

And here you notice what you've got used to. When this test fails, it only tells you that it failed. The numbers were random, so next time they're different ones.

In Blood, we got the smallest example, and a token to play it again. You can have that in Type Script too, with a library. But there, somebody has to think of it. [pause]

Now the coins. There isn't a single image file in here. This code draws the metal, the ring, the name, and the taka sign on a canvas, and we put that on the coin.

Then one coin. A flat cylinder with a soft edge, a bit of glow, and a movement. It's in a function that runs for every picture on the screen, about sixty times in a second. [pause]

And that's where most people go wrong. They keep the angle in React state. Then React builds the whole scene again, sixty times a second.

So we don't ask React. We turn the object itself. The rule is simple.

State is for things that change because a person did something. Everything else, you just move. [pause]

The scene puts it all together. A camera, some lights, and a place for each coin. When a transfer goes through, a few small ones fly from the sender to the receiver. So you see where your money goes.

And this file is there to be polite. The three D part is big, so it loads after the page, and you can use the wallet before it's there. If a browser can't do three D, you simply don't get coins. The dropdown still does everything. [pause]

Then dark and light. All colors are variables, and the light theme only gives them other values. No component has to know which one is on. The first time, it follows your computer, and after that it remembers what you picked.

Some people feel sick when things move around. Their computer can tell us that, and we listen. The coins stand still, the numbers change at once, and nothing flies. It's a few lines, so there's no excuse to leave it out. [pause]

And then we fit it into the page. The summary shows the balance, and what you sent and received. The form gets quick amounts, and it tells you what's left after this.

That's only a hint. The answer that counts still comes from Blood. [pause]

Let's look. I click on a coin, and I'm in that wallet. I send something, and there they go. Light, dark, and with less motion, everything's calm. [pause]

And with eight tests, all green, we can trust the numbers on the page as well.

Now it looks good. So it's time to be mean to it again. What happens when your internet drops, just as you press Send?
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Now, this is a short" | 1 |
| S02 · Two packages | "We need two packages. Three" | 2 |
| S03 · Sums in one place | "But first, the sums. How" | 3 |
| S04 · What Blood did for us | "And here you notice what" | 4 |
| S05 · Drawing a coin | "Now the coins. There isn't" | 5 |
| S06 · One coin | "Then one coin. A flat" | 6 |
| S07 · The mistake | "And that's where most people" | 7 |
| S08 · The scene | "The scene puts it all" | 8 |
| S09 · Load it later | "And this file is there" | 9 |
| S10 · Two themes | "Then dark and light. All" | 10 |
| S11 · For people who want it calm | "Some people feel sick when" | 11 |
| S12 · The new summary | "And then we fit it" | 12 |
| S13 · Look at it | "Let's look. I click on" | 13 |
| S14 · Tests | "And with eight tests, all" | 14 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| The Blood code did not change | `docs/ch11.md` |
| Three.js and React components for it | `web/package.json` at ch11 |
| Sums in whole paisa, without React | `web/lib/calc.ts` |
| 1000 random transfers, one rule | `web/lib/calc.test.ts` |
| No smallest example and no token here | "Compared with TypeScript" in `docs/ch11.md` |
| No image files, drawn by code | `web/components/coins/coin-texture.ts` |
| Moving with state is slow | "A mistake beginners make" in `docs/ch11.md` |
| Loaded later, hidden without 3D | `web/components/coins/coin-stage.tsx` |
| Colors are variables, and the choice is remembered | "Themes" in `docs/ch11.md` |
| "Reduce motion" stops everything | "Movement is not for everyone" in `docs/ch11.md` |
| Eight tests | The output in `docs/ch11.md` |
