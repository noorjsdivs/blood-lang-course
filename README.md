# Blood Wallet

A mini "send money" wallet written in [Blood](https://blood-lang.org), built one chapter at a time for a video tutorial.

> **For learning only.** Everything runs on your own computer with fake money. There is no login, no real
> payment and no deployment. Blood is early pre-alpha, and its cryptography and TLS are unaudited.
> Do not use this code with real money.

## What you need

- macOS 15+ on Apple Silicon with Xcode Command Line Tools. Blood also supports Linux, but this project was only tested on macOS.
- Blood 0.0.28. The version is pinned in `workspace.blood`.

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

```bash
blood test
```

Add 3 demo users:

```bash
blood run wallet.seed.main
```

List the accounts, then send 250.50 taka (25050 paisa) from account 1 to account 2:

```bash
blood run wallet.main -- accounts
```

```bash
blood run wallet.main -- send 1 2 25050
```

Your data is saved in `wallet.db`. The first run downloads two Blood packages, so it needs the internet.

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

## Other files

- [FEASIBILITY.md](FEASIBILITY.md): small proofs that Blood can do what this project needs. The code is in `spikes/`.
- [GOTCHAS.md](GOTCHAS.md): Blood surprises and workarounds.
