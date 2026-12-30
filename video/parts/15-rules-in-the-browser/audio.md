# Rules in the browser: narration

**Part 15** · **Tag:** ch15 · **Voice:** about 4:34 (755 words) · **Follows:** The assistant · **Leads into:** More pages

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Rules in the browser |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 5 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer can move Blood code into its own package, compile it to Web Assembly, and call it from Type Script |
| Must mention | two copies of a rule drift apart, a package with no permissions, `@export`, one number for each answer, BigInt, the server still checks, the extra linker |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The rule in TypeScript next to the rule in Blood | VISUAL |  |
| 2 | One Blood file, with arrows to the server and to the browser | VISUAL |  |
| 3 | `rules/package.blood`, `workspace.blood`, `wallet/package.blood` | TYPE | mark `caps: []` |
| 4 | `rules/rules.blood`, the type and `can_pay` | TYPE |  |
| 5 | `rules/rules.blood`, the two exports | TYPE | mark `@export` and the three numbers |
| 6 | `rules/rules_tests.blood` | TYPE | mark the last assert |
| 7 | `wallet/amount.blood` becomes `wallet/limits.blood`. `rules.Amount` in `wallet/api.blood`, `wallet/main.blood`, `wallet/request.blood`, `wallet/request_sqlite.blood`, `wallet/store.blood`, `wallet/store_sqlite.blood`, `wallet/transfer.blood` and the tests `wallet/properties_tests.blood`, `wallet/request_tests.blood`, `wallet/store_fake_tests.blood` | GROWS | only the changed lines |
| 8 | `blood build rules --target wasm32-unknown-unknown --emit cdylib --dev -o web/public/rules.wasm` | COMMAND | Needs `wasm-ld`. See `docs/ch15.md` |
| 9 | `web/public/rules.wasm` | ASSET | 5401 bytes. Viewers without the linker copy this file |
| 10 | `web/lib/rules.ts` | TYPE | mark `BigInt` |
| 11 | `web/lib/use-rules.ts`, `web/lib/calc.ts`, `web/lib/calc.test.ts`, `web/components/send-form.tsx` | GROWS |  |
| 12 | Type 1000.01, then 25000.01 in Maya's form | RUN |  |
| 13 | Change the page's code in the browser, and the server still says no | VISUAL |  |
| 14 | `tests/rules.test.mjs` | TYPE |  |
| 15 | `blood test`, `node --test tests/*.test.mjs`, `pnpm --dir web test` | RUN | 30, 11 and 14 tests |

## Narration

```text
I have to admit something. A while ago I told you, never write a rule twice. And then, in the form, I did just that.

To show you what's left, the page compares the amount with the balance. In Type Script. That's a copy of a Blood rule. [pause]

And our copy is already wrong. It has never heard of the limit of twenty five thousand taka. So you type thirty thousand, the page is happy, and only after you press Send does the server say no. [pause]

We could copy that rule too. And next year, somebody changes one of them. Or, we take the Blood code itself, and run it in the browser. [pause]

That's possible with Web Assembly. It's a small, fast format that every modern browser understands. And Blood can write it, just like it writes a program for your Mac. Same code, other target.

For that, the rules move into a package of their own. And look at its permissions. The list is empty.

No files, no network, no clock. This package can do sums, and that's all. You couldn't hide anything bad in here if you tried. [pause]

And the wallet uses it like any other package. So we add one line there. It's our own package, in the same project, so there's nothing to lock.

You know what's inside. The maximum, and our type for an amount. It's the same code that we wrote near the beginning. There's one new function, can pay.

Is the balance at least as big as the amount? It's one line. But now it's the only place that says so. [pause]

Then comes the door for Java Script. The word export puts a function on the outside. And at this door, only plain numbers can pass. No enums, no text.

So we give back one number. Zero means fine. One means that it isn't a valid amount.

And two means, not enough money. It looks a bit old fashioned, but both sides can agree on it. [pause]

The tests move along with the rules, and there's one more. What if the amount is too big, and there isn't enough money either? Then the amount comes first, just like on the server. It's a small thing, but both sides should give you the same reason.

In the wallet, we now write rules, dot, amount. That's all that changes. And if we miss a place, Blood tells us, so this is quick work. [pause]

Now we compile it a second time, for the browser. For this, you need one extra tool, a linker for Web Assembly. If you don't have it, don't worry.

Take the finished file from the project, and go on. You only need to build it when you change a rule. [pause]

And this is it. About five kilobytes. That's smaller than most icons on a website.

In Type Script, we load that file, and give it proper types. And here's something to watch out for. Blood's numbers have sixty four bits, and a normal number in Java Script can't hold all of those.

So on the way in, we wrap them in a big int. And our three numbers become three words again. [pause]

And now the best part. We delete our own rule from the page. The form asks Blood.

Let's see. Maya has a thousand taka. I type one paisa more. One paisa too much, it says, and I haven't pressed anything.

Then twenty five thousand, and one paisa. That's more than one transfer can move. And now it knows. [pause]

But please don't make this mistake. The browser checks it now, so the server doesn't have to. [pause] No.

Anybody can change what runs in their own browser. It takes a minute.

The check on the page is there to be friendly. The check on the server is there to protect the money. You always need the second one. [pause]

And how do we know that both sides really agree? The file in the browser could be an old one. So we have a test that asks both of them the same questions, and the answers must be the same. If I forget to build it after a change, this test should catch me. [pause]

Thirty tests in Blood, eleven over the web, and fourteen on the page. All green. [pause]

So Blood is now on our server, in our terminal, next to our assistant, and in our browser. One language, and one set of rules. There's one thing left to do. We've built so much, and the page hardly shows it.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "I have to admit something" | 1 |
| S02 · One rule, two places | "We could copy that rule" | 2 |
| S03 · A tiny package | "For that, the rules move" | 3 |
| S04 · The rules move | "You know what's inside. The" | 4 |
| S05 · A door for JavaScript | "Then comes the door for" | 5 |
| S06 · Its tests | "The tests move along with" | 6 |
| S07 · The wallet uses it | "In the wallet, we now" | 7 |
| S08 · Build it | "Now we compile it a" | 8 |
| S09 · Five kilobytes | "And this is it. About" | 9 |
| S10 · Using it from TypeScript | "In Type Script, we load" | 10 |
| S11 · The copy is gone | "And now the best part" | 11 |
| S12 · Try it | "Let's see. Maya has a" | 12 |
| S13 · The mistake | "But please don't make this" | 13 |
| S14 · Do they agree | "And how do we know" | 14 |
| S15 · All green | "Thirty tests in Blood, eleven" | 15 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| The page had its own rule, and did not know the maximum | "The problem" in `docs/ch15.md` |
| A package without permissions | `caps: []` in `rules/package.blood` |
| `Amount`, `MAX_TRANSFER` and `can_pay` | `rules/rules.blood` |
| Zero, one and two | `check_send` in `rules/rules.blood` |
| The amount comes before the balance | The last assert in `rules/rules_tests.blood` |
| It needs `wasm-ld`, and the finished file is in the project | "Build it yourself" in `docs/ch15.md` |
| 5401 bytes | `web/public/rules.wasm` at ch15 |
| A `u64` becomes a BigInt | `web/lib/rules.ts`, "Compared with TypeScript" in `docs/ch15.md` |
| The server must still check | "A mistake beginners make" in `docs/ch15.md` |
| Both are asked the same questions | `tests/rules.test.mjs`. It catches a change that matters to the amounts it tries |
| 30, 11 and 14 tests | The output in `docs/ch15.md` |
