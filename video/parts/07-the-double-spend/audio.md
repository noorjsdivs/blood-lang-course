# The double spend: narration

**Part 07** · **Tag:** ch07 · **Voice:** about 5:00 (804 words) · **Follows:** Random histories · **Leads into:** The fix

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: The double spend |
| Voice | Noor – OrbitX clear |
| Style | Calm and a little tense. Leave room before each step of the failure |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer understands how two transfers can spend the same money, and has seen the model checker find it |
| Must mention | the bug has been there since the database part, a model is written by hand, every order is tried, the four steps, the race on the real program, what the check does not prove |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | Two hands pressing Send at the same moment | VISUAL |  |
| 2 | `wallet/transfer.blood`, `send`, nothing changed | SHOW | mark the read, then the save, then the gap between them |
| 3 | A test tries some orders. A model checker tries all of them | VISUAL |  |
| 4 | `wallet/double_spend_tests.blood`, `Progress` and `Bank` | SHOW | mark `Start`, `HasRead`, `Saved`, `Refused` |
| 5 | `wallet/double_spend_tests.blood`, `step_transfer` | SHOW | mark "saves what it read earlier" |
| 6 | `wallet/double_spend_tests.blood`, `init`, `actions`, `step`, `check` | SHOW | mark `!= 100` |
| 7 | `wallet/double_spend_tests.blood`, `prove` and the test | SHOW |  |
| 8 | `blood test` | RUN | 16 pass, 1 fails, on purpose |
| 9 | The four steps as a table, one row at a time | VISUAL | the table from `docs/ch07.md` |
| 10 | `blood build wallet.main -o bin/wallet`, seed, then two sends with `&` | RUN | Add `bin/` to `.gitignore` first. Both say `sent`. If one is refused, reset and try again |
| 11 | `./bin/wallet accounts` | RUN | 0.00, 1500.00, 1250.00 |
| 12 | What is proved, and what is not | VISUAL |  |
| 13 | The same bug in TypeScript, from `docs/ch07.md` | VISUAL | mark the two `await`s |

## Narration

```text
Now here's a question. You have a hundred taka. And in the same second, you send a hundred to one friend, and a hundred to another. What happens? [pause]

It should be easy. One of them gets the money, and the other transfer is refused. Our tests are green, all sixteen of them. And still, our wallet gets this wrong. [pause 1.2s]

Look at send again. We didn't change anything. First it reads the balance.

Then it checks it. And then it saves the new one.

The saving is in a transaction. But the reading isn't. It happens before.

So between reading and saving, there's a small gap. And in that gap, somebody else can come along. [pause] That gap has been there since we added the database.

How do you test that? You could start two transfers at once, and hope. Perhaps it goes wrong, perhaps it doesn't.

It depends on tiny differences in time. A test like that fails on a Friday, and passes when you look at it.

Blood has a better tool, a model checker. You describe the steps, and it tries every order they can happen in. Not a few. All of them. [pause]

But it can't do that with the whole program. That would be endless. So we write a small model by hand. Only what matters here.

One transfer can be in four places. It hasn't started. It has read the balance.

It has saved. Or it was refused. That's the enum.

And our whole bank is three numbers. One person has a hundred, two friends have nothing. And there are two transfers, one to each friend. [pause]

This function moves one transfer by one step. If it's at the start, it reads both balances, and remembers them. If it has already read, then it checks what it remembers, and saves.

And here's the line that matters. It saves what it read earlier. Even if the real balance has changed in the meantime. That's just what our code does. [pause]

Then we tell the checker four things. How it all begins. Which transfer may move next.

What happens when it does. And the rule. There were a hundred at the start, so there must always be a hundred.

You'll see the word impl here. That means, here's how our type does what a model must do. It's close to implements in Type Script. [pause]

At the end is the test. It asks the checker to look at everything. If there's a way to break the rule, the test fails, and it prints every step on the way there.

Let's run it. [pause 1.2s]

It's red. Sixteen pass, and one fails. Money was spent twice, it says, after four steps.

And that's on purpose. In this part, we leave it red. [pause]

Let's go through it slowly. We start with a hundred. Then the first transfer reads the balance. It sees a hundred. [pause]

Step two. The second transfer reads it too. It also sees a hundred, because nothing has been saved yet. [pause]

Step three. The first one saves. The sender now has zero, and the first friend has a hundred. All good so far. [pause]

And step four. The second one saves. It still believes that there's a hundred. So it writes zero, and gives a hundred to the second friend. [pause 1.2s]

A hundred went in, and two hundred came out. Nobody did anything wrong. Each transfer, on its own, was perfectly correct. [pause]

But that was only a model. We wrote it ourselves, and maybe we made a mistake in it. So let's try it with the real program.

We build it, so it starts quickly. One person has a thousand taka. And now we send all of it, twice, at the same moment. [pause]

Sent. And sent. [pause]

Look at the accounts. The sender has zero. And both friends got their thousand. We've just printed money. [pause]

It doesn't happen every time, it depends on timing. On my Mac, it was thirty six out of forty. If yours says refused, start fresh and try again.

Now let's be honest about this tool. It checks the model, not the program. If our model is wrong, then the answer is wrong too.

That's why we did both. The model shows us every order, and the race shows us that it's real. [pause]

And don't think this is a problem of Blood, or of S Q Lite. Here's the same thing in Type Script. Read the account.

Check the balance. Save the new one. You've seen code like this many times.

But Java Script has only one thread, you say. That doesn't help you. At every await, another request can run. And there's the same gap. [pause]

Many people think, it's in a transaction, so it's safe. But a transaction only protects what's inside it. And our read is outside. So you already know how to fix it.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Now here's a question. You" | 1 |
| S02 · The gap | "Look at send again. We" | 2 |
| S03 · Trying some, trying all | "How do you test that" | 3 |
| S04 · The model | "But it can't do that" | 4 |
| S05 · One step | "This function moves one transfer" | 5 |
| S06 · The rule | "Then we tell the checker" | 6 |
| S07 · The proof | "At the end is the" | 7 |
| S08 · Run it | "Let's run it" | 8 |
| S09 · Four steps | "Let's go through it slowly" | 9 |
| S10 · For real | "But that was only a" | 10 |
| S11 · Two thousand taka | "Look at the accounts. The" | 11 |
| S12 · What it does not prove | "Now let's be honest about" | 12 |
| S13 · Next to TypeScript | "And don't think this is" | 13 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| `send` did not change, and the bug is older | "Files changed" in `docs/ch07.md` |
| The read is outside the transaction | `wallet/transfer.blood` and `wallet/store_sqlite.blood` at ch07 |
| Four places, three people, two transfers | `Progress` and `Bank` in `wallet/double_spend_tests.blood` |
| It saves what it read earlier | `step_transfer` in `wallet/double_spend_tests.blood` |
| There are always 100 paisa | `check` in `wallet/double_spend_tests.blood` |
| Sixteen pass and one fails | The output in `docs/ch07.md` |
| The four steps | "Read the steps" in `docs/ch07.md` |
| 0.00, 1500.00 and 1250.00 taka | "See it happen for real" in `docs/ch07.md` |
| Thirty six of forty | The same section. It depends on timing |
| The check covers the model, not the app | "The limit" in `docs/ch07.md` |
