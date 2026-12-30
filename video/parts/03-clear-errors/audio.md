# Clear errors: narration

**Part 03** · **Tag:** ch03 · **Voice:** about 5:07 (847 words) · **Follows:** Safe amounts · **Leads into:** A real database

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Clear errors |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can declare errors, fail with them, pass them on, and handle each one |
| Must mention | `enum`, `fails`, `fail`, `?`, `??`, `try`, `match`, every case must be covered, an ignored error does not compile |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The word "refused" from the last run | VISUAL |  |
| 2 | `wallet/transfer_error.blood`, the enum | TYPE | mark the values inside `InsufficientFunds` |
| 3 | `@derive(Copy, Eq, Show)` | VISUAL | one word at a time |
| 4 | `wallet/transfer_error.blood`, the function `explain` | TYPE | mark `match` |
| 5 | `wallet/transfer.blood`, the signature | GROWS | mark `fails { TransferError }` |
| 6 | `wallet/transfer.blood`, the body | GROWS | mark `fail .SameAccount`, then `?`, then `??` |
| 7 | Three pieces of syntax: `fail`, `?`, `try` | VISUAL | the table from `docs/ch03.md` |
| 8 | `wallet/main.blood`, the function `try_send` | GROWS | mark `match try send(...)` |
| 9 | Call `send` without handling it, `blood check` | COMMAND | `unhandled_failure`. Undo it |
| 10 | Remove the `SameAccount` arm in `explain`, `blood check` | COMMAND | `non_exhaustive_match`. Undo it |
| 11 | A throwing TypeScript function next to the Blood one | VISUAL | mark that the TypeScript type says nothing |
| 12 | `wallet/transfer_tests.blood`, `wallet/account_tests.blood` | GROWS | one test for each error |
| 13 | `blood test`, then `blood run wallet.main` | RUN | 9 tests, one done and four reasons |

## Narration

```text
So our wallet can say no. But it can't say why. If your bank did that, you'd call them within a minute. [pause]

There are three good reasons to refuse a transfer. You're sending to yourself. The account doesn't exist.

Or there isn't enough money. Let's give each one a name.

This is an enum. In Type Script you'd write a union of objects, each with a kind. It's the same idea, a value that's exactly one of these.

And they can carry something with them. Same account needs nothing more. But account not found brings the I D that we looked for.

And insufficient funds brings two numbers, what you have, and what you'd need. So whoever gets this error can write a helpful message. [pause]

Now the line above it, with derive. That tells Blood to write some code for us. Copy means that the value may simply be copied.

Eq means that we can compare two of them. And show means that it can be printed. We need the last two for our tests. [pause]

Below it is a function that turns an error into a sentence. Match is like a switch, only it gives you a value back. For each error there's one arm, and it can take out what's inside. Here come the I D, and here the balance.

So the error stays clean data, and the words for people live in one place. [pause]

Now look at what happens to send. It used to give back true or false. Now it gives back nothing at all. Instead it says fails, and then transfer error.

Read that out loud. Send takes these four things, and it can fail with a transfer error. That's a promise, and the compiler holds us to it, on both sides. [pause]

Inside, the first line is new. If it's the same account, fail. The word fail stops the function right here, a bit like throw.

Then we look for both accounts. That's a small helper function now, because we do it twice. It uses two question marks.

You know those from Type Script. If there's a position, take it. Otherwise, fail with account not found.

And when send calls that helper, there's one question mark at the end. If the helper failed, then I fail too, with the same error. If not, carry on with the value. [pause]

Then the balance. Not enough, so we fail, and we pack both numbers into the error. And everything still happens before the first change. If it fails, no balance has moved. [pause]

So that's three small things to remember. Fail starts an error. One question mark passes it on.

And the third one is try. Try catches it, and gives you a result. A result is either ok, with a value, or an error. [pause]

We use try at the edge again, where the plain numbers come in. First check the amount. Then try to send.

And match on what comes back. If it's ok, we say done. If it's an error, we explain it. [pause]

Now let's be careless. I call send, and I do nothing about the error. In Type Script, that's a bug you find on a Sunday evening.

Here, it doesn't compile. This function can fail, it says, and you haven't handled that. The hint shows two ways out. Add a question mark and pass it on, or handle it here. [pause]

And another one. I take one arm out of our explain function. Say, somebody added a new error, and forgot to write a message for it. [pause]

It doesn't compile either. No arm matches same account. I love this one, because it turns the compiler into a list of things you still have to do. Add a new error, and it walks you to every place that has to know about it. [pause]

Here's Type Script on the left. Look at the type of that function. It takes four things and returns nothing.

Can it throw? You can't tell. And when you catch something, its type is unknown.

On the right, it's all in the first line. That's the difference. The errors are part of the function, not a surprise. [pause]

In the tests, we now check for the exact error. One paisa too much, and we expect insufficient funds, with a balance of one thousand, and one thousand and one needed. After each refusal we also check that no balance has changed.

And inside a test you can use the question mark too. If something fails there, the test fails, and shows you the error. [pause]

Nine tests, all green. And now our program really talks to us. Two hundred and fifty fifty is done. Zero is not a valid amount.

This one needs twenty thousand taka, but the balance is seven hundred and forty nine fifty. Account ninety nine does not exist. And, you cannot send money to yourself. [pause]

That closes all three holes. But run the program again. A thousand taka, five hundred taka.

Everything's back at the start. Our wallet forgets it all, the moment it ends. So now it gets a memory.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "So our wallet can say" | 1 |
| S02 · The errors | "This is an enum. In" | 2 |
| S03 · Derive | "Now the line above it" | 3 |
| S04 · A message for people | "Below it is a function" | 4 |
| S05 · The signature | "Now look at what happens" | 5 |
| S06 · The body | "Inside, the first line is" | 6 |
| S07 · Three small words | "So that's three small things" | 7 |
| S08 · Handling it | "We use try at the" | 8 |
| S09 · Forgetting an error | "Now let's be careless. I" | 9 |
| S10 · Forgetting a case | "And another one. I take" | 10 |
| S11 · Next to TypeScript | "Here's Type Script on the" | 11 |
| S12 · Tests | "In the tests, we now" | 12 |
| S13 · Run it | "Nine tests, all green. And" | 13 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| The three errors and what they carry | `wallet/transfer_error.blood` |
| Copy, Eq and Show | `@derive` in `wallet/transfer_error.blood` |
| `send` gives back nothing and lists its errors | `wallet/transfer.blood` |
| The helper fails with the missing ID | `position` in `wallet/transfer.blood` |
| Nothing changes when it fails | `unchanged` in `wallet/transfer_tests.blood` |
| An ignored error does not compile, with two ways out | `unhandled_failure` in `docs/ch03.md` |
| A missing case does not compile | `non_exhaustive_match` in `docs/ch03.md` |
| Balance 1000 and 1001 needed | `wallet/transfer_tests.blood` |
| Nine tests, one done and four reasons | The output in `docs/ch03.md` |
