# Random histories: narration

**Part 06** · **Tag:** ch06 · **Voice:** about 4:35 (752 words) · **Follows:** Effects and fakes · **Leads into:** The double spend

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Random histories |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can write a rule and let Blood look for a history that breaks it |
| Must mention | the two rules, 200 histories for each, shrinking, plant a bug once, a test that passes because nothing happens |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | A list of hand-picked test numbers: 300, 1000, 1001 | VISUAL |  |
| 2 | The two rules, written large | VISUAL |  |
| 3 | `wallet/package.blood`, then `blood pkg lock` | GROWS | mark `test_deps` |
| 4 | `wallet/properties_tests.blood`, the three accounts | SHOW |  |
| 5 | `wallet/properties_tests.blood`, `random_transfers` | SHOW | mark `t.pick`, then `t.show` |
| 6 | `wallet/properties_tests.blood`, the first test | SHOW | mark `trials: 200` and `total()? == 1500` |
| 7 | `wallet/properties_tests.blood`, `replay` and the second test | SHOW | mark `i64` |
| 8 | `blood test` | RUN | 16 tests |
| 9 | `receiver.paisa += amount - amount / 100` in `wallet/transfer.blood` | GROWS | plant the bug |
| 10 | `blood test -k 'total amount'` | COMMAND | zoom in on `trace:`. Undo the bug afterwards |
| 11 | Account numbers that start at 10, `blood test -k 'total amount'` | COMMAND | it passes. Undo it |
| 12 | fast-check from `docs/ch06.md` next to the Blood test | VISUAL |  |

## Narration

```text
Until now, we picked our test numbers ourselves. Three hundred. A thousand.

A thousand and one. And that's the problem. We only test what we think of, and bugs live in the places we didn't think of. [pause]

So we turn it around. We don't write down examples. We write down what must always be true, and Blood looks for an example that breaks it. That's called a property test.

For a wallet, two rules matter most. Sending money never changes how much money there is in total. And no balance ever goes below zero. [pause] If you had to pick two rules for a bank, you'd pick those.

We need one more package, it's called verify. It goes under test dependencies, so it's there for tests only, and never ends up in the program. Then we lock again, as we do after every new package. [pause]

We start with three accounts. A thousand paisa, five hundred, and nothing at all. That's fifteen hundred in total. Keep that number in mind.

Now the random part. The t here is a tape of random choices. You ask it to pick, and it gives you a number below the one you say.

So we pick how many transfers we make, up to twenty. For each one we pick who pays, who gets it, and how much. [pause]

And look closely. We pick from four account numbers, but there are only three accounts. That's on purpose.

Some transfers go to nobody, some go to yourself, and many are more than the balance. A refused transfer has to follow the rules as well.

The line with show is for us. When something breaks, we want to read what happened. [pause]

The first test fits on a few lines. Two hundred times, take fresh fakes, make three accounts, do random transfers, and then add up all the money. It must be fifteen hundred. Always.

That's why we wrote the fakes. Two hundred histories, and each one starts with an empty wallet, in memory. [pause]

Now, no balance below zero. You might write, paisa is at least zero. And that test would always pass. [pause] Do you see why?

Our paisa can't be negative. It's an unsigned number, so the question makes no sense. The test would be green, and it would prove nothing.

So we do it differently. We take the history, and we replay it from the start, with numbers that can go below zero. We remember the lowest point.

That must not be under zero, and at the end, we must land on exactly the balance that's saved. That's a real question. [pause]

We run it. Sixteen tests, all green. Two of them just played two hundred random histories each. [pause]

But is it any good? A test that has never failed is one you don't know much about. So let's plant a bug. In the transfer file, I let one percent of the money disappear on its way to the receiver. [pause]

And there it is. It failed at the first try. Now look at the word trace. One single transfer, from account two to account one, one taka. [pause]

The random history that failed was longer than that. But Blood then made it smaller, step by step, and kept checking that it still fails. That's called shrinking.

You don't get twenty confusing transfers. You get the smallest one that shows the bug.

And one taka isn't just any number. It's exactly where the bug begins. Anything less, and one percent of it rounds down to zero.

So it even found the edge for us. Now quickly take that bug out again. [pause]

And here's the mistake that everybody makes once. I let the account numbers start at ten. There is no account ten. So every single transfer is refused, and nothing ever happens. [pause]

It's green. Of course it is. If no money moves, no money gets lost.

That's why you plant a bug once in every property test. You want to see it go red. [pause]

In Type Script, there's a library for this, called fast check. It's good, and it shrinks as well. There you describe your data first, and then the rule. Here you just pick numbers while the test runs, so it reads like normal code. [pause]

So now we've had hundreds of random histories, and not one has broken our rules. You could think that we're done. [pause]

But all those transfers had one thing in common. They came one after another. In real life, two people press the button at the same moment.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Until now, we picked our" | 1 |
| S02 · Two rules | "So we turn it around" | 2 |
| S03 · The package | "We need one more package" | 3 |
| S04 · Three people | "We start with three accounts" | 4 |
| S05 · Random transfers | "Now the random part. The" | 5 |
| S06 · The first rule | "The first test fits on" | 6 |
| S07 · The second rule | "Now, no balance below zero" | 7 |
| S08 · Run it | "We run it. Sixteen tests" | 8 |
| S09 · Plant a bug | "But is it any good" | 9 |
| S10 · Read the failure | "And there it is. It" | 10 |
| S11 · A green test that proves nothing | "And here's the mistake that" | 11 |
| S12 · Next to TypeScript | "In Type Script, there's a" | 12 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| Two rules, 200 histories for each | `wallet/properties_tests.blood` |
| Tests only | `test_deps` in `wallet/package.blood` |
| 1000 + 500 + 0 = 1500 | `three_accounts` in `wallet/properties_tests.blood` |
| Up to 20 transfers, four account numbers for three accounts | `random_transfers` in `wallet/properties_tests.blood` |
| Checking `paisa >= 0` proves nothing | "Why the second rule reads the history" in `docs/ch06.md` |
| Sixteen tests | The output in `docs/ch06.md` |
| Fails at trial 1 and shrinks to one transfer of 1.00 taka | "See it catch a bug" in `docs/ch06.md` |
| Below 1.00 taka the bug hides | The same section |
| Accounts from 10 on make it pass | "A mistake beginners make" in `docs/ch06.md` |
