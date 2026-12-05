[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/bexjeh/bitcoin-closing-price-7-dec/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/bexjeh/bitcoin-closing-price-7-dec/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

# Bitcoin Closing Price on 7 December

Entry for the [make.fun bounty "Bitcoin Closing Price on 7 December"](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2): one exact Bitcoin price call for the Binance BTC/USDT daily close on 7 December 2026, plus one sentence of concrete reasoning.

## The call

> Bitcoin closes 7 December at $42,850 as the bounce off the $41,399 crash low stalls under $45,000 resistance while November's $6.2 billion of spot-ETF outflows keeps draining bids.

The call was made on 6 December 2026 from live market data: Bitcoin had crashed to $41,399 on 5 December (Reuters), bounced into the mid-$44,000s and stalled below the $45,000 level, with US spot Bitcoin ETFs recording $6.2 billion of net outflows in November and a further $314.4 million leaving on 1 December. The price follows from the mechanism: a fading bounce under resistance plus continuing ETF outflows drags the close back toward, but not through, the $42,000 flash-crash low.

## Run

```sh
node main.ts
```

`main.ts` (Node standard library only) writes the entry text to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## License

MIT — see [LICENSE](LICENSE).
