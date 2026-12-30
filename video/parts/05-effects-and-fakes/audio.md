# Effects and fakes: narration

**Part 05** · **Tag:** ch05 · **Voice:** about 5:27 (909 words) · **Follows:** A real database · **Leads into:** Random histories

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Effects and fakes |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can describe a service, write two layers for it, and test with fakes |
| Must mention | effect, `service`, `layer`, `provide`, the test clock, the full disk, the same check on the fake and on SQLite, ownership and `clone` |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | `send` with arrows to a database and a clock | VISUAL |  |
| 2 | Three words: service, layer, provide | VISUAL | one at a time |
| 3 | `wallet/store.blood` | GROWS | mark `pub service Store` |
| 4 | `wallet/store_sqlite.blood` | TYPE | mark `catch { e => fail store_error(e) }` |
| 5 | `wallet/transfer.blood` | GROWS | mark `needs { Store, std.sys.Clock }` |
| 6 | `wallet/database.blood` | GROWS | the default time is gone |
| 7 | `wallet/main.blood`, `wallet/seed.blood` | GROWS | `Store.Sqlite` in `provide` |
| 8 | `wallet/store_fake_tests.blood`, `Store.Fake` | SHOW | mark the two lists and `with_mutex` |
| 9 | `wallet/store_fake_tests.blood`, `Store.DiskFull` | SHOW | mark `..` |
| 10 | `wallet/transfer_tests.blood` | GROWS | mark `Clock.Test.advance` and the disk test |
| 11 | `wallet/store_tests.blood` | SHOW | mark `check_store` and the two tests that call it |
| 12 | Use `karima` after giving it away, `blood check` | COMMAND | `use_after_move`. Undo it |
| 13 | A React context provider next to `provide` | VISUAL |  |
| 14 | `blood test`, then `send` and `history` | RUN | 14 tests |

## Narration

```text
So how do you test a full disk? Or a transfer at midnight? Our send function talks to a real database, and the database asks a real clock. We can't control either of them. [pause]

Everything a function touches outside itself is called an effect. A database, a clock, the network, the terminal. Effects are what makes testing hard. So let's look at what Blood does with them.

There are three words to learn. A service says what we need. A layer is one way to do it. And provide picks the layer.

Think of a power socket. The service is the shape of the socket. What's behind it can be a power station or a battery. Your lamp doesn't care. [pause]

Our service is called store. It has five functions. Create an account, list them all, find one, list the transfers, and save a transfer.

There's no S Q L here. It says what a store can do, and nothing about how.

There's also a new error, store error, with a reason in it. That's for when the storage itself has a problem. The rest of the wallet shouldn't have to know what an S Q L error looks like. [pause]

Then the real layer, for S Q Lite. All our queries move in here, just as they were. The only new thing is at the end of each one. If the database fails, we catch that, and we fail with our own store error.

And the layer itself needs a database. So a layer can stand on another layer. [pause]

Now look at send. Needs store, and needs the clock. That's the whole list. S Q L is gone from this file.

And that's worth a moment. You haven't read a single line of its code, and you already know what it can touch. If somebody adds a call to the network in here, they have to write it in this first line, or it doesn't compile. In a code review, you'd see it at once. [pause]

The time changes too. Before, the database filled it in. Now send asks the clock, and turns the answer into text. It's a small change, but it means that we decide what time it is.

In main, we add one thing to provide, the S Q Lite store. This is still the only place that knows about the real clock, the real file, and the real store. [pause]

Now the fun part. A fake store. It's just two lists in memory, one for accounts and one for transfers.

Create puts an account in the list. Find looks for it. Save changes two balances and adds a transfer.

You see a mutex around the lists. That's a lock. Only one at a time may touch them, because in Blood several things can really run at the same moment.

You don't have to understand every detail here. It's lists, with a lock around them. [pause]

And here's how you test a full disk. A layer that wraps another store, and breaks exactly one thing. Saving fails, with the reason, disk full.

The two dots at the end mean, everything else stays as it was. Six lines, and we have a broken disk whenever we want one. [pause]

So in the tests, we make a set called fakes. A test clock, and our fake store. No file, no real time.

This clock stands still until we move it. It starts in nineteen seventy. We push it forward by ninety seconds, we send, and the transfer says one minute and thirty seconds past midnight. It says that today, and in ten years. [pause]

Then the full disk. We provide the broken store inside the other one, only for these lines. Sending fails with disk full. And outside, the balances haven't moved. [pause]

But wait. If our fake behaves differently from the real store, then all these tests tell us nothing. [pause]

So we write down what every store has to do, in one function, check store. And we run it twice. Once with the fake, and once with real S Q Lite, in memory.

If they ever drift apart, one of the two fails. Do this whenever you write a fake. It's the part that most people skip. [pause]

While you write that, you may meet a message that's new if you come from Java Script. Use of moved value. [pause]

In Java Script, two names can point to the same object. In Blood, a value has one owner. If you put it into something else, you've given it away, and the old name is empty.

That's how Blood manages without a garbage collector. It always knows who has to clean up.

So if you still need it, you give away a copy. You write clone. The message even says so. [pause]

And if provide feels familiar, you're right. It's a bit like a context provider in React. The components inside just use the store, and in a test, you put a different provider around them. The difference is that here, the compiler checks that somebody really provided it. [pause]

Fourteen tests, and all of them are green. From the outside, the wallet does exactly what it did before. Send some money, look at the history, all the same. That's what you want when you tidy up. [pause]

Now our tests are quick, and they run without a file. So we can afford a lot more of them. But who's going to think up two hundred test cases? Not us.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "So how do you test" | 1 |
| S02 · Three words | "There are three words to" | 2 |
| S03 · The service | "Our service is called store" | 3 |
| S04 · The real one | "Then the real layer, for" | 4 |
| S05 · Send, without a database | "Now look at send. Needs" | 5 |
| S06 · Our own time | "The time changes too. Before" | 6 |
| S07 · Main picks the real ones | "In main, we add one" | 7 |
| S08 · The fake | "Now the fun part. A" | 8 |
| S09 · The broken one | "And here's how you test" | 9 |
| S10 · Testing with fakes | "So in the tests, we" | 10 |
| S11 · Does the fake lie | "But wait. If our fake" | 11 |
| S12 · The mistake | "While you write that, you" | 12 |
| S13 · Next to React | "And if provide feels familiar" | 13 |
| S14 · Run it | "Fourteen tests, and all of" | 14 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| Service, layer, provide | "Three words to know" in `docs/ch05.md` |
| Five functions, and a `StoreError` | `wallet/store.blood` at ch05 |
| SQL errors become store errors | `wallet/store_sqlite.blood` |
| `send` needs the store and the clock, nothing else | `wallet/transfer.blood` |
| Without it in `needs`, the call does not compile | "Compared with TypeScript" in `docs/ch05.md` |
| The time comes from the clock, not from the database | `now` in `wallet/transfer.blood`, `wallet/database.blood` |
| Two lists behind a lock | `Store.Fake` in `wallet/store_fake_tests.blood` |
| Disk full, and everything else stays | `Store.DiskFull` in `wallet/store_fake_tests.blood` |
| 90 seconds after the start of 1970 | "a transfer records the time on the clock" in `wallet/transfer_tests.blood` |
| The same check on both stores | `check_store` in `wallet/store_tests.blood` |
| A moved value cannot be used again | `use_after_move` in `docs/ch05.md` |
| No garbage collector | The Blood README |
| Fourteen tests | The output in `docs/ch05.md` |
