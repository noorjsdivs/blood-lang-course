# The fix: narration

**Part 08** · **Tag:** ch08 · **Voice:** about 5:27 (900 words) · **Follows:** The double spend · **Leads into:** The API

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: The fix |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can close the gap between reading and saving, and can say what is proved and what is not |
| Must mention | read inside the transaction, one function instead of two, the lock comes before the read, keep the test for the old version, 36 of 40 and 0 of 40, the limit of the proof |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The gap between read and save, closing | VISUAL |  |
| 2 | `wallet/store.blood` | GROWS | `save_transfer` goes, `move_money` comes |
| 3 | `wallet/transfer.blood`, `send` | GROWS | one call |
| 4 | `wallet/transfer.blood`, `settle` | GROWS |  |
| 5 | `wallet/store_sqlite.blood`, `move_money` | GROWS | mark `sql.tx_write`, then the two reads inside it |
| 6 | Two transfers in a queue at a locked door | VISUAL |  |
| 7 | `wallet/store_fake_tests.blood` | GROWS | the lock is held from read to save |
| 8 | `wallet/store_tests.blood` | GROWS |  |
| 9 | `wallet/double_spend_tests.blood` | GROWS | mark `one_step` |
| 10 | `wallet/double_spend_tests.blood`, the last test | GROWS | mark `assert_violated` |
| 11 | `blood test` | RUN | 18 tests, all green |
| 12 | Build again, seed, the same race, `accounts` | RUN | one `sent`, one `refused` |
| 13 | 36 of 40, then 0 of 40 | VISUAL |  |
| 14 | What is proved, and what is not | VISUAL |  |
| 15 | A Prisma transaction from `docs/ch08.md` | VISUAL | mark the question about the lock |

## Narration

```text
So we know where the hole is. We read the balance, there's a small gap, and then we save. To fix it, we have to close that gap. Reading and saving must become one single step. [pause]

We could just move a few lines. But let's look at our store service first. It has find account, and it has save transfer.

Two functions, and between them is the gap. As long as they exist, somebody will call one after the other, and make the same mistake again. Probably us, in half a year.

So save transfer goes away. In its place comes move money. It gets two account numbers, an amount and a time, and it does everything. Read, check and save. [pause]

That's a nice lesson, even without Blood. If something is easy to use in the wrong way, don't write a warning. Change it, so that the wrong way is gone.

Send is very short now. It checks that you're not paying yourself. And then it's one call to move money. There's no before and after any more.

But where did the rules go? Both accounts must exist, and there must be enough. They have their own function now, called settle.

It gets what the store found, and gives back two accounts with their new balances. Or it fails. [pause]

It has no needs. It doesn't touch anything, it only does the math. So the real store can use it, and the fake one can too, and the rules exist only once.

And what comes back are two values, in round brackets. That's a tuple. It's handy when you want to return two things, and don't want to invent a name for them. [pause]

Now the real store, and here's the actual fix. The transaction starts first. And only then do we read the two accounts, inside it. We settle, we write three times, and we're out. [pause]

If settle refuses, we hand that out as a value. Not enough money isn't a problem of the database, so it shouldn't look like one.

And one detail makes this work. This kind of transaction locks the database for writing before the first read. So when a second transfer comes, it waits at the door.

When it's let in, it reads the balance, and that's the new one. Zero. So it's refused, as it should be. [pause]

The fake store has to do the same. It takes its lock, reads, settles, saves, and only then lets go. And our shared check runs against both of them, so we'd notice if one of them did it differently.

The store's own tests change with it. They now call move money, and check the balances afterwards. [pause]

Then our model. We don't throw the old one away. We give it a switch, one step, yes or no.

Yes is the wallet from today, where reading and saving can't be pulled apart. No is the wallet from before.

And now there are two tests. The first says, with one step, the rule always holds. The second one says, in the old version, the checker must still find the bug. [pause]

That looks odd, doesn't it? A test that wants to see a mistake. But think about it.

If somebody breaks our model by accident, the first test might stay green forever. The second one would tell us. It's the smoke detector's test button. [pause]

Let's run it. Eighteen tests, and every one of them is green. The red one is gone. [pause]

But you know by now that I don't trust a model alone. So, the real program once more. Build it again first.

That's easy to forget, and then you're testing the old one. Fresh users, and the same two transfers at the same moment. [pause]

One says sent. The other says refused, it needs a thousand taka, but the balance is zero. [pause] That's the sentence I wanted to see.

And I did this forty times as well. With the old version, thirty six times both went through. With the new one, not a single time. [pause 1.2s]

So what do we know now? In our model, with one step, no order of two transfers spends the money twice. That's proved.

What's not proved is that S Q Lite really makes it one step. Or that our code does exactly what our model does. The race is good evidence for that, but it isn't a proof.

And the model has only two transfers and three people. [pause] Please say it like that too, when you tell somebody about it.

And in Type Script? You'd put the read inside the transaction too. But that isn't always enough. In Postgres, with the normal settings, two transactions can still read the same balance.

There you also have to say, select for update. That's the lock. S Q Lite makes it easier for us, because only one may write at a time. [pause]

One last mistake to watch out for. You fix the model, the test turns green, and you forget the code. Then you have a beautiful proof, and a wallet that still loses money. Always change both. [pause]

If you've made it this far, you've done the hardest part. So if it's helping you, leave a like and subscribe. And now, on we go. [pause]

So our wallet is safe. But it lives in a terminal, and only we can use it there. It's time to open a door for the browser.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "So we know where the" | 1 |
| S02 · A better service | "We could just move a" | 2 |
| S03 · Send gets short | "Send is very short now" | 3 |
| S04 · The rules, on their own | "But where did the rules" | 4 |
| S05 · Inside the transaction | "Now the real store, and" | 5 |
| S06 · The locked door | "And one detail makes this" | 6 |
| S07 · The fake follows | "The fake store has to" | 7 |
| S08 · Its tests | "The store's own tests change" | 8 |
| S09 · The model, twice | "Then our model. We don't" | 9 |
| S10 · A test for the test | "And now there are two" | 10 |
| S11 · Run it | "Let's run it. Eighteen tests" | 11 |
| S12 · The race again | "But you know by now" | 12 |
| S13 · Forty times | "And I did this forty" | 13 |
| S14 · What is proved | "So what do we know" | 14 |
| S15 · Next to TypeScript | "And in Type Script? You'd" | 15 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| `save_transfer` is gone, `move_money` does it all | `wallet/store.blood` at ch08 |
| `settle` has no `needs` and is used by both stores | `wallet/transfer.blood`, `wallet/store_sqlite.blood`, `wallet/store_fake_tests.blood` |
| The lock comes before the first read | The comment in `move_money`, `wallet/store_sqlite.blood` |
| The model has both versions | `one_step` in `wallet/double_spend_tests.blood` |
| A test that needs the old bug to be found | "the checker still finds the double-spend in the old version" |
| Eighteen tests | The output in `docs/ch08.md` |
| One sent, one refused with a balance of 0.00 | "Race the real program again" in `docs/ch08.md` |
| 36 of 40 and 0 of 40 | The table in `docs/ch08.md` |
| Proved for the model only | "What is proved, and what is not" in `docs/ch08.md` |
| PostgreSQL needs a lock or a stricter mode | "Compared with TypeScript" in `docs/ch08.md` |
