# The API: narration

**Part 09** · **Tag:** ch09 · **Voice:** about 5:08 (851 words) · **Follows:** The fix · **Leads into:** The dashboard

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: The API |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can put a Blood service on the web, give every error a status, and test it honestly |
| Must mention | one service becomes routes and J S O N, plain numbers are checked at the edge, every error needs a status, an honest message, two servers for the race test, localhost only |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The terminal wallet with a closed door, then a door that opens | VISUAL |  |
| 2 | `wallet/package.blood`, `workspace.blood`, then `blood pkg lock` | GROWS | mark `.Net` |
| 3 | `wallet/account.blood`, `wallet/store.blood` | GROWS | `std.Json` in the derive |
| 4 | `wallet/amount.blood` | GROWS | the limit for a new account |
| 5 | `wallet/api.blood`, the two input structs | TYPE | mark `paisa: u64` |
| 6 | `wallet/api.blood`, the service | TYPE | mark `@derive(http.Api)` and `{id}` |
| 7 | `wallet/api.blood`, the layer | SHOW | mark `Amount.check` |
| 8 | `wallet/api.blood`, `refused` | TYPE | mark the three statuses |
| 9 | `wallet/api.blood`, `broken` and `unsure` | TYPE |  |
| 10 | `wallet/api_tests.blood` | SHOW | mark `Store.CannotRead` |
| 11 | `wallet/server.blood` | TYPE | mark `http.serve(port)` |
| 12 | Add `AccountFrozen` to the errors, `blood check` | COMMAND | `non_exhaustive_match`. Undo it |
| 13 | An Express route from `docs/ch09.md` next to the Blood one | VISUAL |  |
| 14 | Seed, start the server, then the four `curl` commands from `docs/ch09.md` | RUN |  |
| 15 | `tests/api.test.mjs`, the test with two servers | SHOW |  |
| 16 | `blood test`, build `bin/seed` and `bin/server`, `node --test tests/*.test.mjs` | RUN | 19 Blood tests, 4 API tests |

## Narration

```text
Our wallet is safe now, but it's a bit lonely. Only somebody at this terminal can use it. So we open a door. We put it behind an A P I, and in Blood, that's surprisingly little work. [pause]

We add the H T T P package. And look at what it asks for. This is the first one that wants the network.

Before now, no package in here was allowed to go online, and you could see that in this file. Now one package can, and you see that too.

It brings some helpers along, and each of them gets its own line of permission. Then we lock again. [pause]

Next, our account and our transfer learn J S O N. We add one word to the derive list, and Blood writes the code for both directions, reading and writing. It does that while it compiles, and it knows the types.

And since anybody can now open an account from outside, we give the opening balance a limit as well. A million taka.

Now the A P I itself. First, what people may send us. For a transfer, that's from, to, and paisa.

And look, the paisa is a plain number here, not our safe amount. That's honest. It comes from outside, and nobody has checked it yet. [pause]

And here's the heart of it. You know this word, service. We used it for our store.

This one describes our A P I. List the accounts, open one, find one, show its transfers, and send money.

Above each function is a small note with its address. And on top of the service there's one derive. From this, Blood writes all the routing. If the address has an I D in it, it arrives as a real number, not as a text. [pause]

And a service needs a layer. It does very little, on purpose. It takes the plain number, runs it through check, and calls the send we already have.

No new rules in here. If you ever find a money rule in this file, it's in the wrong place. [pause]

Then our errors have to speak the language of the web. That's a match again. An account that doesn't exist is a four oh four.

Not enough money is a four oh nine, a conflict. Sending to yourself is a four twenty two. Each one also gets a short code for programs, and our sentence for people. [pause]

And now a small thing that says a lot. Money has moved, and then we read the new balance, to send it back. What if just that reading fails? [pause]

It would be so easy to answer, something went wrong, no money was moved. But that would be a lie. It did move.

So in this case we say, check the history before you send again. An error message about money must never promise more than you know. [pause]

We test it, with a layer that can do everything except read an account. The money moves, the reading fails, and we look at the message. Without fakes, you'd never manage to test this moment. [pause]

The server file is short. Provide the real clock, the file, the store and the A P I, and then serve. It listens on this computer only. Nobody else in your network can reach it, and for a wallet without a login, that's important. [pause]

Now let's say that next month, you add a new error, a frozen account. You add it, and you forget the web part. [pause] It doesn't compile.

No arm matches account frozen. In most languages, your users would find that out for you. [pause]

With Express, you write the route, you check the body by hand, and you hope that you remembered it. And in the catch, you ask yourself, what could have happened here? In Blood, a body that doesn't fit never reaches our code. And the list of errors is complete, because the compiler says so. [pause]

Let's start it, and talk to it from a second terminal. There's the first account, as J S O N. We send two hundred and fifty fifty, and we get back the new balance.

We ask for too much, and there's our error, with a code and a sentence. And the history is there as well. [pause]

Now we want to test our double payment over the web as well. And here's a trap. This simple server answers one request after the other.

So it can't race with itself. A test with one server would be green, even with the old bug. [pause]

So our test starts two servers on the same database, and sends twenty transfers at once. Then it does that ten times. And to be sure, we put the old bug back in, and the test went red. Three times out of three. [pause]

So here are the results. Nineteen tests in Blood, and four over real H T T P. All green. [pause]

That's a complete little bank server, and we wrote it all in Blood. It has just one problem. To use it, you have to type commands. So let's give it a face.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Our wallet is safe now" | 1 |
| S02 · One more package | "We add the H T" | 2 |
| S03 · JSON for free | "Next, our account and our" | 3 |
| S04 · A limit for new accounts | "And since anybody can now" | 4 |
| S05 · What comes in | "Now the A P I" | 5 |
| S06 · The service | "And here's the heart of" | 6 |
| S07 · The layer | "And a service needs a" | 7 |
| S08 · A status for every error | "Then our errors have to" | 8 |
| S09 · Be careful with promises | "And now a small thing" | 9 |
| S10 · Testing that promise | "We test it, with a" | 10 |
| S11 · The server | "The server file is short" | 11 |
| S12 · The mistake | "Now let's say that next" | 12 |
| S13 · Next to TypeScript | "With Express, you write the" | 13 |
| S14 · Try it | "Let's start it, and talk" | 14 |
| S15 · A race needs two | "Now we want to test" | 15 |
| S16 · Run it | "So here are the results" | 16 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| The `http` package may use the network | `wallet/package.blood` at ch09 |
| Three grants for its helpers | `workspace.blood` at ch09 |
| JSON through `@derive` | `std.Json` in `wallet/account.blood`, `wallet/store.blood` and `wallet/api.blood` |
| A new account starts with at most 1,000,000 taka | `MAX_OPENING` in `wallet/amount.blood` |
| Five endpoints, and the ID is a number | `Api` in `wallet/api.blood` |
| 404, 409 and 422 | `refused` in `wallet/api.blood` |
| "check the history before you send again" | `unsure` in `wallet/api.blood`, tested in `wallet/api_tests.blood` |
| Only this computer can reach it | The comment in `wallet/server.blood` |
| A new error without a status does not compile | `non_exhaustive_match` in `docs/ch09.md` |
| A wrong body never reaches our code | "The endpoints" in `docs/ch09.md`: the `http` package answers 422 |
| One request at a time, so two servers, 20 transfers, ten times | "The concurrency test needs two servers" in `docs/ch09.md` |
| Red 3 out of 3 times with the old bug | The same section |
| 19 and 4 tests | The output in `docs/ch09.md` |
