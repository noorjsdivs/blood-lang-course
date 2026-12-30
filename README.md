# Blood Wallet

A mini "send money" wallet written in [Blood](https://blood-lang.org), built one chapter at a time for a video tutorial.

> **For learning only.** Everything runs on your own computer with fake money. There is no login, no real
> payment and no deployment. Blood is early pre-alpha, and its cryptography and TLS are unaudited.
> Do not use this code with real money.

## What you need

- macOS 15+ on Apple Silicon with Xcode Command Line Tools. Blood also supports Linux, but this project was only tested on macOS.
- Blood 0.0.28. The version is pinned in `workspace.blood`.
- Node.js 24 and pnpm, for the dashboard and the API tests.

Install Blood:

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

## Run it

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

Open <http://127.0.0.1:3000>.

Your data is saved in `wallet.db`. To start again, stop the API, delete that file and add the demo users again.

You can also use the wallet without the browser:

```bash
blood run wallet.main -- accounts
```

```bash
blood run wallet.main -- send 1 2 25050
```

Amounts are in paisa: 25050 is 250.50 taka.

## Test it

| Command | What it tests |
|---|---|
| `blood test` | The wallet: unit tests, property tests and the model check |
| `node --test tests/*.test.mjs` | The running API: many transfers at once, lost answers, live updates, the AI assistant, and the rules in the browser. Build it first, see below |
| `pnpm --dir web test` | The sums and amounts in the dashboard |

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

## Chapters

Each chapter has a git tag. `git checkout ch01` shows the code as it was at the end of chapter 1.

| Tag | Topic |
|---|---|
| [ch01](docs/ch01.md) | Setup and first transfer in the terminal |
| [ch02](docs/ch02.md) | Refinement types for amounts |
| [ch03](docs/ch03.md) | Typed errors |
| [ch04](docs/ch04.md) | SQLite storage |
| [ch05](docs/ch05.md) | Effects and fake services in tests |
| [ch06](docs/ch06.md) | Property tests |
| [ch07](docs/ch07.md) | The double-spend bug, found by the model checker (one test fails on purpose) |
| [ch08](docs/ch08.md) | The fix: the model check passes |
| [ch09](docs/ch09.md) | HTTP API |
| [ch10](docs/ch10.md) | React dashboard |
| [ch11](docs/ch11.md) | 3D coins, animation and themes |
| [ch12](docs/ch12.md) | Safe retries: press Send twice, pay once |
| [ch13](docs/ch13.md) | Live updates in every open window, and five coins |
| [ch14](docs/ch14.md) | An AI assistant that can ask, but cannot send |
| [ch15](docs/ch15.md) | The same rules in the browser, with WebAssembly |
| [ch16](docs/ch16.md) | More pages, and a homepage that explains itself |

## Other files

- [FEASIBILITY.md](FEASIBILITY.md): small proofs that Blood can do what this project needs. The code is in `spikes/`.
- [GOTCHAS.md](GOTCHAS.md): Blood surprises and workarounds.
