# Safe retries: narration

**Part 12** · **Tag:** ch12 · **Voice:** about 4:52 (804 words) · **Follows:** Coins and themes · **Leads into:** Live updates

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Safe retries |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can make a request that is safe to send twice, and knows why the key belongs in the same transaction |
| Must mention | the lost answer, one key for each transfer, the key is saved with the money, `Option` with a default, the new error shows every place to change, the key belongs to the transfer and not to the click |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | A phone, a tunnel, and an answer that never arrives | VISUAL |  |
| 2 | The key travels with the request, and comes back a second time | VISUAL |  |
| 3 | `wallet/database.blood` | GROWS | `transfer_keys` |
| 4 | `wallet/transfer_error.blood` | GROWS | `KeyReused` |
| 5 | `blood check` with only the new error added | COMMAND | `explain` and `refused` do not compile yet |
| 6 | `wallet/transfer.blood` | GROWS | mark `key: Option<str> = .None`, then `check_repeat` |
| 7 | `wallet/store.blood`, `wallet/store_sqlite.blood` | GROWS | mark `if key is .Some(k)` |
| 8 | A crash between the money and the key | VISUAL |  |
| 9 | `wallet/store_fake_tests.blood`, `wallet/store_tests.blood`, `wallet/api_tests.blood` | GROWS |  |
| 10 | `wallet/api.blood` | GROWS | the `Idempotency-Key` header |
| 11 | `wallet/retry_tests.blood` | SHOW | five tests |
| 12 | `web/lib/attempt.ts`, `web/lib/attempt.test.ts` | TYPE |  |
| 13 | `web/lib/api.ts`, `web/components/send-form.tsx` | GROWS | mark `refused` and `unanswered` |
| 14 | `crypto.randomUUID()` inside the click | VISUAL | the mistake from `docs/ch12.md` |
| 15 | Build `bin/server`, start it, then the three `curl` commands from "Try it" | RUN | the same balance twice, then `KeyReused` |
| 16 | `blood test`, `node --test tests/*.test.mjs`, `pnpm --dir web test` | RUN | 24, 6 and 11 tests. Mark the hang-up in `tests/api.test.mjs` |

## Narration

```text
Imagine this. You're on a train, you press Send, and the train goes into a tunnel. No answer. Did the money go? [pause]

You don't know. Maybe your request never arrived. Or maybe it did, and only the answer got lost.

So what do you do? You press it again. And in our wallet, that might pay twice. [pause]

We've already fixed two different transfers that fight over the same money. This is something else. It's one transfer that arrives two times.

The answer is a key. The browser makes up a random one for each transfer, and sends it along. The wallet writes it down.

If the same key comes again, the wallet says, I know this one, it's done. And it doesn't move anything.

This has a long name, an idempotency key. Real payment companies, like Stripe, do it the same way. [pause]

So first, a new table in the database, with the key, and the transfer it belongs to. We create it only if it isn't there. So an old wallet file simply gets it at the next start.

Then a new error. What if somebody uses an old key for a different amount? That's not a repeat, that's a mistake. We call it key reused. [pause]

And now watch what Blood does. We've only added one name. We check, and it points at two places.

The function with our sentences, and the one with the web statuses. Neither of them knows what to say about it yet.

I didn't have to search for them. That's what I mean when I say, the compiler writes your to do list. [pause]

Then send gets one more parameter, the key. It's an option, a text or none, and it has a default, which is none. So all of our old code still works, without a key.

And there's a small new function, check repeat. The same sender, the same receiver, the same amount? Then all is well. If not, it fails with key reused. [pause]

In the store, this comes first, inside the transaction. If key is some k, that's how you open an option in an if. Then we look for an earlier transfer.

If there is one, we're finished, and nothing moves. If there isn't, everything goes on as before. And at the end, we save the key. [pause]

Why do we save it right there? Think about the other way. First the money, and then, a moment later, the key. And in between, the computer crashes. [pause]

Now the money has moved, and nobody remembers the key. The next try pays again. We'd have built all this, and it wouldn't help. So they're saved together, or not at all. [pause]

The fake store gets the same change. And remember, our shared check looks at both. If we'd forgotten one of them, it wouldn't even compile, because the service has changed.

The key arrives in a header of the request. We make sure that it isn't empty or endlessly long, and hand it on.

And there are five new tests for it. Now you can almost read these by yourself, so take a moment and try. That's how far you've come with Blood. [pause]

On the page, there's one tiny function that decides about the key. Is there a transfer with no clear answer yet, to the same person, with the same amount? Then it's the same one, and it keeps its key. Otherwise, it gets a new one.

The form keeps the key until it really knows. If the server said yes, it's over. If it said no, that's also an answer.

Only when we hear nothing, or the server broke, do we hold on to it. Then the page says, you can safely press Send again. [pause]

Many people make the key inside the click. That looks right, and it does nothing at all. Every click gets a new key, so every retry looks like a new transfer. The key belongs to the transfer, not to the button. [pause]

Let's try it. I send a transfer with a key. And then the very same thing again.

The balance is the same both times. It was paid once.

Then I use that key with another amount. And there it is, this key was already used for a different transfer. [pause]

Twenty four tests in Blood are green. And over the web, there's a nasty one. It hangs up before the answer comes, and sends again.

Another one sends the same key twenty times at once. The money moves one time. [pause]

There's a limit you should know. If you reload the page, the key is forgotten. So after that, look at the history first. [pause]

Speaking of the page. Right now, it only knows what it did itself. If somebody sends you money, you don't see it. So let's teach our server to speak up.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Imagine this. You're on a" | 1 |
| S02 · The idea | "The answer is a key" | 2 |
| S03 · A place for keys | "So first, a new table" | 3 |
| S04 · A new error | "Then a new error. What" | 4 |
| S05 · The compiler makes a list | "And now watch what Blood" | 5 |
| S06 · Send gets a key | "Then send gets one more" | 6 |
| S07 · In the store | "In the store, this comes" | 7 |
| S08 · The same transaction | "Why do we save it" | 8 |
| S09 · The fake too | "The fake store gets the" | 9 |
| S10 · From the web | "The key arrives in a" | 10 |
| S11 · Five tests | "And there are five new" | 11 |
| S12 · In the browser | "On the page, there's one" | 12 |
| S13 · When is it over | "The form keeps the key" | 13 |
| S14 · The mistake | "Many people make the key" | 14 |
| S15 · Try it | "Let's try it. I send" | 15 |
| S16 · Tests | "Twenty four tests in Blood" | 16 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| One transfer that arrives twice | "Goal" in `docs/ch12.md` |
| The key and its table | `wallet/database.blood`, "How it works" in `docs/ch12.md` |
| Stripe uses the same idea | `docs/ch12.md` |
| `explain` and `refused` did not compile without it | "Compared with TypeScript" in `docs/ch12.md` |
| A default of none | `send` in `wallet/transfer.blood` |
| A different sender, receiver or amount fails | `check_repeat` in `wallet/transfer.blood` |
| The key is saved in the same transaction | `move_money` in `wallet/store_sqlite.blood` |
| A key has 1 to `MAX_KEY` characters | `send_money` in `wallet/api.blood` |
| Five tests | `wallet/retry_tests.blood` |
| The same person and amount keep the key | `nextAttempt` in `web/lib/attempt.ts` |
| A refusal is an answer, a broken server is not | `refused` in `web/lib/api.ts` |
| The same balance twice, then `KeyReused` | "Try it" in `docs/ch12.md` |
| 24 Blood tests, the hang-up and 20 at once | The output in `docs/ch12.md` |
| A reload forgets the key | "What it does not do" in `docs/ch12.md` |
