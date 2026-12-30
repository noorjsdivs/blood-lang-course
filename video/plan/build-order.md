# Build order

Made by `node video/scripts/build-plan.mjs` from the git tags. Do not edit it.
Inside a part, the order on screen is the one in that part's `audio.md`.

## Chapter 1: setup and first transfer in the terminal

| File | Mode | Lines |
|---|---|---:|
| `.gitignore` | TYPE | 9 |
| `wallet/account.blood` | TYPE | 17 |
| `wallet/main.blood` | TYPE | 26 |
| `wallet/package.blood` | TYPE | 5 |
| `wallet/transfer.blood` | TYPE | 15 |
| `wallet/transfer_tests.blood` | SHOW | 43 |
| `workspace.blood` | TYPE | 4 |

## Chapter 2: refinement types for amounts

| File | Mode | Lines |
|---|---|---:|
| `wallet/amount.blood` | TYPE | 8 |
| `wallet/amount_tests.blood` | TYPE | 14 |
| `wallet/main.blood` | GROWS | +13 −6 |
| `wallet/transfer.blood` | GROWS | +4 −4 |

## Chapter 3: typed errors

| File | Mode | Lines |
|---|---|---:|
| `wallet/account_tests.blood` | TYPE | 7 |
| `wallet/main.blood` | GROWS | +14 −8 |
| `wallet/transfer.blood` | GROWS | +14 −7 |
| `wallet/transfer_error.blood` | TYPE | 18 |
| `wallet/transfer_tests.blood` | GROWS | +19 −15 |

## Chapter 4: SQLite storage

| File | Mode | Lines |
|---|---|---:|
| `wallet/account.blood` | GROWS | +2 −1 |
| `wallet/database.blood` | TYPE | 28 |
| `wallet/main.blood` | GROWS | +41 −26 |
| `wallet/package.blood` | GROWS | +4 −0 |
| `wallet/seed.blood` | TYPE | 16 |
| `wallet/store.blood` | TYPE | 32 |
| `wallet/transfer.blood` | GROWS | +26 −14 |
| `wallet/transfer_tests.blood` | GROWS | +66 −28 |
| `workspace.blood` | GROWS | +3 −0 |

## Chapter 5: effects and fake services in tests

| File | Mode | Lines |
|---|---|---:|
| `wallet/database.blood` | GROWS | +1 −1 |
| `wallet/main.blood` | GROWS | +10 −9 |
| `wallet/seed.blood` | GROWS | +6 −6 |
| `wallet/store.blood` | GROWS | +14 −18 |
| `wallet/store_fake_tests.blood` | SHOW | 49 |
| `wallet/store_sqlite.blood` | TYPE | 31 |
| `wallet/store_tests.blood` | SHOW | 49 |
| `wallet/transfer.blood` | GROWS | +15 −19 |
| `wallet/transfer_tests.blood` | GROWS | +24 −28 |

## Chapter 06: property tests

| File | Mode | Lines |
|---|---|---:|
| `wallet/package.blood` | GROWS | +1 −0 |
| `wallet/properties_tests.blood` | SHOW | 70 |

## Chapter 07: the double-spend bug, found by the model checker

| File | Mode | Lines |
|---|---|---:|
| `.gitignore` | GROWS | +1 −0 |
| `wallet/double_spend_tests.blood` | SHOW | 89 |

## Chapter 08: the fix, and the check passes

| File | Mode | Lines |
|---|---|---:|
| `wallet/double_spend_tests.blood` | GROWS | +23 −12 |
| `wallet/store.blood` | GROWS | +3 −2 |
| `wallet/store_fake_tests.blood` | GROWS | +15 −6 |
| `wallet/store_sqlite.blood` | GROWS | +18 −5 |
| `wallet/store_tests.blood` | GROWS | +13 −7 |
| `wallet/transfer.blood` | GROWS | +10 −3 |

## Chapter 9: HTTP API

| File | Mode | Lines |
|---|---|---:|
| `tests/api.test.mjs` | SHOW | 127 |
| `wallet/account.blood` | GROWS | +1 −1 |
| `wallet/amount.blood` | GROWS | +3 −0 |
| `wallet/api.blood` | SHOW | 94 |
| `wallet/api_tests.blood` | TYPE | 27 |
| `wallet/package.blood` | GROWS | +1 −0 |
| `wallet/server.blood` | TYPE | 13 |
| `wallet/store.blood` | GROWS | +1 −1 |
| `workspace.blood` | GROWS | +4 −0 |

## Chapter 10: React dashboard

| File | Mode | Lines |
|---|---|---:|
| `.gitignore` | GROWS | +4 −0 |
| `web/app/globals.css` | TYPE | 31 |
| `web/app/layout.tsx` | TYPE | 20 |
| `web/app/page.tsx` | TYPE | 13 |
| `web/components/account-select.tsx` | SHOW | 57 |
| `web/components/balance-note.tsx` | TYPE | 40 |
| `web/components/dashboard.tsx` | SHOW | 68 |
| `web/components/rosette.tsx` | TYPE | 22 |
| `web/components/send-form.tsx` | SHOW | 74 |
| `web/components/transfer-list.tsx` | SHOW | 41 |
| `web/lib/api.ts` | SHOW | 41 |
| `web/lib/money.test.ts` | TYPE | 21 |
| `web/lib/money.ts` | TYPE | 19 |
| `web/next.config.ts` | TYPE | 11 |
| `web/package.json` | TYPE | 26 |
| `web/postcss.config.mjs` | TYPE | 1 |
| `web/tsconfig.json` | TYPE | 38 |

## Chapter 11: 3D coins, animation and themes

| File | Mode | Lines |
|---|---|---:|
| `web/app/globals.css` | GROWS | +75 −17 |
| `web/app/layout.tsx` | GROWS | +13 −1 |
| `web/app/page.tsx` | GROWS | +8 −4 |
| `web/components/account-select.tsx` | GROWS | +5 −4 |
| `web/components/balance-note.tsx` | DELETE | −40 |
| `web/components/coins/coin-stage.tsx` | TYPE | 33 |
| `web/components/coins/coin-texture.ts` | SHOW | 104 |
| `web/components/coins/coin.tsx` | SHOW | 170 |
| `web/components/coins/flying-coins.tsx` | SHOW | 41 |
| `web/components/coins/scene.tsx` | SHOW | 166 |
| `web/components/dashboard.tsx` | GROWS | +21 −14 |
| `web/components/rosette.tsx` | DELETE | −22 |
| `web/components/send-form.tsx` | GROWS | +38 −11 |
| `web/components/theme-toggle.tsx` | TYPE | 25 |
| `web/components/transfer-list.tsx` | GROWS | +1 −1 |
| `web/components/wallet-summary.tsx` | SHOW | 51 |
| `web/lib/calc.test.ts` | SHOW | 48 |
| `web/lib/calc.ts` | TYPE | 22 |
| `web/lib/money.ts` | GROWS | +5 −0 |
| `web/lib/motion.ts` | TYPE | 40 |
| `web/package.json` | GROWS | +4 −1 |

## Chapter 12: safe retries

| File | Mode | Lines |
|---|---|---:|
| `tests/api.test.mjs` | GROWS | +48 −2 |
| `wallet/api.blood` | GROWS | +12 −3 |
| `wallet/api_tests.blood` | GROWS | +1 −1 |
| `wallet/database.blood` | GROWS | +4 −0 |
| `wallet/retry_tests.blood` | SHOW | 52 |
| `wallet/store.blood` | GROWS | +2 −1 |
| `wallet/store_fake_tests.blood` | GROWS | +11 −6 |
| `wallet/store_sqlite.blood` | GROWS | +9 −1 |
| `wallet/store_tests.blood` | GROWS | +5 −3 |
| `wallet/transfer.blood` | GROWS | +11 −4 |
| `wallet/transfer_error.blood` | GROWS | +3 −0 |
| `web/components/send-form.tsx` | GROWS | +14 −4 |
| `web/lib/api.ts` | GROWS | +17 −6 |
| `web/lib/attempt.test.ts` | TYPE | 18 |
| `web/lib/attempt.ts` | TYPE | 11 |

## Chapter 13: live updates and five coins

| File | Mode | Lines |
|---|---|---:|
| `tests/api.test.mjs` | GROWS | +54 −8 |
| `wallet/double_spend_tests.blood` | GROWS | +16 −16 |
| `wallet/live.blood` | SHOW | 53 |
| `wallet/properties_tests.blood` | GROWS | +3 −3 |
| `wallet/seed.blood` | GROWS | +7 −5 |
| `wallet/server.blood` | GROWS | +13 −4 |
| `wallet/store.blood` | GROWS | +2 −0 |
| `wallet/store_fake_tests.blood` | GROWS | +4 −0 |
| `wallet/store_sqlite.blood` | GROWS | +4 −0 |
| `wallet/store_tests.blood` | GROWS | +9 −7 |
| `wallet/transfer_tests.blood` | GROWS | +2 −2 |
| `web/components/coins/coin.tsx` | GROWS | +74 −70 |
| `web/components/coins/ring.ts` | TYPE | 32 |
| `web/components/coins/scene.tsx` | GROWS | +23 −16 |
| `web/components/dashboard.tsx` | GROWS | +9 −1 |
| `web/components/send-form.tsx` | GROWS | +2 −3 |
| `web/lib/live.ts` | TYPE | 32 |
| `web/lib/ring.test.ts` | TYPE | 19 |
| `web/next.config.ts` | GROWS | +2 −0 |

## Chapter 14: an AI assistant that has to ask

| File | Mode | Lines |
|---|---|---:|
| `.mcp.json` | TYPE | 5 |
| `tests/api.test.mjs` | GROWS | +1 −70 |
| `tests/assistant.test.mjs` | SHOW | 108 |
| `tests/helpers.mjs` | SHOW | 74 |
| `wallet/api.blood` | GROWS | +38 −1 |
| `wallet/assistant.blood` | SHOW | 116 |
| `wallet/database.blood` | GROWS | +9 −0 |
| `wallet/desk.blood` | TYPE | 19 |
| `wallet/live.blood` | GROWS | +13 −4 |
| `wallet/package.blood` | GROWS | +2 −0 |
| `wallet/request.blood` | SHOW | 93 |
| `wallet/request_sqlite.blood` | TYPE | 20 |
| `wallet/request_tests.blood` | SHOW | 110 |
| `wallet/server.blood` | GROWS | +2 −2 |
| `wallet/transfer_tests.blood` | GROWS | +1 −1 |
| `web/app/page.tsx` | GROWS | +5 −5 |
| `web/components/dashboard.tsx` | GROWS | +27 −20 |
| `web/components/request-list.tsx` | SHOW | 62 |
| `web/components/site-footer.tsx` | TYPE | 26 |
| `web/components/theme-toggle.tsx` | GROWS | +24 −3 |
| `web/lib/api.ts` | GROWS | +13 −0 |
| `web/lib/live.ts` | GROWS | +9 −4 |

## Chapter 15: the same rules in the browser

| File | Mode | Lines |
|---|---|---:|
| `rules/package.blood` | TYPE | 6 |
| `rules/rules.blood` | TYPE | 26 |
| `rules/rules_tests.blood` | TYPE | 22 |
| `tests/rules.test.mjs` | TYPE | 23 |
| `wallet/amount.blood` | DELETE | −11 |
| `wallet/amount_tests.blood` | DELETE | −14 |
| `wallet/api.blood` | GROWS | +2 −2 |
| `wallet/limits.blood` | TYPE | 6 |
| `wallet/main.blood` | GROWS | +1 −1 |
| `wallet/package.blood` | GROWS | +1 −0 |
| `wallet/properties_tests.blood` | GROWS | +1 −1 |
| `wallet/request.blood` | GROWS | +4 −4 |
| `wallet/request_sqlite.blood` | GROWS | +1 −1 |
| `wallet/request_tests.blood` | GROWS | +1 −1 |
| `wallet/store.blood` | GROWS | +1 −1 |
| `wallet/store_fake_tests.blood` | GROWS | +2 −2 |
| `wallet/store_sqlite.blood` | GROWS | +2 −2 |
| `wallet/transfer.blood` | GROWS | +5 −5 |
| `web/components/send-form.tsx` | GROWS | +6 −3 |
| `web/lib/calc.test.ts` | GROWS | +15 −5 |
| `web/lib/calc.ts` | GROWS | +11 −4 |
| `web/lib/rules.ts` | TYPE | 27 |
| `web/lib/use-rules.ts` | TYPE | 14 |
| `web/public/rules.wasm` | ASSET |  |
| `workspace.blood` | GROWS | +1 −1 |

## Chapter 16: more pages and a homepage that explains itself

| File | Mode | Lines |
|---|---|---:|
| `tests/api.test.mjs` | GROWS | +10 −0 |
| `tests/assistant.test.mjs` | GROWS | +4 −0 |
| `wallet/api.blood` | GROWS | +18 −0 |
| `wallet/request.blood` | GROWS | +2 −0 |
| `wallet/request_sqlite.blood` | GROWS | +4 −0 |
| `wallet/request_tests.blood` | GROWS | +34 −0 |
| `web/app/accounts/page.tsx` | TYPE | 14 |
| `web/app/activity/page.tsx` | TYPE | 14 |
| `web/app/assistant/page.tsx` | TYPE | 14 |
| `web/app/globals.css` | GROWS | +44 −0 |
| `web/app/layout.tsx` | GROWS | +11 −2 |
| `web/app/not-found.tsx` | TYPE | 13 |
| `web/app/page.tsx` | GROWS | +5 −14 |
| `web/app/template.tsx` | TYPE | 6 |
| `web/components/accounts.tsx` | TYPE | 35 |
| `web/components/activity.tsx` | SHOW | 47 |
| `web/components/assistant.tsx` | SHOW | 74 |
| `web/components/balance-chart.tsx` | SHOW | 70 |
| `web/components/code-tour.tsx` | TYPE | 39 |
| `web/components/dashboard.tsx` | GROWS | +17 −17 |
| `web/components/money.tsx` | TYPE | 13 |
| `web/components/new-account-form.tsx` | SHOW | 58 |
| `web/components/page-state.tsx` | TYPE | 14 |
| `web/components/page-title.tsx` | TYPE | 8 |
| `web/components/request-list.tsx` | GROWS | +1 −1 |
| `web/components/site-header.tsx` | TYPE | 37 |
| `web/components/transfer-journey.tsx` | SHOW | 87 |
| `web/components/transfer-list.tsx` | GROWS | +16 −6 |
| `web/components/wallet-summary.tsx` | GROWS | +1 −13 |
| `web/lib/api.ts` | GROWS | +11 −0 |
| `web/lib/calc.test.ts` | GROWS | +9 −1 |
| `web/lib/calc.ts` | GROWS | +18 −1 |
| `web/lib/snippets.test.ts` | TYPE | 12 |
| `web/lib/snippets.ts` | SHOW | 60 |
| `web/lib/time.ts` | TYPE | 4 |
| `web/lib/use-live.ts` | TYPE | 29 |
