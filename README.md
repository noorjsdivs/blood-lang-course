<div align="center">

# 🩸 Blood Wallet: a full-stack app in the Blood programming language

**The source code of the free ReactBD course. Learn [Blood](https://blood-lang.org) by building one real project: a wallet with a SQLite database, an HTTP API, a React dashboard, WebAssembly and an AI assistant.**

[![Watch the full course on YouTube](https://img.shields.io/badge/Watch%20the%20full%20course-YouTube-ff0033?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/wHOxu4rz3fY)
[![Shop](https://img.shields.io/badge/ReactBD%20shop-Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/reactbd/extras)
[![Join the Discord](https://img.shields.io/badge/Questions%3F-Discord-5865f2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/emtX5zCUku)

![Blood 0.0.28](https://img.shields.io/badge/Blood-0.0.28-c8102e) ![Next.js 16](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs) ![React 19](https://img.shields.io/badge/React-19-149eca?logo=react) ![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript) ![SQLite](https://img.shields.io/badge/SQLite-003b57?logo=sqlite) ![WebAssembly](https://img.shields.io/badge/WebAssembly-654ff0?logo=webassembly&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-000?logo=threedotjs) [![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

<a href="https://youtu.be/wHOxu4rz3fY"><img src=".github/assets/video-thumbnail.jpg" alt="Watch the course: I Built a Full-Stack App in the New Blood Programming Language" width="100%" /></a>

<sub>▶️ Click the picture to watch. 1 hour 49 minutes, 16 parts, free.</sub>

</div>

> [!WARNING]
> **For learning only.** Everything runs on your own computer with fake money. There is no login, no real payment and no
> deployment. Blood is early pre-alpha, and its cryptography and TLS are unaudited. Do not use this code with real money.

## Contents

- [What you will build](#what-you-will-build)
- [What is Blood?](#what-is-blood)
- [Quick start](#quick-start)
- [Follow the course](#follow-the-course)
- [How it works](#how-it-works)
- [The API](#the-api)
- [Connect an AI assistant](#connect-an-ai-assistant)
- [Tests](#tests)
- [Problems and answers](#problems-and-answers)
- [Security](#security)
- [Links, shop and support](#links-shop-and-support)

## What you will build

| Dark | Light |
|---|---|
| ![Blood Wallet dashboard in the dark theme: balance, send form and 3D coins](.github/assets/wallet-dark.jpg) | ![The same dashboard in the light theme](.github/assets/wallet-light.jpg) |
| **Balance over time and history** | **The rules the compiler checks** |
| ![Balance chart and transfer history of one account](.github/assets/history.jpg) | ![A page that shows the real Blood code behind each rule](.github/assets/rules.jpg) |
| **Activity: every transfer, live** | **An AI assistant that has to ask** |
| ![Activity page with all transfers](.github/assets/activity.jpg) | ![Assistant page with a request to approve or decline](.github/assets/assistant.jpg) |

- **Money that cannot go wrong by a typo.** An amount is a type: more than 0, at most 25,000 taka. A bad value does not compile.
- **A real bug, found by a machine.** Two transfers at the same moment spend the same money twice. Blood's model checker finds it, and we fix it.
- **Safe retries.** Press Send twice, or lose the answer: the money moves once.
- **Live updates.** Every open window hears about a transfer.
- **The same rules in the browser.** The Blood code runs there too, as WebAssembly.
- **An AI assistant that can ask, but cannot send.** Only you can approve. The compiler makes sure of it.

## What is Blood?

[Blood](https://blood-lang.org) is a new systems programming language from Anomaly, the team behind OpenCode. It checks
memory safety like Rust, but there are no lifetimes to write. Refinement types, typed errors, effects, property tests and a
model checker are part of the language. This is what a rule looks like:

```rust
/// An amount that is safe to send: more than 0, up to the maximum.
pub type Amount = u64 where self > 0 && self <= MAX_TRANSFER

/// `needs` lists everything this function touches: the store and the clock, nothing else.
pub fn send(from: u64, to: u64, amount: rules.Amount, key: Option<str> = .None)
    needs { Store, std.sys.Clock } fails { TransferError, StoreError }
```

New to it? The first 17 minutes of [the video](https://youtu.be/wHOxu4rz3fY) compare Blood with Rust and teach the basics.

## Quick start

### 1. What you need

- **macOS 15 or newer on Apple Silicon** with the Xcode Command Line Tools (`xcode-select --install`). Blood also supports
  Linux, but this project was only tested on macOS.
- **Blood 0.0.28.** The version is pinned in `workspace.blood`, because Blood changes between releases.
- **[Node.js](https://nodejs.org) 24 or newer** and **[pnpm](https://pnpm.io)**, for the dashboard and the API tests.

Download the Blood installer:

```bash
curl -fsSL https://blood-lang.org/install.sh -o install.sh
```

Read `install.sh`, then run it:

```bash
sh install.sh --version 0.0.28
```

Add Blood to your PATH:

```bash
export PATH="$HOME/.blood/bin:$PATH"
```

### 2. Get the code

```bash
git clone https://github.com/noorjsdivs/blood-lang-course.git
```

```bash
cd blood-lang-course
```

### 3. Run it

You need two terminals, both in this folder. The first run downloads packages, so it needs the internet.

**Terminal 1: the API.** Add 5 demo users, then start it on port 8080:

```bash
blood run wallet.seed.main
```

```bash
blood run wallet.server.main
```

**Terminal 2: the dashboard.**

```bash
pnpm --dir web install
```

```bash
pnpm --dir web dev
```

Open <http://127.0.0.1:3000>. There are no keys to set and no `.env` file.

Your data is saved in `wallet.db`. To start again, stop the API, delete that file and add the demo users again.

### Without the browser

```bash
blood run wallet.main -- accounts
```

```bash
blood run wallet.main -- send 1 2 25050
```

Amounts are in paisa: 25050 is 250.50 taka. The app shows the taka sign (৳), and the video's thumbnail shows dollars.

## Follow the course

Every chapter has three things: a place in the video, a written guide, and a git tag with the code as it was at the end of
that chapter. To see the code of chapter 1:

```bash
git checkout ch01
```

To come back to the finished app:

```bash
git checkout main
```

| Tag | Read | Watch | What you learn |
|---|---|---|---|
| | | [0:00](https://youtu.be/wHOxu4rz3fY?t=0) | From Rust to Blood: a fair comparison |
| | | [7:02](https://youtu.be/wHOxu4rz3fY?t=422) | Blood basics |
| `ch01` | [Chapter 1](docs/ch01.md) | [17:12](https://youtu.be/wHOxu4rz3fY?t=1032) | Setup and a first transfer in the terminal |
| `ch02` | [Chapter 2](docs/ch02.md) | [24:43](https://youtu.be/wHOxu4rz3fY?t=1483) | Refinement types: a wrong amount does not compile |
| `ch03` | [Chapter 3](docs/ch03.md) | [29:45](https://youtu.be/wHOxu4rz3fY?t=1785) | Typed errors |
| `ch04` | [Chapter 4](docs/ch04.md) | [35:26](https://youtu.be/wHOxu4rz3fY?t=2126) | SQLite storage |
| `ch05` | [Chapter 5](docs/ch05.md) | [42:40](https://youtu.be/wHOxu4rz3fY?t=2560) | Effects, and fake services in tests |
| `ch06` | [Chapter 6](docs/ch06.md) | [48:44](https://youtu.be/wHOxu4rz3fY?t=2924) | Property tests with random histories |
| `ch07` | [Chapter 7](docs/ch07.md) | [53:57](https://youtu.be/wHOxu4rz3fY?t=3237) | **The free money bug**, found by the model checker |
| `ch08` | [Chapter 8](docs/ch08.md) | [59:33](https://youtu.be/wHOxu4rz3fY?t=3573) | The fix: the model check passes |
| `ch09` | [Chapter 9](docs/ch09.md) | [1:05:34](https://youtu.be/wHOxu4rz3fY?t=3934) | An HTTP API |
| `ch10` | [Chapter 10](docs/ch10.md) | [1:11:30](https://youtu.be/wHOxu4rz3fY?t=4290) | A React dashboard |
| `ch11` | [Chapter 11](docs/ch11.md) | [1:17:03](https://youtu.be/wHOxu4rz3fY?t=4623) | 3D coins, animation and themes |
| `ch12` | [Chapter 12](docs/ch12.md) | [1:21:24](https://youtu.be/wHOxu4rz3fY?t=4884) | Safe retries: press Send twice, pay once |
| `ch13` | [Chapter 13](docs/ch13.md) | [1:26:58](https://youtu.be/wHOxu4rz3fY?t=5218) | Live updates in every open window |
| `ch14` | [Chapter 14](docs/ch14.md) | [1:32:35](https://youtu.be/wHOxu4rz3fY?t=5555) | An AI assistant that can ask, but cannot send |
| `ch15` | [Chapter 15](docs/ch15.md) | [1:39:00](https://youtu.be/wHOxu4rz3fY?t=5940) | WebAssembly: the same rules in the browser |
| `ch16` | [Chapter 16](docs/ch16.md) | [1:44:03](https://youtu.be/wHOxu4rz3fY?t=6243) | More pages, and a homepage that explains itself |

Also useful: [GOTCHAS.md](GOTCHAS.md) has Blood surprises and workarounds, and [FEASIBILITY.md](FEASIBILITY.md) has five
small experiments (in `spikes/`) from before the project started.

## How it works

```mermaid
flowchart LR
  You([You]) --> Web["Dashboard<br/>Next.js + React"]
  AI(["AI assistant"]) -- MCP --> Desk["bin/assistant<br/>can only look and ask"]
  Web -- "HTTP + live events" --> API["API in Blood<br/>127.0.0.1:8080"]
  API --> DB[("SQLite<br/>wallet.db")]
  Desk --> DB
  Rules["rules/<br/>amounts in Blood"] --> API
  Rules -- WebAssembly --> Web
```

| Folder | What is in it |
|---|---|
| [`rules/`](rules) | The rules for an amount. Used by the server and, as WebAssembly, by the browser |
| [`wallet/`](wallet) | The wallet: transfers, SQLite, API, live updates, assistant, and their tests |
| [`web/`](web) | The dashboard: Next.js, React, Tailwind CSS and Three.js |
| [`tests/`](tests) | Tests that start the real programs and talk to them |
| [`docs/`](docs) | One guide for each chapter |
| [`spikes/`](spikes) | Five small experiments |

## The API

It listens on `127.0.0.1` only, so other computers cannot reach it.

| Request | What it does |
|---|---|
| `GET /accounts` | All accounts |
| `POST /accounts` | Opens an account: `{"name": "Sara", "paisa": 50000}` |
| `GET /accounts/{id}` | One account |
| `GET /accounts/{id}/transfers` | The transfers of one account |
| `GET /transfers` | All transfers, newest first |
| `POST /transfers` | Sends money: `{"from": 1, "to": 2, "paisa": 25050}`. With an `Idempotency-Key` header, a retry is safe |
| `GET /requests` | What the assistant is asking for now |
| `GET /requests/all` | Old requests too |
| `POST /requests/{id}` | Your yes or no |
| `GET /events` | Live updates (server-sent events) |

```bash
curl -s http://127.0.0.1:8080/transfers -H 'content-type: application/json' -d '{"from":1,"to":2,"paisa":25050}'
```

## Connect an AI assistant

Build the small program that the assistant talks to:

```bash
blood build wallet.assistant.main -o bin/assistant
```

Then start Claude Code in this folder. It finds [`.mcp.json`](.mcp.json) and asks if you trust the server. Say, for example:
"Look at the Blood Wallet and send Leo 250 taka from Maya for dinner." The request appears in the dashboard, and no money
moves until you press **Approve**. [Chapter 14](docs/ch14.md) explains why the assistant cannot get around that button, and
what this does not protect against.

## Tests

| Command | What it tests |
|---|---|
| `blood test` | The wallet: unit tests, property tests and the model check |
| `node --test tests/*.test.mjs` | The running API: many transfers at once, lost answers, live updates, the assistant, and the rules in the browser |
| `pnpm --dir web test` | The sums and amounts in the dashboard |

The second one needs three programs. Build them first:

```bash
blood build wallet.seed.main -o bin/seed
```

```bash
blood build wallet.server.main -o bin/server
```

```bash
blood build wallet.assistant.main -o bin/assistant
```

The model check proves that a small model of two transfers never spends money twice. It does not prove the whole app.
See [chapter 8](docs/ch08.md).

## Problems and answers

| Problem | Answer |
|---|---|
| `blood: command not found` | Run the `export PATH` line above again, or add it to `~/.zshrc` |
| The compiler version does not match | This project needs 0.0.28: run `sh install.sh --version 0.0.28` |
| The dashboard says "The wallet API is not answering" | Start the API in the other terminal, and check that port 8080 is free |
| The dashboard shows no accounts | Stop the API, run `blood run wallet.seed.main`, and start it again |
| `blood test` fails at tag `ch07` | That is the lesson: one test fails on purpose, and chapter 8 fixes it |
| Something else in Blood surprises you | Look in [GOTCHAS.md](GOTCHAS.md), then ask on [Discord](https://discord.gg/emtX5zCUku) |

## Security

- This repository has no passwords, keys or real data. The app needs none, and `wallet.db` stays on your computer.
- The API has no login. It is safe only because it listens on your own computer. Do not put it on the internet.
- Found a mistake? Please [open an issue](../../issues).

## Links, shop and support

If this course helped you, a ⭐ on this repository and a like on the video help other developers find it.

| | |
|---|---|
| 🎬 **This course** | [youtu.be/wHOxu4rz3fY](https://youtu.be/wHOxu4rz3fY) |
| 🔔 **More free courses** | [youtube.com/@reactjsBD](https://www.youtube.com/@reactjsBD?sub_confirmation=1) |
| 🛒 **Shop: complete projects with source code** | [buymeacoffee.com/reactbd/extras](https://buymeacoffee.com/reactbd/extras) |
| 🧸 **Turbo BabyMart: a complete e-commerce platform** | [buymeacoffee.com/reactbd/e/493505](https://buymeacoffee.com/reactbd/e/493505) |
| 💛 **Membership** | [buymeacoffee.com/reactbd/membership](https://buymeacoffee.com/reactbd/membership) |
| ☕ **Buy me a coffee** | [buymeacoffee.com/reactbd](https://buymeacoffee.com/reactbd) |
| 💬 **Questions and community** | [Discord](https://discord.gg/emtX5zCUku) |
| ✍️ **Articles** | [medium.com/@reactbd](https://medium.com/@reactbd) |
| 👋 **About Noor** | [noormohammad.reactbd.com](https://noormohammad.reactbd.com/) |

Blood Wallet itself is free. The shop has other ReactBD projects.

Learn more about Blood: [website](https://blood-lang.org) · [source code](https://github.com/anomalyco/blood) ·
[benchmarks](https://github.com/anomalyco/blood-benchmarks)

## License

[MIT](LICENSE) © 2026 Noor Mohammad. Blood is a project of Anomaly. This course is independent and not made by them.
