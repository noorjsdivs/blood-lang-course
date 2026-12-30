# Safe amounts: narration

**Part 02** · **Tag:** ch02 · **Voice:** about 4:21 (713 words) · **Follows:** Your first transfer · **Leads into:** Clear errors

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Safe amounts |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 4 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can write a type with a rule, and knows where to check a number from outside |
| Must mention | `type ... where`, `Amount.check`, check once at the edge, the compiler proves ranges, `Amount(x)` stops the program |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | Last part's `send` called with 0, which returns true | VISUAL |  |
| 2 | One number passing through form, server and function, with "is it valid?" at each stop | VISUAL | builds one box at a time |
| 3 | `wallet/amount.blood` | TYPE | mark `const`, then `where self > 0 && self <= MAX_TRANSFER` |
| 4 | `wallet/transfer.blood` | GROWS | `paisa: u64` becomes `amount: Amount` |
| 5 | `send(mut accounts, 1, 2, 0)`, `blood check` | COMMAND | the error says "always below 1" |
| 6 | `send(mut accounts, 1, 2, accounts[0].paisa)`, `blood check` | COMMAND | the error names the range 1 to 2500000. Undo both |
| 7 | `wallet/main.blood`, the function `try_send` | GROWS | mark `Amount.check(paisa)` and `else` |
| 8 | `wallet/main.blood`, the list of four requests | GROWS |  |
| 9 | The branded type from `docs/ch02.md` next to the Blood type | VISUAL | mark `as Amount` |
| 10 | `wallet/amount_tests.blood` | TYPE |  |
| 11 | `blood test`, then `blood run wallet.main` | RUN | 8 tests, one done and three refusals |

## Narration

```text
Right now, you can send nothing. Zero taka, from one account to another, and our function says true. It moved zero, and it's happy with that. [pause]

You could write an if at the top of send. If the amount is zero, return false. And that works, in this one function.

But an amount travels. It comes from a form, goes through the server, into a function, and into the next one. At every stop somebody has to ask again, is this one all right? And one day, somebody forgets.

So we do it differently. We make a type that can only hold good amounts. If you have one in your hand, somebody already checked it. [pause]

Here's the whole file. First a constant, the most that one transfer can move. Twenty five thousand taka, written in paisa, so two and a half million.

And then the type. An amount is a whole number, where the number is above zero, and at most that maximum. This is called a refinement type. It's a normal type, plus a rule that every value has to follow. [pause]

Now we change send. It no longer takes just any number. It takes an amount.

The rest of the function stays the same, because an amount is still a number. You can compare it, and you can subtract it.

But send doesn't have to check for zero any more. It can't get a zero. [pause]

Don't believe me, try it. I call send with a zero. [pause]

This doesn't even start. The compiler says that this value is always below one, and that the rule doesn't allow that. We haven't run anything. It knows the rule, and it did the math. [pause]

Then I try something sneakier. I pass in the whole balance of an account. That's a number, and most of the time it would be fine. But a balance could be zero.

So this is refused too. The compiler can't prove that the value is in range, and it even names the range. Then it tells me my choices. [pause]

One of them is important, so remember it. You can write amount, with the number in round brackets. That does check the rule.

But if the number is bad, it stops the whole program. That's not what you want for something a person typed. [pause]

What we want is called check. You give it a plain number, and it gives you back an option. Some amount, if it's a good one, or none.

We do that in one small function, called try send. It's the edge of our program, the place where plain numbers come in. If the check says none, we answer, not a valid amount. Else, we go on, and from here on everybody can trust it. [pause]

That's the idea to take with you. Check once, at the edge. After that, the type carries the promise.

And in main, we try four numbers, the way they might come from a form. A good one. Zero.

One paisa over the limit. And twenty thousand taka, which is allowed, but much more than the balance. [pause]

Do you know branded types from Type Script? It's a number with a label on it. You write a function that checks the number, and then puts the label on.

But the label is all there is. Anybody can write zero as amount, and Type Script believes them. In Blood, the rule is part of the type, and there's no way to just claim it. [pause]

Then the tests. With a rule about a range, the edges are the interesting part. The smallest amount, one paisa, is allowed.

The biggest one is allowed. Zero isn't, and one paisa over the maximum isn't either. [pause]

Let's run it. Eight tests now, and all of them pass. And here are our four requests.

The first is done. Zero, and one paisa too much, aren't valid amounts.

And the last one says refused. [pause] That's a different kind of no. Twenty thousand is a perfectly good amount.

This person just doesn't have it. The type knows the limit, but it can't know the balance, so send still checks that itself. [pause]

But look at that word again. Refused. Why? Was it the balance?

Was it the account? Nobody says. So next, every no gets a reason.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Right now, you can send" | 1 |
| S02 · Why before how | "You could write an if" | 2 |
| S03 · The type | "Here's the whole file. First" | 3 |
| S04 · Send takes an Amount | "Now we change send. It" | 4 |
| S05 · A zero does not compile | "Don't believe me, try it" | 5 |
| S06 · Any number does not compile | "Then I try something sneakier" | 6 |
| S07 · Check once, at the edge | "What we want is called" | 7 |
| S08 · Four requests | "And in main, we try" | 8 |
| S09 · Next to TypeScript | "Do you know branded types" | 9 |
| S10 · Tests | "Then the tests. With a" | 10 |
| S11 · Run it | "Let's run it. Eight tests" | 11 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| Sending zero is accepted before this change | "What is still wrong" in `docs/ch01.md` |
| More than 0 and at most 25,000 taka | `wallet/amount.blood` |
| A zero does not compile, and nothing has run | `contract_violation_static` in `docs/ch02.md` |
| A plain balance does not compile, and the range is named | `type_mismatch` in `docs/ch02.md` |
| `Amount(x)` stops the program when the number is bad | "A mistake beginners make" in `docs/ch02.md` |
| `check` gives an option | `wallet/amount_tests.blood`, `try_send` in `wallet/main.blood` |
| `0 as Amount` compiles in TypeScript | "Compared with TypeScript" in `docs/ch02.md` |
| Eight tests, one done, two not valid, one refused | The output in `docs/ch02.md` |
