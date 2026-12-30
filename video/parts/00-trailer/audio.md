# Meet Blood: narration

**Part 00** · **Shown from:** `blood new hello`, plus ch07, ch08 and the finished project · **Voice:** about 6:12 (1010 words) · **Leads into:** Your first transfer

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Meet Blood |
| Voice | Noor – OrbitX clear |
| Style | Confident and close. Quick in the opening, curious in the tour of the language, warm at the end |
| Target length | about 6 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer knows what Blood is, has seen its best ideas working, and wants to learn it by building the wallet |
| Must mention | Blood first and the app second, the bug that green tests missed, native code, rules in types, visible errors, `needs`, fakes, shrinking, every order of a small model, cached checks, no garbage collector, Web Assembly, Blood is very early, fake money |
| Must NOT mention | part numbers, a promise that the whole app is proved, a speed comparison we did not measure |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | ch06: `blood test`, all 16 green | COMMAND | ch06 and ch07 have the same `send`. Big text: 16 tests. All green. |
| 2 | ch07: `blood test`, zoomed in on the four steps | COMMAND | Big text: Found in 4 steps |
| 3 | The Blood logo from the official README, then the channel card | VISUAL | Big text: Blood |
| 4 | Server, terminal tool, desktop app and browser around one Blood file. Then `ls -lh bin/wallet` at ch08 | VISUAL | Big text: One file. 5 MB. |
| 5 | `wallet/transfer.blood` at ch03 next to the same function in TypeScript | VISUAL |  |
| 6 | `wallet/amount.blood` at ch02, then `send` with a 0 and `blood check` | COMMAND | Big text: Wrong amount? Doesn't compile. |
| 7 | `send` at ch03: light up `fails { TransferError }` | SHOW | Big text: Errors you can see |
| 8 | `send` at ch08: light up `needs { Store, std.sys.Clock }` | SHOW | Big text: What does it touch? |
| 9 | `wallet/transfer_tests.blood` at ch08: the test clock and the full disk | SHOW | Big text: A broken disk in 6 lines |
| 10 | `page_count` from Blood's README in the `hello` project, `blood test` | COMMAND | Big text: 535, then 1 |
| 11 | ch07: two sends at the same moment, then the balances | COMMAND | Big text: sent, sent. If one is refused, reset and try again |
| 12 | Two transfers whose steps slide past each other in every order | VISUAL | Big text: Every order. Not just some. |
| 13 | `time blood check` twice at ch08 | COMMAND | On this Mac: 2.6 s, then 0.04 s. Run it yourself first |
| 14 | One value handed from one name to the next | VISUAL | Big text: One owner. No garbage collector. |
| 15 | `race` from Blood's README in the `hello` project | COMMAND |  |
| 16 | The list "Batteries included" in Blood's README | VISUAL | Scroll slowly |
| 17 | The finished wallet: coins, a transfer, a second window that follows | RUN | Dark theme first. Big text: Built with Blood |
| 18 | The form says no while you type, then the assistant's card and Approve | RUN |  |
| 19 | The list of chapters from the README | VISUAL | Light up each group as it is named |
| 20 | The warning in Blood's README | VISUAL | Big text: Very new. Will change. |
| 21 | Subscribe card, then an empty folder | VISUAL |  |

## Narration

```text
Every test in this project is green. All sixteen of them. And still, this code gives away free money. [pause 1.2s]

So I ask one more question, and this time I let the language look for the answer. [pause]

There. It found the bug, and it wrote down exactly how it happens, in four steps. [pause]

This isn't a tool from some other company. It comes with the language. And the language is called Blood. [pause 1.2s]

Hey, welcome to React B D. I'm Noor. Today we learn a brand new programming language, from the very first line.

And we don't learn it with toy examples. We build something real with it, an app that sends money. Because with money, you find out very quickly what a language is worth. [pause]

So what is Blood? It's a language for building almost anything. A server, a tool for the terminal, a desktop app, or code that runs inside the browser.

It turns your code into real machine code. So at the end you have one file, and you just start it. This one here is our whole wallet, and it's five megabytes. Even Blood's own compiler is written in Blood. [pause]

And if you know Type Script, you can already read a lot of it. Functions, types, arrow functions, even the double question mark. But then you see some words that you don't know. And those are the reason I made this course. [pause]

Here's the first one. In Blood, a type can have a rule. This amount has to be more than zero, and at most twenty five thousand taka.

I try to send zero, and it doesn't compile. I never even ran it. [pause]

The second one is the word fails. In Type Script, a function can throw, and nothing tells you. Here, it's written in the first line. If you forget to handle an error, your code doesn't compile. [pause]

And then my favorite, the word needs. This function needs a store and a clock. That's all it can touch. It can't read a file, and it can't go online, unless it says so right here.

Think about that for a second. You know what a function can do to your computer, and you haven't read its code. [pause]

And that makes testing wonderful. In a test, you simply hand it another clock, or another store. Do you want to know what happens when the disk is full? Six lines, and you have a broken disk. [pause]

You can also let Blood choose the test numbers. This little function counts pages, and it has a bug. Blood finds it with five hundred and thirty five rows.

But it doesn't stop there. It makes the problem smaller and smaller, until only one row is left. That's the example you want to look at. [pause]

Now, back to our free money. This person has a thousand taka, and sends all of it to two friends, at the same moment. [pause]

Sent. And sent. A thousand taka just became two thousand. I tried it forty times on my Mac, and it worked thirty six times. [pause]

How do you test something like that? It depends on luck. So I describe the transfer as a small model, and Blood walks through every order the steps can happen in.

Not a few of them. All of them.

That's called model checking. It's something people normally learn a whole other language for. [pause]

And you don't have to wait for all this. The first check of our wallet takes a few seconds. Then I check again, and it's done before my finger is off the key. Blood remembers what hasn't changed, and it only does the rest. [pause]

Underneath, there's no garbage collector. Every value has one owner, and Blood checks that while it compiles. If you've looked at Rust, you know the idea. If not, don't worry, we'll meet it slowly. [pause]

It can also do several things at once. Here, two requests start together. The faster one wins, the other one is stopped, and nothing is left running behind your back. [pause]

And a lot comes in the box. H T T P, J S O N, databases, native windows, even S Q Lite, written again in Blood. For our whole server, we don't need a single package from anybody else. [pause 1.2s]

So that's the language. And this is what we'll build with it. It's called Blood Wallet. Five people, five coins, and all the money logic behind it is Blood.

I send some money, and the second window follows by itself. If the connection drops, you can press Send again, and it's still paid only once. [pause]

When I type too much, the page says no straight away. That's also Blood, the very same rules, running in the browser as Web Assembly.

And an A I assistant can ask for a transfer, but it can never make one. That isn't a promise in a text. The compiler won't let it.

The website is in React, and we build that too. But Blood is the star here. [pause]

We start with an empty folder, in the terminal. Your first types, clear errors, a real database, and tests that need no luck. Then we find the free money bug, and we fix it.

After that, our wallet gets an A P I and a face. And at every step, I put Blood next to the Type Script that you already know. So you need some React and some Type Script. You don't need any Blood. [pause]

Now let me be honest with you. Blood is at version zero point zero point twenty eight. It's very young, it will change, and its own makers say, don't use it in production yet.

So use the same version as me. And the money in our app is fake.

But the ideas in it aren't going away. When you go back to your own Type Script on Monday, you'll look at it differently. [pause 1.2s]

If you like to see new things early, subscribe and turn on the bell. [pause]

So, an empty folder, and a language that hardly anybody knows yet. Let's go.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Cold open | "Every test in this project" | 1 |
| S02 · The language finds it | "So I ask one more" | 2 |
| S03 · Welcome | "Hey, welcome to React B" | 3 |
| S04 · What Blood is | "So what is Blood? It's" | 4 |
| S05 · It looks familiar | "And if you know Type" | 5 |
| S06 · Rules in the type | "Here's the first one. In" | 6 |
| S07 · Errors you can see | "The second one is the" | 7 |
| S08 · What does it touch | "And then my favorite, the" | 8 |
| S09 · Fakes without tricks | "And that makes testing wonderful" | 9 |
| S10 · Blood picks the numbers | "You can also let Blood" | 10 |
| S11 · Free money | "Now, back to our free" | 11 |
| S12 · Every order | "How do you test something" | 12 |
| S13 · It remembers | "And you don't have to" | 13 |
| S14 · One owner | "Underneath, there's no garbage collector" | 14 |
| S15 · A race | "It can also do several" | 15 |
| S16 · A lot in the box | "And a lot comes in" | 16 |
| S17 · What we build | "So that's the language. And" | 17 |
| S18 · Blood everywhere | "When I type too much" | 18 |
| S19 · The way there | "We start with an empty" | 19 |
| S20 · Honest limits | "Now let me be honest" | 20 |
| S21 · Close | "If you like to see" | 21 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| Sixteen tests, all green, and the bug is already there | `blood test` at ch06: 16 passed. `send` is the same at ch06 and ch07 |
| Four steps | `wallet/double_spend_tests.blood` and the output in `docs/ch07.md` |
| It comes with the language | `verify` is a package in Blood's own repository, see "Model checking" in the Blood README |
| Server, tool, desktop app, browser. Native code | The first lines, "Native apps" and "Tools" in the Blood README |
| One file, five megabytes | `blood build wallet.main -o bin/wallet` at ch08: 4,946,627 bytes on this Mac |
| The compiler is written in Blood | "Repository" in the Blood README: self-hosting compiler |
| More than zero, at most 25,000 taka, and zero does not compile | `wallet/amount.blood` and `docs/ch02.md` |
| A forgotten error does not compile | `unhandled_failure` in `docs/ch03.md` |
| A store and a clock, and nothing else | `send` in `wallet/transfer.blood`, "Compared with TypeScript" in `docs/ch05.md` |
| A broken disk in six lines | `Store.DiskFull` in `wallet/store_fake_tests.blood` |
| 535 rows, then 1 | "Find a pagination error" in the Blood README, run on 0.0.28 with the same result |
| Thirty six of forty | `docs/ch07.md`. It depends on timing |
| Every order of a small model | "The limit" in `docs/ch07.md`: it covers the model, not the whole app |
| People use a separate language for this | TLA+, named in `docs/ch07.md` |
| A few seconds, then done at once | `time blood check` twice at ch08 on this Mac: 2.64 s, then 0.04 s |
| No garbage collector, one owner | "Memory safety" in the Blood README. Its checker has known gaps, and the README says so |
| Two requests, the faster one wins | "Race two requests" in the Blood README, run on 0.0.28 |
| What comes in the box, and SQLite written in Blood | "Batteries included" in the Blood README |
| No package from anybody else on the server | `wallet/package.blood`: every `Dep` has `source: .Blood` |
| The second window, the retry, the browser rules, the assistant | `docs/ch13.md`, `docs/ch12.md`, `docs/ch15.md`, `docs/ch14.md` |
| Not for production | The warning in the Blood README |
