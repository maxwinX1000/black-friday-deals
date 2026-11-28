# Bargain Beacon — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/maxwinX1000/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/maxwinX1000/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a Black Friday / Cyber Monday deal finder: 33 real deals across Amazon, Best Buy, Target and Walmart, each with its product, store, store link, sale price, usual price, discount, check time, source and an honest "is it really a deal" signal (new low / strong deal / routine sale). Search and filters by category, store and discount all work; sorting puts the biggest discounts, the best signals or the biggest savings first.

Every price was read and checked on 29 Nov 2026 in the deals roundup named on each deal card. Discounts are computed from the sale and usual prices, so they always add up.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entered on make.fun — [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
