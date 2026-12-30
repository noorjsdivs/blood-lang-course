# The dashboard: narration

**Part 10** · **Tag:** ch10 · **Voice:** about 4:37 (765 words) · **Follows:** The API · **Leads into:** Coins and themes

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: The dashboard |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer has a React page that uses the Blood server, and sees what the types on each side can and cannot promise |
| Must mention | Blood keeps the rules, one address for the browser, money read as text, a type in the browser is only a claim, an old answer must not win, stop the server and the money is still there |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | Blood on the left, React on the right, J S O N between them | VISUAL |  |
| 2 | `.gitignore`, `web/package.json`, `web/next.config.ts` | TYPE | mark `rewrites` |
| 3 | `web/tsconfig.json`, `web/postcss.config.mjs`, `web/app/globals.css`, `web/app/layout.tsx`, `web/app/page.tsx` | SHOW | one page each |
| 4 | `web/lib/api.ts` | SHOW | mark `body as T` |
| 5 | `web/lib/money.ts` | TYPE | mark the regular expression |
| 6 | `node -e 'console.log(1.15 * 100)'` | COMMAND | 114.99999999999999 |
| 7 | `web/lib/money.test.ts` | TYPE |  |
| 8 | `web/components/dashboard.tsx` | SHOW | mark `requests.current` |
| 9 | `web/components/send-form.tsx` | SHOW | mark the comment about the rules |
| 10 | `web/components/account-select.tsx`, `web/components/balance-note.tsx`, `web/components/rosette.tsx`, `web/components/transfer-list.tsx` | SHOW | one page each |
| 11 | The table "Compared with TypeScript" from `docs/ch10.md` | VISUAL |  |
| 12 | `pnpm --dir web install`, the API in one terminal, `pnpm --dir web dev` in another | RUN |  |
| 13 | Send 250.50, then 0, then more than the balance | RUN |  |
| 14 | Stop the API and reload. Start it again and reload | RUN |  |
| 15 | `pnpm --dir web test`, `pnpm --dir web typecheck` | RUN | 3 tests, no type errors |

## Narration

```text
So our Blood server is running, and nobody can see it. Now comes the part you know best, React. I'll go a bit faster here, because it's your home.

And I'll slow down where the two languages meet. That's where it gets interesting. [pause]

It's a small Next J S app, in its own folder. The most useful thing is in its settings. Everything that starts with A P I is passed on to our Blood server.

So the browser only knows one address. It never has to ask another server for permission, and we save ourselves all of that setup. [pause]

Then come the usual files. The types, Tailwind for the looks, the layout, and one page. There's nothing in there that you haven't seen before.

This file is the bridge. On top are two types, account and transfer. They look like our structs in Blood, and that's because I copied them by hand. [pause]

And here's the line I want you to see. Body, as T. We're saying, trust me, this is an account.

And nobody checks it. If somebody changes the struct in Blood tomorrow, Type Script won't notice. In a bigger project, you'd check it with a library, or create the types from the A P I. [pause]

The rest is about errors. Our Blood server sends a sentence with each one, so we just show it. And if there's no answer at all, we say that the wallet isn't answering.

Now, money again. A person types two hundred and fifty point five, and we need paisa. The easy way is to multiply by a hundred. [pause]

Watch this. One point one five, times a hundred. That's one hundred and fourteen point nine nine nine, and so on.

Not a whole number. Our server would refuse it, and it would be right.

So we don't do any math here. We read the digits as text. The part before the point, the part after it, and we put them together. [pause]

It gets a small test as well. One fifteen must be exactly one hundred and fifteen paisa. And abc, minus five, or three decimals are not an amount.

The dashboard loads the data and holds it. One account, together with its own transfers, so the page can never mix up two people.

And there's a small counter in here. Say you click on one wallet, and then quickly on another. Now two answers are on their way, and the old one might arrive last.

So we give each request a number, and only the newest one may change the page. It's the same kind of problem as our double payment, just without the money. [pause]

And here's the form. It checks if you typed something that looks like an amount. But it does not check the rules. No limit, no balance.

Blood does that, and we show its answer. If we wrote the rule here a second time, there'd be two of them. And one day, they'd say different things. [pause]

Then there's a dropdown for the accounts. Headless U I handles the keyboard and the screen readers for us. The balance looks like a small banknote. And below it is the history. [pause]

So let's put the two sides next to each other. In Blood, an amount can't be zero. Here, a number can be anything.

In Blood, we have to handle every error. Here, we only know that something was thrown.

That's not bad. It just tells you where to put the important rules. On the side that can keep them. [pause]

Now start it. Install the packages first. Then you need two terminals, one for the Blood server, and one for the page. And there it is, our wallet, in a browser. [pause]

Let's send two hundred and fifty fifty. Sent, and the balance goes down. Now zero. Send between one paisa and twenty five thousand taka, it says.

And more than we have, needs this much, but the balance is that much. Those sentences come from Blood. We wrote them way back in the terminal. [pause]

And now I stop the server, and reload. The wallet isn't answering, and it tells us so. I start it again, reload, and every paisa is where it was. That's our database, doing its quiet work. [pause]

And the tests are green, with no type errors. Notice one more thing. In this whole part, we didn't change a single line of Blood. The server didn't care that it got a new friend. [pause]

It works. It's also a little plain. So before we go back to the hard questions, let's have some fun with it.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "So our Blood server is" | 1 |
| S02 · One address | "It's a small Next J" | 2 |
| S03 · The frame | "Then come the usual files" | 3 |
| S04 · Talking to Blood | "This file is the bridge" | 4 |
| S05 · Reading money | "Now, money again. A person" | 5 |
| S06 · Why not multiply | "Watch this. One point one" | 6 |
| S07 · Its test | "It gets a small test" | 7 |
| S08 · Holding it together | "The dashboard loads the data" | 8 |
| S09 · The form | "And here's the form. It" | 9 |
| S10 · The rest of the page | "Then there's a dropdown for" | 10 |
| S11 · Two worlds | "So let's put the two" | 11 |
| S12 · Start it | "Now start it. Install the" | 12 |
| S13 · Use it | "Let's send two hundred and" | 13 |
| S14 · Pull the plug | "And now I stop the" | 14 |
| S15 · Tests | "And the tests are green" | 15 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| The Blood code did not change | `docs/ch10.md` |
| One address for the browser | `rewrites` in `web/next.config.ts` |
| `body as T` is a claim that nobody checks | "Compared with TypeScript" in `docs/ch10.md` |
| Errors carry a sentence, and no answer gets its own | `messageFrom` and `request` in `web/lib/api.ts` |
| 1.15 * 100 is 114.99999999999999 | "A mistake beginners make" in `docs/ch10.md` |
| The digits are read as text | `parseTaka` in `web/lib/money.ts` |
| Only the newest request may change the page | `requests` in `web/components/dashboard.tsx` |
| The form does not repeat the rules | The comment in `web/components/send-form.tsx` |
| The messages for 0, too much, and no server | "Try the errors" in `docs/ch10.md` |
| Three tests, no type errors | The output in `docs/ch10.md` |
