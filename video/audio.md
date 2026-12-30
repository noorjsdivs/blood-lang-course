# Blood Wallet from scratch: the course plan

**First goal: teach the Blood language.** The wallet is the reason to use it, and the website comes second.

**Channel:** ReactBD (YouTube @reactjsbd)
**Format:** a trailer and 16 parts, one part per chapter, joined into one video with a YouTube chapter for each part
**Voice:** Noor – OrbitX clear, about 184 words a minute

## The promise

A viewer who follows every part ends with the whole wallet on their own computer: a Blood server, a React dashboard, and a
transfer that cannot spend the same money twice. The money is fake, there is no login, and nothing is put online.

Every part ends with something to run, and exactly what should appear.

## Files in this folder

| File | What it is |
|---|---|
| `audio.md` | This plan |
| `STYLE.md` | How each part is written |
| `intro.md` | The intro for reading on camera, with the same words as the trailer |
| `parts/00-trailer/audio.md` | The trailer |
| `parts/NN-slug/audio.md` | One part: brief, screen list, narration, scenes and facts |
| `plan/build-order.md` | The files of each part, made from the git tags |
| `scripts/build-plan.mjs` | Makes `plan/build-order.md` |
| `scripts/check-narration.py` | Checks the scripts against `STYLE.md` |

**To make the voice:** paste a part's whole `audio.md` into Voice Studio. It reads only the narration block.

## Parts

| Part | Folder | What gets built | Tag | Script |
|---|---|---|---|---|
| 00 | `00-trailer` | Nothing yet: what Blood is, and why it is worth learning | ch16 | written, 6:12 |
| 01 | `01-your-first-transfer` | Two accounts and one transfer in the terminal | ch01 | written, 6:57 |
| 02 | `02-safe-amounts` | An amount that cannot be zero or too big | ch02 | written, 4:21 |
| 03 | `03-clear-errors` | A named reason for every refusal | ch03 | written, 5:07 |
| 04 | `04-a-real-database` | Accounts and transfers in SQLite | ch04 | written, 6:13 |
| 05 | `05-effects-and-fakes` | Tests without a real database or clock | ch05 | written, 5:27 |
| 06 | `06-random-histories` | Rules checked with hundreds of random transfers | ch06 | written, 4:35 |
| 07 | `07-the-double-spend` | The bug, found by the model checker | ch07 | written, 5:00 |
| 08 | `08-the-fix` | One step for reading and saving | ch08 | written, 5:27 |
| 09 | `09-the-api` | The wallet over HTTP | ch09 | written, 5:08 |
| 10 | `10-the-dashboard` | A Next.js dashboard | ch10 | written, 4:37 |
| 11 | `11-coins-and-themes` | 3D coins, animation, dark and light | ch11 | written, 3:45 |
| 12 | `12-safe-retries` | Press Send twice, pay once | ch12 | written, 4:52 |
| 13 | `13-live-updates` | Every open window hears about a transfer | ch13 | written, 5:14 |
| 14 | `14-the-assistant` | An AI that can ask, but cannot send | ch14 | written, 5:47 |
| 15 | `15-rules-in-the-browser` | The same Blood rules as WebAssembly | ch15 | written, 4:31 |
| 16 | `16-more-pages` | Activity, Accounts, Assistant, and the new homepage | ch16 | written, 5:05 |

All together about 88 minutes of voice, estimated at 184 words a minute. The finished video is longer, because typing
and running code needs its own time on screen.

## Where each Blood idea is explained

| Idea | Part |
|---|---|
| Files, structs, functions, `let`, `Option`, `mut`, `needs` and `fails` for the first time | 01 |
| Types with a rule (`where`), `check` | 02 |
| `enum`, `match`, `fail`, `?`, `??`, `try`, `@derive` | 03 |
| Packages and what they may touch, safe SQL, transactions, `provide` | 04 |
| `service`, `layer`, fakes, the test clock, ownership and `clone` | 05 |
| Property tests and shrinking | 06 |
| Model checking, `impl` | 07 |
| Tuples, one step for read and save, what a proof covers | 08 |
| `@derive(http.Api)` and JSON | 09 |
| Default parameters, `if x is .Some(k)` | 12 |
| Layers with a parameter and memory | 13 |
| A small service as a wall, errors inside errors | 14 |
| WebAssembly and `@export` | 15 |

**Not in the course:** writing your own generics and traits, running several tasks at once, native windows, PostgreSQL.
The last part says so, and points to `blood guide`.

## Pronunciation

| Write in the script | Shown in captions |
|---|---|
| React B D | ReactBD |
| Type Script | TypeScript |
| Next J S | Next.js |
| S Q Lite | SQLite |
| Web Assembly | WebAssembly |
| A P I · A I · H T T P · J S O N | API · AI · HTTP · JSON |
| P N P M | pnpm |
| three D | 3D |
| zero point zero point twenty eight | 0.0.28 |
| taka, paisa | taka, paisa. Listen to these two first: they are not in Voice Studio's tested names |

## Facts the narration may use

| Fact | Value | Where it comes from |
|---|---|---|
| Blood version | 0.0.28, early pre-alpha | `workspace.blood`, the Blood README |
| One file, 5 MB | `bin/wallet` at ch08: 4,946,627 bytes | `ls -l bin/wallet` |
| First check, then again | 2.6 s, then 0.04 s | `time blood check` twice at ch08, on this Mac |
| Random failure made small | 535 rows, then 1 | An example from the Blood README, run on 0.0.28 |
| Double payment before the fix | 36 of 40 tries | `docs/ch08.md`, run on this Mac. It depends on timing |
| Double payment after the fix | 0 of 40 tries | `docs/ch08.md` |
| Blood tests | 32 at the end. In ch07 one of 17 fails, on purpose | `blood test` at each tag |
| API tests and web tests | 12 and 17 at the end | `node --test tests/*.test.mjs`, `pnpm --dir web test` |
| Random histories | 200 for each of 2 rules | `wallet/properties_tests.blood` |
| The rules in the browser | 5.4 KB | `web/public/rules.wasm` |
| Biggest transfer | 25,000 taka | `rules/rules.blood` |

**The limit to always say:** the model check proves things about a small model of two transfers. It does not prove the whole app.

## Before recording

- **Run the race yourself,** so "on my Mac" is true when you say it. The commands are in `docs/ch07.md`.
- **Names:** chapters 1 to 12 use Rahim, Karima and Nadia. From chapter 13 the wallet has Maya, Leo, Zara, Adam and Nina.
- **Source code:** viewers can only use `git checkout ch01` after you put the tags online.
- **New packages:** `blood pkg lock` is needed after adding one (parts 04, 06, 09, 14). The chapter docs do not say so, the scripts do.
- **Fresh data:** for the last scenes of the trailer, Maya needs exactly 1,000 taka. Stop the API, move `wallet.db` and any `wallet.db-shm` and
  `wallet.db-wal` away, and add the demo users again.
