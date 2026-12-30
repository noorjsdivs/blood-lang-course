# More pages, and what you know now: narration

**Part 16** · **Tag:** ch16 · **Voice:** about 5:05 (830 words) · **Follows:** Rules in the browser

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: More pages, and what you know now |
| Voice | Noor – OrbitX clear |
| Style | Warm and proud. Slower in the last three scenes |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer finishes the app, sees one last change pass through every layer, and can name what Blood taught them |
| Must mention | a new question in the service reaches every layer, the assistant does not get it, a line from data we already have, code on the page that cannot get old, all tests, a look back at Blood, what we did not use, the limits, thank you |
| Must NOT mention | part numbers, a promise that Blood is ready for production |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | An answered request that disappears | RUN |  |
| 2 | `wallet/request.blood` with the new `all`, then `blood check` | COMMAND | `layer_service_mismatch`: missing required op `all` |
| 3 | `wallet/request_sqlite.blood`, `wallet/request_tests.blood` | GROWS |  |
| 4 | `wallet/api.blood` | GROWS | `all_transfers` and `all_requests` |
| 5 | `wallet/desk.blood`, unchanged | SHOW |  |
| 6 | `web/lib/api.ts`, `web/lib/use-live.ts`, `web/lib/time.ts`, `web/components/page-state.tsx`, `web/components/page-title.tsx`, `web/components/money.tsx` | GROWS | one page each |
| 7 | `web/components/activity.tsx`, `web/components/accounts.tsx`, `web/components/new-account-form.tsx`, `web/components/assistant.tsx`, `web/app/activity/page.tsx`, `web/app/accounts/page.tsx`, `web/app/assistant/page.tsx` | SHOW | one page each |
| 8 | `web/components/site-header.tsx`, `web/app/layout.tsx`, `web/app/template.tsx`, `web/app/not-found.tsx`, `web/app/globals.css` | GROWS |  |
| 9 | `web/lib/calc.ts`, `web/components/balance-chart.tsx`, `web/lib/calc.test.ts` | GROWS | mark `balanceHistory` |
| 10 | `web/components/transfer-journey.tsx`, `web/components/code-tour.tsx`, `web/lib/snippets.ts`, `web/lib/snippets.test.ts` | SHOW |  |
| 11 | `web/app/page.tsx`, `web/components/dashboard.tsx`, `web/components/transfer-list.tsx`, `web/components/wallet-summary.tsx`, `web/components/request-list.tsx` | GROWS |  |
| 12 | The whole app: open "Ivy" with 500 taka, send, Activity, Assistant, homepage | RUN |  |
| 13 | `blood test`, `node --test tests/*.test.mjs`, `pnpm --dir web test` | RUN | 32, 12 and 17 tests. New checks in `tests/api.test.mjs` and `tests/assistant.test.mjs` |
| 14 | The words we learned, one by one, next to the code where we met them | VISUAL |  |
| 15 | Blood's guide: `blood guide`, then the list of libraries | COMMAND |  |
| 16 | What this wallet is not | VISUAL |  |
| 17 | Subscribe card, then the first line of code from the first chapter | VISUAL |  |

## Narration

```text
There's a small thing that bothers me. I approve a request from the assistant, and the card is gone. What did I approve yesterday?

What did I decline? Nobody can tell me. For something that moves money, I want to see that. [pause]

So we need one new question for our requests. Give me all of them, not only the open ones. We add one line to the service. And then I check. [pause]

It doesn't compile. The layer is missing something, it says. We've promised a new question, and nobody answers it yet. [pause]

So we answer it, once for S Q Lite, and once for the fake. And one test runs against both of them, the way we did it with our store. By now, this should feel like a habit.

Then two new addresses in the A P I. All transfers, and all requests. They only read, so there's nothing dangerous about them. [pause]

And now a quiet moment to enjoy. Did we just give the assistant a new list to read? [pause] No.

It stands at its desk, and the desk hasn't changed. We didn't have to think about it. We'd have to change this file to let it in. [pause]

The rest is React, so I'll be quick. A few small helpers first. One of them loads something, and loads it again when there's news. All of our new pages use that, so every one of them is live.

Activity shows every transfer between everybody. Accounts shows all the people, and has a form to open a new wallet. And on the Assistant page, you see what's waiting, and everything you answered before.

A menu connects them, and a new page fades in softly. If you type a wrong address, you get a friendly page instead of an ugly one. [pause]

On the homepage, there's now a line that shows your balance over time. You might want to save the balance after each transfer for that. Please don't.

Then you'd have two answers to the question, how much money was there. And one day, they'd be different.

We know today's balance, and we know the transfers. So we walk backwards, and undo them one by one. That's all we need. [pause]

Below it, the page shows how a transfer travels, in five steps. And it shows real pieces of our Blood code. A test looks for each piece in the real files.

So if the code changes, and the page doesn't, the test goes red. Your documentation can have tests too. [pause]

Then we put it all into the homepage. And that's the last file of this course. [pause]

So let's take one last walk. I open a wallet for Ivy, with five hundred taka. One click, and I'm in it.

I send some to Maya. The coins fly, the line moves. And over in Activity, there it is. [pause 1.2s]

We started with an empty folder.

Thirty two tests in Blood. Twelve over the web. Seventeen on the page. All of them green. [pause]

Now forget the website for a moment, and look at what you've learned about Blood. [pause]

You can write a type with a rule inside it. You can name your errors, and pass them on with a single question mark. You know what match does, what an option is, and why a value has just one owner.

You can read needs, and know what a function touches. You can write a service, give it layers, and hand a test a broken disk. You've let Blood play hundreds of random histories, and you've made it look at every order of a small model. [pause]

And you found a bug that sixteen green tests didn't see. I hope that's the part you remember. [pause]

There's more, and I won't pretend that we saw it all. We didn't write our own generic types or traits. We didn't start several tasks at once. We didn't draw a native window, or talk to Postgres.

For those, there's a guide built into the tool itself. Type blood, guide, and then a topic, like ownership or concurrency. You know enough now to read it. [pause]

And please remember what this wallet is not. It has no login. Its money is fake.

Our proof covers a small model, and not the whole app. And Blood is very young, so a new version may break this code. Keep the version that we used, and learn with it. [pause]

If you'd like to go on, here are three ideas. Give the form for new accounts a key, like the one for transfers. Add a search to the Activity page.

Or set a limit for each day. Do that last one in the rules package, and see how far it reaches. [pause]

And if this helped you, leave a like, and subscribe to the channel. It really does help me make more of these. Tell me in the comments what you'd build with Blood. I read them. [pause]

Thank you for building this with me. See you in the next one.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "There's a small thing that" | 1 |
| S02 · One new question | "So we need one new" | 2 |
| S03 · Two answers | "So we answer it, once" | 3 |
| S04 · Two addresses | "Then two new addresses in" | 4 |
| S05 · The assistant does not get it | "And now a quiet moment" | 5 |
| S06 · Small helpers | "The rest is React, so" | 6 |
| S07 · Three pages | "Activity shows every transfer between" | 7 |
| S08 · A menu | "A menu connects them, and" | 8 |
| S09 · A line without new data | "On the homepage, there's now" | 9 |
| S10 · The page explains itself | "Below it, the page shows" | 10 |
| S11 · Put together | "Then we put it all" | 11 |
| S12 · The finished wallet | "So let's take one last" | 12 |
| S13 · Every test | "Thirty two tests in Blood" | 13 |
| S14 · What you know now | "Now forget the website for" | 14 |
| S15 · What we did not use | "There's more, and I won't" | 15 |
| S16 · The limits | "And please remember what this" | 16 |
| S17 · Thank you | "And if this helped you" | 17 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| An answered request disappeared | "The problem" in `docs/ch16.md` |
| Without `all` in both layers it does not compile | `layer_service_mismatch`, "Compared with TypeScript" in `docs/ch16.md` |
| The same checks for the fake and SQLite | `wallet/request_tests.blood` at ch16 |
| Two addresses that only read | `all_transfers` and `all_requests` in `wallet/api.blood` |
| The assistant did not get the new list | `wallet/desk.blood` is the same at ch15 and ch16 |
| All pages use the live updates | "The pages" in `docs/ch16.md`, `web/lib/use-live.ts` |
| The line walks back through the transfers | `balanceHistory` in `web/lib/calc.ts`. At most the last 30 |
| The code on the page is checked | `web/lib/snippets.test.ts` |
| 32, 12 and 17 tests | The output in `docs/ch16.md` |
| What we did not use | `blood guide concurrency`, "Batteries included" in the Blood README |
| No login, fake money, a proof for the model only | `docs/ch14.md`, `docs/ch08.md` |
| Three ideas | "What comes next" in `docs/ch16.md` |
