# Alvarez Family Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/vnz347/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/vnz347/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget site for the [make.fun best-household-budget-site-20261126-1457 bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

The Alvarez family — two adults, two kids — tracks its money here: a
dashboard with income, spending and savings rate, a transaction ledger you
can add to and delete from, per-category budgets with progress bars,
savings goals, bill reminders, and three calculators (50/30/20,
emergency fund, debt payoff). All figures are the family's own November
2026 records; U.S. averages come from the Bureau of Labor Statistics,
Consumer Expenditure Survey 2023.

## Run it

Serve `app/` with any static server (`node serve.ts`, then open
http://localhost:8080) and use it in a desktop or phone browser. No network
needed — everything runs from local files, and changes are saved in the
browser's local storage.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
