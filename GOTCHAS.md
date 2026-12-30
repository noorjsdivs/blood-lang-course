# Gotchas

Things that surprised us in Blood 0.0.28, with the workaround for each.

## A failing property test shrinks only the first time

After a failure, plain `blood test` starts from the already shrunk input, so the `shrink:` line disappears.
`BLOOD_NO_VERDICT_CACHE=1` does not change that.

**Workaround:** `blood test d_property --seed 0` (from `spikes/`) shows the shrinking every time. Use it on camera.

## `explore` reports how many steps, but not which ones

A failed `Spec.explore` says "after 4 steps" and stops there.

**Workaround:** use `try_explore`, then pass the verdict to `spec.format_proof(...)`.
The state type needs `@derive(verify.Statechart)`. See `spikes/e_model/race_tests.blood`.

## `unloaded` paths start at the workspace root

In a member's `package.blood`, `unloaded: ["bad_literal.blood"]` fails with
"names files outside its package", although the file is next to the manifest.

**Workaround:** write the path from the workspace root: `a_refinement/bad_literal.blood`.

## A refined number cannot be printed directly

`"$a"` fails with "no impl of `std.Show`" when `a` is an `Amount`.

**Workaround:** pass it to a function that returns the plain `u64`, or write `impl std.Show`.

## `blood run` needs a name in a workspace

At the workspace root, plain `blood run` fails even when there is only one package.

**Workaround:** `blood run wallet.main`.

## A character literal is not a `Char`

`std.text.push_u64_pad_start(mut text, 5, 2, '0')` fails: `'0'` is a `u32`, but the function wants a `std.text.Char`.

**Workaround:** the compiler suggests `std.text.Char(x)`. We used a plain `if` in `taka` instead, which is easier to read.

## Example links in llms.txt are broken

The four we tried on blood-lang.org return 404. Upstream: https://github.com/anomalyco/blood/issues/12441

**Workaround:** read the repository at tag `v0.0.28`.

## Reported upstream, but not seen here

https://github.com/anomalyco/blood/issues/12450 says symlinks in `node_modules` make `blood check` fail.
A small test with one symlink in `web/node_modules` passed. Test again with a real `pnpm install` in ch10.

## `blood test` can pass while `main` does not compile

Tests check only the code they use. In chapter 2 all 8 tests passed while `main.blood` had a type error.

**Workaround:** always run `blood check` as well.

## A list of numbers in a `for` loop needs a type

`for paisa in [25050, 0]` fails with `untyped_literal`.

**Workaround:** name the list first: `let requests: Vec<u64> = [25050, 0]`.

## A refined type cannot be used in SQL

`sql"... $amount"` fails with "no impl of `sql.Param`" when `amount` is an `Amount`.

**Workaround:** copy it to a plain number first: `let paisa: u64 = amount`.

## `try` cannot turn two error types into one `Result`

`try f()` works when `f` has one error type. `send` has two: `TransferError` and `sql.Error`.
We found no documented way to catch "any `TransferError`" as one value.

**Workaround in chapter 4:** `try_send` names each variant, and `_ => ?` passes database errors on.

**Better, since chapter 5:** `StoreError` is a struct with one shape. Catch it first, and a last arm such as
`refusal => .Err(refusal)` then holds any `TransferError`.

## A shrunk property failure is only a list of numbers

`verify.property` reports `draws [1, 1, 0, 99]`, which is hard to read.

**Workaround:** call `t.show("transfer", "...")` in the test. The final example then prints your text after `trace:`.

## `http.serve` answers one request at a time

It runs on one thread, so requests to one server never overlap. A concurrency test against one server passes even
when the code has a double-spend bug.

**Workaround:** `tests/api.test.mjs` starts two servers on the same database.

## A bug in one request can stop the whole server

A runtime trap, such as `integer_overflow`, ends the server process (the `http` README says so).

**Workaround:** none in this project. We check sizes at the edge (`Amount`, `MAX_OPENING`) so our sums cannot overflow.

## SQLite cannot store the largest `u64` values

SQLite's integers are signed. `GET /accounts/18446744073709551615` answers 500 instead of 404. The server keeps running.

**Workaround:** none. No real account has such an id.

## `with_mutex` and `?`

`Shared.with_mutex` did not pass on an error with `?` in our code, although the concurrency guide says it forwards `fails`.

**Workaround:** return a `Result` from the closure and use `result?` outside it. See `wallet/store_fake_tests.blood`.

## `Map.get` fails instead of returning an `Option`

`if keys.get(k) is .Some(v)` does not compile: `get` raises `std.NotFound` when the key is missing.

**Workaround:** `if (try keys.get(k)) is .Ok(v)`. The brackets matter: without them, `v` is not bound.

## Next.js holds back Server-Sent Events

Two reasons: compression waits for more data, and the reply only starts when the first data arrives.

**Workaround:** `compress: false` in `web/next.config.ts`, and the server sends a `hello` event at once.

## `serve_exchange` needs services that we do not use

It asks for `http.WorkerLane` and `http.PipeLane`, even for a plain API.

**Workaround:** provide `http.WorkerLane.None` and `http.PipeLane.None`. See `wallet/server.blood`.

## Raw strings do not fill in `$name`

`r#"{"a":$x}"#` keeps the text `$x`. The compiler does not warn, and we only saw it as "invalid JSON" at run time.

**Workaround:** write the whole text out, as in `wallet/assistant.blood`.

## A `catch` arm for all errors cannot print them

When several error types can arrive, `e => print(e)` is refused.

**Workaround:** one arm for each type, and `_ => ?` to pass the others on.

## WebAssembly and older linkers

A normal build gives the linker LLVM 21 files. `wasm-ld` 19 stops with "Unknown attribute kind (102)".

**Workaround:** a newer `wasm-ld`, or build with `--dev`.

## `type X = other.X` is not allowed

`type` always needs a rule after `where`, so there are no plain aliases.

**Workaround:** write `rules.Amount` everywhere.
