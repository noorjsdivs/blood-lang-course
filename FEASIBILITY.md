# Phase 0: can Blood do what the tutorial needs?

Tested on 2026-12-30 with macOS 27.3, Apple M4, Apple Clang 21.0.0 and
`blood 0.0.28 (#43475fb3, store vintage #b6a0044a)`.
The version is pinned by `toolchain: "0.0.28"` in `spikes/workspace.blood`.

| Spike | Status |
|---|---|
| a. Refinement type rejects a bad value | works |
| b. SQLite file survives a restart | works |
| c. HTTP server on a real port answers curl | works |
| d. Property test fails, then shrinks | works |
| e. Model check finds a planted bug | works |

The spikes are their own workspace, so their planned failures do not affect the wallet's tests.
Put Blood on your PATH:

```bash
export PATH="$HOME/.blood/bin:$PATH"
```

Run every command from the `spikes` folder:

```bash
cd spikes
```

`[exit N]` was added by the capture script. Everything else is real output.
Spikes d and e exit with 1 on purpose: finding the bug is the result we want.

## a. Refinement type

**Status: works**

`Amount` allows 1 to 2,500,000 paisa. A bad literal does not compile. A number that arrives at run time goes through `Amount.check`, which returns an `Option`.

```text
$ blood test a_refinement
ok listed=0 picked=2 executed=2 passed=2 failed=0 skipped=0 refused=0
[exit 0]
$ blood run a_refinement.main -- 500
accepted 500 paisa
[exit 0]
$ blood run a_refinement.main -- 0
rejected 0 paisa
[exit 0]
$ blood run a_refinement.main -- 2500001
rejected 2500001 paisa
[exit 0]
$ blood run a_refinement/bad_literal.blood
[check] rejected contract_violation_static: this value is always below 1, and the type's `where` rule allows nothing below that: pass a larger value, or change the rule (a_bad.main) at a_refinement/bad_literal.blood:8:21 (expr 1)
 --> a_refinement/bad_literal.blood:8:21
  |
8 |     let a: Amount = 0 // the compiler refuses this line
error: 1 definition(s) refused
[exit 1]
```

## b. SQLite file

**Status: works**

`sql.sqlite` is the `sql` adapter over `bsqlite`. `write` and `read` are two separate processes. The macOS `sqlite3` tool then reads the same file.

```text
$ blood build b_sqlite.main -o bin/b_sqlite
ok: built b_sqlite.main -> bin/b_sqlite
[exit 0]
$ ./bin/b_sqlite write
wrote 1 row
[exit 0]
$ ./bin/b_sqlite read
read back rahim = 50000 paisa
[exit 0]
$ sqlite3 spike.db 'select * from accounts; pragma integrity_check;'
rahim|50000
ok
[exit 0]
```

Not tested: power loss. The docs say `Open` can lose the last few commits then, unless `synchronous = FULL` is set.

## c. HTTP server

**Status: works**

Built with `@derive(http.Api)`, listening on 127.0.0.1:8099. A missing account is a typed `std.NotFound`, which becomes a 404.

```text
$ blood build c_http.main -o bin/c_http
ok: built c_http.main -> bin/c_http
[exit 0]
$ ./bin/c_http &
$ curl -sS -i http://127.0.0.1:8099/balance/1
HTTP/1.1 200 OK
Date: Wed, 30 Dec 2026 10:09:36 GMT
Content-Type: application/json
Content-Length: 22

{"id":1,"paisa":50000}
[exit 0]
$ curl -sS -i http://127.0.0.1:8099/balance/2
HTTP/1.1 404 Not Found
Date: Wed, 30 Dec 2026 10:09:36 GMT
Content-Type: application/problem+json
Content-Length: 34

{"title":"Not Found","status":404}
[exit 0]
```

Stop the server afterwards with `kill %1`. Not tested: many requests at once.

## d. Property test

**Status: works**

The planted bug is a fee that rounds down to 0. Blood finds a failure at 535 and shrinks it to 1.

```text
$ blood test d_property --seed 0
query-v2 test scope=declarations
d_property.every transfer pays a fee (depth 0, Direct) vm
  fail cases=1 seed=0: assertion_failed: 0 < 1
  original: bt1_36_d_property.every transfer pays a fee_0_535
  shrink: 14/192 probes
  reduced: bt1_36_d_property.every transfer pays a fee_0_1
  rerun: blood test --replay 'bt1_36_d_property.every transfer pays a fee_0_1' --engine vm
  stack:
  d_property:d_property.every transfer pays a fee
    local0 = 0
    local1 = {14 fields}
    local2 = 1
  entry.report
    idx = 0
    w0 = 0
    case0 a1 = {0 fields}
listed=0 picked=1 executed=1 passed=0 failed=1 skipped=0 refused=0
[exit 1]
```

## e. Model check

**Status: works**

Two workers each add 1 to a counter, reading and writing in separate steps. The checker finds the lost update and prints the steps. The one-step version is proved, so 1 test passes and 1 fails.

```text
$ blood test e_model
query-v2 test scope=reaching
e_model.planted bug: separate read and write (depth 0, Direct) native
  fail cases=1: blood failure: assert failed in e_model:e_model.prove (e_model/race_tests.blood:67)
FAIL counter counter custom:lost update: counter breaks counter custom:lost update after 4 steps
  0. [*] --> Start(counter=0, b=Start)
  1. Start(counter=0, b=Start) -- Act.StepA --> HasRead(saw=0, counter=0, b=Start)
  2. HasRead(saw=0, counter=0, b=Start) -- Act.StepB --> HasRead(saw=0, counter=0, b=HasRead(saw=0))
  3. HasRead(saw=0, counter=0, b=HasRead(saw=0)) -- Act.StepA --> Done(counter=1, b=HasRead(saw=0))
  4. Done(counter=1, b=HasRead(saw=0)) -- Act.StepB --> Done(counter=1, b=Done)


  rerun: blood test 'e_model.planted bug: separate read and write' --engine native
listed=0 picked=2 executed=2 passed=1 failed=1 skipped=0 refused=0
[exit 1]
```

This checks a small model, not the real application code.

## Not covered by Phase 0

- `sql.sqlite` and `http` working together in one program.
- How the HTTP server behaves under concurrent requests.
- The Next.js dashboard.
