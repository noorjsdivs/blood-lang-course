# Your first transfer: narration

**Part 01** · **Tag:** ch01 · **Voice:** about 6:57 (1165 words) · **Follows:** Trailer · **Leads into:** Safe amounts

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: Your first transfer |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 7 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer has Blood installed, can read a small Blood file, and has moved money between two accounts in the terminal |
| Must mention | the pinned version, whole paisa and no floats, structs, functions, `let`, `Option`, `mut` on both sides, five tests, what is still wrong |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | An empty folder and a terminal | VISUAL |  |
| 2 | The install steps from `README.md`, then `blood --version` and `blood guide` | COMMAND | Open `install.sh` for a moment before running it |
| 3 | `workspace.blood` | TYPE | mark `toolchain` |
| 4 | `wallet/package.blood` | TYPE | mark `entry` |
| 5 | `.gitignore` | TYPE |  |
| 6 | `0.1 + 0.2` in a browser console | COMMAND | shows 0.30000000000000004 |
| 7 | `wallet/account.blood`, the struct | TYPE | mark `namespace`, `pub`, `paisa: u64` |
| 8 | `wallet/account.blood`, the function `taka` | TYPE | mark `let`, `${whole}`, then the last line |
| 9 | `wallet/transfer.blood` | TYPE | mark `mut`, the two `let .Some` lines, `{ a => ... }`, the balance check |
| 10 | The TypeScript version from `docs/ch01.md` next to the Blood one | VISUAL | side by side |
| 11 | `wallet/main.blood` | TYPE | mark `needs`, `fails`, one `?`, then the two calls to `send` |
| 12 | `blood check`, then `blood run wallet.main` | RUN | 749.50 and 750.50 |
| 13 | Remove `mut` at the first call, `blood check`, then put it back | COMMAND | mark the hint in the error |
| 14 | `wallet/transfer_tests.blood` | SHOW | 2 pages |
| 15 | `blood test`, twice, then `blood lint` | RUN | `executed=5`, then `cached=5` |
| 16 | The three open problems as a short list | VISUAL |  |

## Narration

```text
So here's an empty folder. In a few minutes, two people will have a wallet, and one of them will have sent money to the other. No server yet, and no React. Just the terminal. [pause]

First we install Blood. Download the install script, open it, and read what it does before you run it. That's a good habit with any script from the internet.

Now look at the version. We all use zero point zero point twenty eight, because Blood is very young, and a newer one may not understand our code.

And there's a teacher in the box. Type blood, guide, and it explains the language right here in the terminal. There are also plugins for your editor, so you get colors and hints. [pause]

Our first file is the workspace file. It lists our packages. There's only one, the wallet. And it pins that version, so Blood knows which compiler this project was written for.

Then the wallet gets its own package file. It has a name, a version, and an entry, which is the function that runs first. Think of it as a very small package J S O N.

And the ignore file keeps the build output and the databases out of Git. [pause]

Before we write any money code, one question. How do we store five hundred taka and fifty paisa? [pause]

Here's what a browser says when you add zero point one and zero point two. It isn't zero point three. It's a tiny bit more. That's how numbers with a decimal point work in Java Script, and in most other languages too.

With money, a tiny bit more is a bug. So we never store taka with a decimal point. We count whole paisa, and we turn them into taka only when a person has to read them. [pause]

Now our first real Blood. The top line is the namespace. Every file that says namespace wallet belongs together, and they all see each other. So there are no imports between our own files.

Below it is a struct. That's a fixed set of fields, like an interface in Type Script, only it really exists when the program runs. An account has an I D, a name, and its paisa. And pub means that other packages may use it.

Look at the type of the paisa. The letter u and sixty four. The u stands for unsigned, so it's a whole number that can never be below zero.

If you take ten from five, the program stops. It doesn't quietly go on with minus five. [pause]

Next comes a small function that makes paisa readable. Fn starts a function, each parameter has a type after its name, and the arrow says what comes back. Here, that's text.

Let makes a variable. And inside a text, a dollar sign puts a value in, just like in Type Script, but with ordinary quotes.

The last line has no return. In Blood, the last value in a block is the answer. That's also true for an if, so this whole if is a value.

And it's there for one reason. Without the extra zero, five paisa would show up as half a taka. [pause]

Now the heart of it, the transfer. Send takes the list of accounts, who pays, who gets it, and how much. Vec is Blood's word for a list that can grow. It gives back true if the money moved, and false if it didn't.

First it looks for the sender. The part in curly braces is an arrow function. Take an account, and compare its I D.

And what comes back is an option. That's either some value, or none. There's no undefined that you might forget about. You have to open the option before you can use it. [pause]

This line does that. If there is a position, call it sender. Else, return false. We do the same for the receiver.

Then it checks the balance, before we change anything, and that order matters. If we took the money first and checked later, a refused transfer could leave a mess behind.

Only then do two lines move the money. Out of one account, and into the other. [pause]

Here's the same function in Type Script. It looks almost the same, with one big difference. In Type Script, any function can change an array you hand it, and you won't see that from the outside.

In Blood there's a small word for it, mut, short for mutable. The function has to say it, and so does the person who calls it. When you read the call, you know that this list will change. [pause]

Then the main file, to try it out. Two accounts, one with a thousand taka and one with five hundred. We send two hundred and fifty taka, fifty paisa. Then we try to send far too much.

Look at the first line of main. It has two more words. Needs says what this function touches outside itself. Here that's the terminal, because it prints.

And fails says what can go wrong. Even printing can fail. The question mark after each call means, if this goes wrong, stop here and hand the problem to whoever called me. You'll see that question mark everywhere. [pause]

Our send function has neither of those words. So without reading its code, you know that it can't print, open a file, or go online. We'll use that a lot later. [pause]

Let's run it. Check reads all the code and looks for mistakes, without running anything. Then run starts main.

The first transfer is done. The second one is refused. One account has seven hundred and forty nine taka, fifty paisa, the other has seven hundred and fifty, fifty. Nothing got lost on the way. [pause 1.2s]

Now a mistake you'll make too. I leave out that small word, mut, where we call send. [pause]

It doesn't compile. The message says which argument it is, and the hint tells us what to write. Read these hints.

They're often the whole answer. So I put it back, and we're fine. [pause]

And so it stays that way, we write tests. They sit in the same folder as the code, and each one has a sentence as its name. Assert means, this must be true.

Sending money moves it. The whole balance can be sent. Too much changes nothing, and neither does an account that doesn't exist. The last one checks our readable taka.

Five tests, and all five pass. Run them again, and look at the word cached. Nothing has changed, so Blood didn't run them a second time. And lint looks at our style, and finds nothing. [pause]

So, it works. But try to break it, and you'll find three holes. You can send zero.

You can send money to yourself. And when it's refused, all you get is false. Nobody tells you why. [pause]

We'll close the first hole now. And we'll do it in a way that makes a wrong amount impossible to pass in.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "So here's an empty folder" | 1 |
| S02 · Install | "First we install Blood. Download" | 2 |
| S03 · The project files | "Our first file is the" | 3, 4, 5 |
| S04 · Why whole paisa | "Before we write any money" | 6 |
| S05 · The account | "Now our first real Blood" | 7 |
| S06 · Making it readable | "Next comes a small function" | 8 |
| S07 · The transfer | "Now the heart of it" | 9 |
| S08 · Next to TypeScript | "Here's the same function in" | 10 |
| S09 · Try it out | "Then the main file, to" | 11 |
| S10 · Run it | "Let's run it. Check reads" | 12 |
| S11 · The mistake | "Now a mistake you'll make" | 13 |
| S12 · Tests | "And so it stays that" | 14, 15 |
| S13 · What is still wrong | "So, it works. But try" | 16 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| Read the install script before you run it | "What you need" in `README.md` |
| A guide in the terminal, and editor support | `blood guide`, "Tools" in the Blood README |
| One package, pinned version | `workspace.blood` |
| Name, version and entry | `wallet/package.blood` |
| 0.1 + 0.2 is a tiny bit more than 0.3 | Run in Node: 0.30000000000000004 |
| Files with the same namespace see each other | "Compared with TypeScript" in `docs/ch01.md` |
| A `u64` is never negative, and 5 - 10 stops the program | `docs/ch01.md`, `integer_overflow` |
| Five paisa would show up as half a taka | The comment and last line of `taka` in `wallet/account.blood` |
| Look up both people, check, then move | `send` in `wallet/transfer.blood` |
| `mut` in the function and at the call | `wallet/transfer.blood`, `wallet/main.blood` |
| `send` cannot print, open a file or go online | It has no `needs`. See `docs/ch01.md` |
| 749.50 and 750.50, and one refused | `blood run wallet.main`, followed from an empty folder |
| Without `mut` it does not compile, and there is a hint | `blood check` with the word removed |
| Five tests pass, then all five are cached | `blood test`, run twice |
| The three holes | "What is still wrong" in `docs/ch01.md` |
