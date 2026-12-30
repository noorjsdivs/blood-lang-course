# Live updates: narration

**Part 13** · **Tag:** ch13 · **Voice:** about 5:14 (880 words) · **Follows:** Safe retries · **Leads into:** The assistant

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Live updates |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can push events from a Blood server, and understands a layer with its own memory |
| Must mention | one request stays open, why we ask the database and not `send`, a layer with a parameter and memory, a ticker that can touch only two things, the browser does not always reconnect, five demo people |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | Two windows, and only one of them moves | RUN |  |
| 2 | Question and answer, then one open line | VISUAL |  |
| 3 | The three lines of an event from `docs/ch13.md` | VISUAL |  |
| 4 | `wallet/store.blood`, `wallet/store_sqlite.blood`, `wallet/store_fake_tests.blood` | GROWS | `transfers_after` |
| 5 | Other programs that also send money | VISUAL |  |
| 6 | `wallet/live.blood`, `Exchange.Live` | SHOW | mark `subscribe` and `heartbeat_ms` |
| 7 | `wallet/live.blood`, `Ticker.NewTransfers` | SHOW | mark `(newest: u64)`, `seen`, then `on_tick` |
| 8 | `wallet/server.blood` | GROWS | mark the second `provide` and `tick_ms` |
| 9 | `setInterval` next to `needs { Store, http.SseHub }` | VISUAL |  |
| 10 | `wallet/seed.blood`, `wallet/double_spend_tests.blood`, `wallet/properties_tests.blood`, `wallet/store_tests.blood`, `wallet/transfer_tests.blood` | GROWS | new names. In the store tests, also mark `transfers_after` |
| 11 | `web/lib/live.ts` | TYPE | mark the reconnect |
| 12 | `web/next.config.ts`, `web/components/dashboard.tsx`, `web/components/send-form.tsx` | GROWS | mark `compress` |
| 13 | `web/components/coins/ring.ts`, `web/lib/ring.test.ts`, `web/components/coins/coin.tsx`, `web/components/coins/scene.tsx` | GROWS | five coins in a circle |
| 14 | Stop the API, move the old `wallet.db` away, build, seed, start | RUN |  |
| 15 | Two windows side by side. Send in one, then `blood run wallet.main -- send 1 2 25050` | RUN |  |
| 16 | `blood test`, `blood lint`, `node --test tests/*.test.mjs`, `pnpm --dir web test` | RUN | 24, 7 and 13 tests, and one lint warning. Mark the three listeners in `tests/api.test.mjs` |

## Narration

```text
Here are two windows with the same wallet. I send some money in the left one, and the right one has no idea. It still shows the old balance.

For a wallet, that's not good. You want to see money the moment it arrives. [pause]

Until now, the browser asked, and the server answered. And then the line was closed. Now the browser opens one more request, and nobody closes it. The server keeps it, and writes a few lines into it whenever something happens. [pause]

That's called server sent events. You may know Web Sockets, where both sides can talk. We don't need that. Here only the server has something to say, so we take the simple one.

This is all there is to it. The kind of event, a number, and our transfer as J S O N. It's plain text. You can watch it in your terminal.

Now, how does the server know that something is new? We give our store one more question. Which transfers came after this one? The real store and the fake one both learn it. [pause]

You might ask, why doesn't send just tell everybody? It would be easy. But we also have a wallet in the terminal, and that's another program. It writes into the same database, and our server would never hear about it.

So the server looks into the database, four times a second. That's a tiny question for S Q Lite. With a million users, you'd do it differently. For us, it's right. [pause]

Here's the new file. This layer takes our normal A P I and adds one address, for events. If you ask for that one, it puts you on the list of listeners.

It says hello at once, and then it keeps the connection open. Every fifteen seconds it sends a small sign of life, so nobody hangs up. [pause]

And below it is something new, a layer with a memory. It has a number in round brackets, the newest transfer that we know. So a layer can take a parameter, a bit like a component takes props.

And inside, there's a let. That's its memory, the last one it has seen. You know the lock around it from our fake store. Each time the clock ticks, it asks the store what's new, tells everybody, and remembers the last number. [pause]

In the server file, we provide these new layers next to the old ones. And we say how often it should tick, every two hundred and fifty milliseconds. It starts from the newest transfer, so a page only hears about what happens from now on.

In Node, you'd write set interval. And whatever you put in there can reach everything in that file, and everything on your computer. Here, look at the first line of our ticker.

It needs a store, and the list of listeners. That's it. It can't read a file, even by accident. [pause]

We also get new demo people, and now there are five. Maya, Leo, Zara, Adam and Nina. So the names in our tests change with them. And our shared check for the stores gets the new question as well.

In the browser, one small file listens. And it handles something that cost me some time. [pause]

The browser reconnects by itself, that's what everybody says. And it does, but not after an error page. If your server is down for a moment, you get one of those, and then the browser gives up for good. So we connect again ourselves, and load the wallet again, because we may have missed something. [pause]

And in the settings, we turn compression off. It collects data before it sends it on. For a big page, that's great. For live news, it means that your news arrives late.

The dashboard then does two things when an event comes. It loads the wallet again, and it starts the flying coins. The form doesn't do that any more. So now, all windows behave the same way. [pause]

Five people need five coins, so they move in a circle now. The math for that has its own small file and its own test. It checks that a coin comes back to where it started after one round.

Before we look at it, we need the new people. Stop the server, and move the old wallet file away. Build again, add the demo users, and start. [pause]

So here are my two windows. I press Send on the left. [pause 1.2s] And look at the right one. The coins fly, the balance changes, and I haven't touched it.

And now something nice. I go to the terminal, and send money from there. That's another program. And both windows see it. [pause]

Everything's green. There's a test with three listeners on two servers, and each one hears about every transfer, exactly one time.

But look at lint. It has a warning. In our ticker, if the store fails, we ignore it, and try again a moment later.

Lint doesn't like ignored errors, and it's right to ask. Here it's on purpose, and there's a comment that says why. [pause]

So anybody who changes the wallet is now seen by everybody. And that's just what we need for our next guest. Because soon, it won't only be people who ask for money.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Here are two windows with" | 1 |
| S02 · One open line | "Until now, the browser asked" | 2 |
| S03 · What an event looks like | "This is all there is" | 3 |
| S04 · A question for the store | "Now, how does the server" | 4 |
| S05 · Why not in send | "You might ask, why doesn't" | 5 |
| S06 · The open connection | "Here's the new file. This" | 6 |
| S07 · A layer with a memory | "And below it is something" | 7 |
| S08 · The server starts both | "In the server file, we" | 8 |
| S09 · What can it touch | "In Node, you'd write set" | 9 |
| S10 · Five new people | "We also get new demo" | 10 |
| S11 · Listening | "In the browser, one small" | 11 |
| S12 · A small trap | "And in the settings, we" | 12 |
| S13 · A circle of coins | "Five people need five coins" | 13 |
| S14 · Fresh data | "Before we look at it" | 14 |
| S15 · Watch both | "So here are my two" | 15 |
| S16 · Tests | "Everything's green. There's a test" | 16 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| One request stays open. Server-Sent Events | "How it works" in `docs/ch13.md` |
| Four times a second | `CHECK_EVERY_MS` in `wallet/live.blood` |
| Other programs would be missed | "Why we ask the database" in `docs/ch13.md` |
| Hello at once, a sign of life every 15 seconds | `Exchange.Live` in `wallet/live.blood` |
| A layer with a parameter and memory | `Ticker.NewTransfers` in `wallet/live.blood` |
| The ticker needs a store and the hub | "Compared with TypeScript" in `docs/ch13.md` |
| Five demo people | `wallet/seed.blood` |
| The browser gives up after an error page | "A mistake beginners make" in `docs/ch13.md` |
| Compression holds updates back | `web/next.config.ts`, `docs/ch13.md` |
| One lap brings a coin back | `web/lib/ring.test.ts` |
| Three listeners, two servers | `tests/api.test.mjs` |
| One lint warning, on purpose | The output in `docs/ch13.md` |
