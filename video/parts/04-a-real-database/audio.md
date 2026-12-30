# A real database: narration

**Part 04** · **Tag:** ch04 · **Voice:** about 6:13 (1033 words) · **Follows:** Clear errors · **Leads into:** Effects and fakes

## Voice Studio brief

| Field | Value |
|---|---|
| Project | Blood Wallet from scratch: A real database |
| Voice | Noor – OrbitX clear |
| Style | Calm, exact teacher. Warm and unhurried |
| Target length | about 6 minutes |
| Audience | React and Type Script developers who have never seen Blood |
| Goal | The viewer has a wallet that survives a restart, and saves a transfer completely or not at all |
| Must mention | packages and what they may use, `blood pkg lock`, safe SQL values, one transaction for three writes, `provide`, a rollback test |
| Must NOT mention | AI tools, part numbers |

## What's on screen

| # | What | Mode | Notes |
|---:|---|---|---|
| 1 | The program run twice, the same balances each time | COMMAND |  |
| 2 | `wallet/package.blood` | GROWS | mark `caps` |
| 3 | `workspace.blood` | GROWS | mark `grants` |
| 4 | `blood pkg lock` | COMMAND | makes `package.lock` |
| 5 | `wallet/database.blood` | TYPE | mark `needs { sql.Db }`, then the two tables |
| 6 | `synchronous = FULL` | VISUAL | mark the line in `open_wallet` |
| 7 | `wallet/account.blood` | GROWS | `sql.Row` in the derive |
| 8 | `wallet/store.blood` | TYPE | mark `sql"..."` and `$name` |
| 9 | Three writes with a power cut after the first | VISUAL |  |
| 10 | `wallet/transfer.blood`, the function `send` | GROWS | mark `sql.tx_write` |
| 11 | `wallet/transfer.blood`, the function `try_send` | GROWS |  |
| 12 | `wallet/main.blood` | GROWS | mark `provide`, then `run` |
| 13 | `wallet/seed.blood` | TYPE |  |
| 14 | Put `$amount` straight into the SQL, `blood check` | COMMAND | no `sql.Param` for `Amount`. Undo it |
| 15 | `wallet/transfer_tests.blood` | GROWS | mark `sql.sqlite.Memory` and the test that drops a table |
| 16 | A Drizzle transaction from `docs/ch04.md` next to the Blood one | VISUAL |  |
| 17 | `blood test`, seed, `send 1 2 25050`, `accounts`, `history 1` | RUN | 11 tests, and the balance is still there |

## Narration

```text
Now run our program twice. The same thousand taka, both times. A wallet that forgets your money isn't much of a wallet. So in this part, it gets a real database. [pause]

We take S Q Lite. That's a whole database in one file. Nothing to install, no server to start, and it's on your phone already, in many of the apps you use.

For that we need two packages, one for S Q L in general, and one for S Q Lite. We add them to our package file. And look, next to each name there's a list called caps, short for capabilities. [pause]

That's what the package may touch. This one may use files, the clock, random numbers, and the terminal. It may not use the network. If the package tries, Blood refuses it.

Think about N P M for a second. Any package you install there can do whatever your program can do. Here, it has to ask. [pause]

The S Q Lite package uses another package inside, and we never named that one ourselves. So in the workspace file we allow it by hand. It's one extra line, and you see exactly who gets what.

Then one command in the terminal, blood, package, lock. Written P K G. It writes down the exact packages we use, and from now on everybody gets the same ones. Do this every time you add a package, or check will remind you. [pause]

Our database file makes two tables. Accounts, with a name and the paisa. And transfers, with who, to whom, how much, and when. It says create if not exists, so it's safe to run at every start.

And look at the function line. It needs a database. That's our word needs again.

You can't touch the database by accident. It's written on the door. [pause]

One line here is easy to miss. Synchronous is full. Normally, the last few changes can get lost if the power goes out at the wrong moment.

For notes, that's fine. For money, we'd rather wait a tiny bit longer, until the disk really has it. [pause]

Now the account learns something. We add one word to its derive list, row. With that, Blood knows how to turn a line from the table into an account. We don't write that code ourselves.

And here are our queries. Create an account, list them all, find one, and list the transfers of one account. The S Q L is just S Q L. You write it yourself, and you can read it.

But look at the letters in front of the quotes, s q l. That's not a normal text. The name isn't pasted into the command.

It travels separately, as a value. So if somebody calls themselves drop table, then that's simply a strange name, and nothing happens. [pause]

When we find one account, there might be none. So that's an option again, and two question marks turn nothing into account not found. You know that already.

Now think about one transfer. It's three writes. Take the money from one person. Give it to the other.

And write it in the history. What if the power goes out after the first one? [pause] Then the money is gone. Taken from one, and never given to the other.

That's what a transaction is for. Everything inside these braces is saved together, or not at all. If any of the three fails, the database goes back to how it was.

Above it, send does what it always did. Look for both, check the balance, work out the new numbers. Then come the three writes. [pause]

Remember how this looks. We read first, and then we start the transaction. It seems harmless. We'll come back to it. [pause]

Below that is a second function, called try send. There are two kinds of trouble here. Not enough money is normal, that happens every day.

A broken disk isn't. So the first kind comes back as a value, and only the second one still fails. That makes it easy for the caller to treat them differently. [pause]

Then main. It used to be a fixed demo, and now it takes commands. Accounts, create, send and history.

And there's a new word at the top, provide. Our functions say, I need a database. Provide is the answer.

Here it is, this file. Everything inside the braces can use it, and it's chosen in one place, right at the start of the program. [pause]

The seed file is a second small program. It gives us three people with some money, and if they're already there, it does nothing.

Here's one you'll run into. You put the amount straight into the S Q L. It doesn't compile, because the database knows numbers, and it has never heard of our amount type.

So we copy it into a plain number first. Going from amount to number is always safe. It's only the other way that needs a check. [pause]

The tests get a database too, but not the file. We provide one that lives in memory. Every test starts with a fresh one, and it's gone at the end.

And this test is my favorite. We throw away the transfers table, and then we send. So the first two writes work, and the third one fails.

Then we look at the balances. Nothing has changed. That's the transaction, doing its job. [pause]

In Type Script, with a library like Drizzle, this looks very similar. The difference is in what you can forget. Leave out an await there, and an error may get lost. Leave out the question mark here, and it doesn't compile. [pause]

Eleven tests are green. Now for real. We add the demo users, and we send two hundred and fifty fifty.

That program has ended. It's gone. [pause]

Then we start a new one and ask for the accounts. Seven hundred and forty nine fifty. It's still there. And the history knows when it happened. [pause 1.2s]

But look at our tests again. To check a simple rule about money, they start a whole database engine. And what if you want to test a full disk?

You can't really fill it up every time. For that, Blood has something lovely.
```

## Scene map

| Scene | First words | On screen |
|---|---|---|
| S01 · Where we are | "Now run our program twice" | 1 |
| S02 · Packages | "For that we need two" | 2 |
| S03 · A grant | "The S Q Lite package" | 3 |
| S04 · The lock file | "Then one command in the" | 4 |
| S05 · The tables | "Our database file makes two" | 5 |
| S06 · Really saved | "One line here is easy" | 6 |
| S07 · From row to struct | "Now the account learns something" | 7 |
| S08 · The queries | "And here are our queries" | 8 |
| S09 · Three writes | "Now think about one transfer" | 9 |
| S10 · The transaction | "That's what a transaction is" | 10 |
| S11 · A refusal is not a crash | "Below that is a second" | 11 |
| S12 · Main and provide | "Then main. It used to" | 12 |
| S13 · Demo users | "The seed file is a" | 13 |
| S14 · The mistake | "Here's one you'll run into" | 14 |
| S15 · Tests | "The tests get a database" | 15 |
| S16 · Next to TypeScript | "In Type Script, with a" | 16 |
| S17 · Run it | "Eleven tests are green. Now" | 17 |

## Facts behind every line

| Line in the narration | Backed by |
|---|---|
| What each package may use, and no network | `caps` in `wallet/package.blood`, "Packages must ask for access" in `docs/ch04.md` |
| The extra grant | `grants` in `workspace.blood` |
| `blood pkg lock` after adding a package, or check complains | Followed from the ch04 files without the lock file |
| Two tables, safe to create again | `wallet/database.blood` |
| The last commits can be lost by default | The comment in `open_wallet`, `wallet/database.blood` |
| Values are sent separately | The comment in `wallet/store.blood` |
| All three writes, or none | `sql.tx_write` in `wallet/transfer.blood` |
| An `Amount` cannot go straight into SQL | `trait_impl` in `docs/ch04.md` |
| A dropped table leaves the balances as they were | "if the history cannot be saved, no money moves" in `wallet/transfer_tests.blood` |
| Eleven tests, and 749.50 after a new start | The output in `docs/ch04.md` |
