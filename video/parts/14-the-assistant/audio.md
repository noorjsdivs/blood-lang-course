# The assistant: narration

**Part 14** · **Tag:** ch14 · **Voice:** about 5:47 (951 words) · **Follows:** Live updates · **Leads into:** Rules in the browser

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: The assistant |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 6 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer sees how Blood's types can limit what an assistant's code is able to do |
| Must mention | it can look and ask, only a person approves, the small service `Desk`, the compile error, one status change that only one answer can win, the balance is checked at approval, what this does not protect |
| Must NOT mention | part numbers, a claim that this makes an assistant harmless |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | "Send Leo his half of the dinner" in Claude Code | VISUAL |  |
| 2 | Assistant, request, person, money, in that order | VISUAL |  |
| 3 | `wallet/request.blood`, the struct, the service and the errors | SHOW |  |
| 4 | `wallet/request.blood`, `ask` | SHOW | mark `MAX_OPEN` |
| 5 | `wallet/request.blood`, `approve` and `decline` | SHOW | mark `"waiting", "sending"` and the key |
| 6 | `wallet/request_sqlite.blood` | TYPE | mark `AND status = $old` |
| 7 | `wallet/database.blood` | GROWS | the table `requests` |
| 8 | `wallet/desk.blood` | TYPE | mark what is missing |
| 9 | `wallet/package.blood`, `blood pkg lock`, then `wallet/assistant.blood` | SHOW | mark `needs { wallet.Desk, ... }` |
| 10 | Add `wallet.approve(1)?` to `ask`, `blood check` | COMMAND | `service_wiring`. Undo it |
| 11 | `wallet/api.blood`, `wallet/live.blood`, `wallet/server.blood` | GROWS |  |
| 12 | `wallet/request_tests.blood`, `wallet/transfer_tests.blood` | SHOW | 3 pages, then one changed line |
| 13 | `web/components/request-list.tsx`, `web/lib/api.ts`, `web/lib/live.ts`, `web/components/dashboard.tsx` | GROWS |  |
| 14 | `web/components/theme-toggle.tsx`, `web/components/site-footer.tsx`, `web/app/page.tsx` | GROWS |  |
| 15 | `.mcp.json`, then `blood build wallet.assistant.main -o bin/assistant` | TYPE |  |
| 16 | Claude Code on the left, the wallet on the right. Ask, look at the card, approve | RUN | Its words will be different each time |
| 17 | `tests/helpers.mjs`, `tests/api.test.mjs`, `tests/assistant.test.mjs`, then all tests | RUN | 29 and 10 tests |
| 18 | What this protects, and what it does not | VISUAL |  |

## Narration

```text
Would you give an A I access to your money? [pause] I wouldn't. But I'd like to say, send Leo his half of the dinner, and not type it all in myself. So can we have one without the other? [pause]

Here's the plan. The assistant can look at the wallet, and it can ask for a transfer. That's only a request, and nothing moves.

It shows up on our page, and there a person says yes or no. Only that yes moves money. [pause]

Everybody can write that in the instructions for an assistant. Please ask first. But instructions can be ignored. Or the assistant reads a text somewhere, and that text tells it to do something else.

So we don't want to ask nicely. We want it to be impossible. And for that, we have Blood.

First, what's a request? Who pays, who gets it, how much, a reason, and a status. It starts as waiting.

There's a service for it, like our store. And it has its own errors.

One of them carries a transfer error inside it. So an error can hold another one, and we don't have to write all our wallet rules again. [pause]

Then the function ask. It checks the amount, it wants a real reason, and both people have to exist. And there may be only five open requests at a time. An assistant that gets stuck in a loop shouldn't fill up your screen. [pause]

Approve is the careful one. First it changes the status from waiting to sending. Then it moves the money.

And then it's approved. Why the step in the middle? Because the server could stop right there.

In that case, the request is still open, and you press Approve again. And do you remember our keys? This transfer has one, made from the number of the request. So however often you press, the money moves one time. [pause]

What if you press yes in one window, and no in the other? Look at this update. It changes the status, but only if it's still the old one. The database does that in one step.

So one of them wins, and the other finds a request that's already closed. It's the same lesson as before. Never read first, and then write. [pause]

And of course, the requests get their own table. Nothing new here.

Now the most important file, and it's tiny. A service called desk. Think of the desk in a bank.

The assistant stands in front of it, and it can do four things. See the accounts, see the transfers, ask, and check on a request.

Look at what isn't there. There's no approve. There's no send.

We didn't forbid them. They don't exist on this side of the desk. [pause]

Then the program itself. It speaks a protocol that assistants understand, the model context protocol, and there's a Blood package for that. It offers our four tools, and each one has a short description that the assistant reads.

And here's the line that matters. The part that answers the assistant needs a desk, and the terminal. No store, no database. [pause]

So let's try to cheat. I go into the assistant's code, and I call approve. [pause]

It doesn't compile. This call needs a clock, and you don't have one. If I add that, it asks for the next one, the store.

To get there, somebody would have to write it all in the first line of the function. And in a review, you'd see that at once. [pause]

In Type Script, any file can import anything. That this code can't send money would be a comment. Here, it's part of the type. [pause]

The A P I gets two new addresses, one to see what's open, and one for your answer. And our live updates now tell the page about requests too. So the card is there the moment somebody asks.

In the tests, I like this one best. When does the balance count? When the assistant asks, or when you say yes? [pause] When you say yes, of course.

In between, the money may be gone. So we ask, we spend it somewhere else, and then we approve. It's refused, with the right reason. [pause]

On the page, there's a new card. Who wants what, and why, and two buttons. The reason is the assistant's own words, so we show it as plain text, and nothing more. [pause]

While we're here, the theme button gets real icons, and the page gets a footer.

A small file tells Claude Code how to start our program. And we build it first. Don't forget that, or there's nothing to start.

So now, for real. I start Claude Code in this folder, and it asks me if I trust this server. Yes. And I tell it, look at the wallet, and send Leo two hundred and fifty taka from Maya, for dinner. [pause]

It looks up the accounts. It asks. And here's the card.

Look at the balance, nothing has moved. [pause] I press Approve. And now the coins fly. [pause]

Twenty nine tests in Blood, and ten over the web. In those, a small script plays the assistant. No real A I takes part in them, so the test is the same every time.

And now the honest part. What we've built protects this one door. But if your assistant may also run commands on your computer, it could talk to our A P I directly, like any other program.

We have no login. A real wallet needs one, and the assistant must not have it. [pause]

So we've kept something out, with nothing but types. And next, we do the opposite. We take our Blood rules, and we send them out, right into the browser.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Would you give an A" | 1 |
| S02 · Who does what | "Here's the plan. The assistant" | 2 |
| S03 · A request | "First, what's a request? Who" | 3 |
| S04 · Asking | "Then the function ask. It" | 4 |
| S05 · Approving | "Approve is the careful one" | 5 |
| S06 · One winner | "What if you press yes" | 6 |
| S07 · A table | "And of course, the requests" | 7 |
| S08 · The desk | "Now the most important file" | 8 |
| S09 · The program | "Then the program itself. It" | 9 |
| S10 · Trying to cheat | "So let's try to cheat" | 10 |
| S11 · The person's side | "The A P I gets" | 11 |
| S12 · Tests | "In the tests, I like" | 12 |
| S13 · The card | "On the page, there's a" | 13 |
| S14 · Small things | "While we're here, the theme" | 14 |
| S15 · Connecting it | "A small file tells Claude" | 15 |
| S16 · For real | "So now, for real. I" | 16 |
| S17 · All green | "Twenty nine tests in Blood" | 17 |
| S18 · The limit | "And now the honest part" | 18 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| It can look and ask, only Approve moves money | "How it works" in `docs/ch14.md` |
| A request and its statuses | `Request` in `wallet/request.blood` |
| An error inside an error | `Refused { why: TransferError }` in `wallet/request.blood` |
| At most five open requests, and a reason | `ask`, `MAX_OPEN` and `MAX_REASON` in `wallet/request.blood` |
| Waiting, sending, approved, with a key | `approve` in `wallet/request.blood` |
| Only if it still has the old status | `change` in `wallet/request_sqlite.blood` |
| Four things, and no way to approve | `wallet/desk.blood` |
| The program needs a desk and the terminal | `serve` in `wallet/assistant.blood` |
| Calling approve does not compile, first the clock, then the store | `service_wiring` in `docs/ch14.md` |
| The balance counts at approval | `wallet/request_tests.blood` |
| Requests arrive live | `wallet/live.blood`, `tests/assistant.test.mjs` |
| 29 and 10 tests, no real AI model in them | The output and "What it does not do" in `docs/ch14.md` |
| No login, so it does not stop a program that can run commands | "What it does not do" in `docs/ch14.md` |
