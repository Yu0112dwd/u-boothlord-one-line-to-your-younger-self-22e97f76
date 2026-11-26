# One Line to Your Younger Self

[![make.fun](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Rank](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/Yu0112dwd/u-boothlord-one-line-to-your-younger-self-22e97f76/rank.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Reward](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/Yu0112dwd/u-boothlord-one-line-to-your-younger-self-22e97f76/reward.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)

Entry for the [make.fun bounty "One Line to Your Younger Self"](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76) ($2 total, winner takes all).

## The line

> Stop rehearsing the apology for the science-fair volcano that never erupted — the judges forgot it by lunch.

One line, 108 characters — the line its writer would send back to their younger self. Not advice, but a concrete memory: a school science-fair volcano that never erupted, and an apology rehearsed for years that nobody ever asked for. The line ends on the turn: the judges forgot it by lunch.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It checks the line first — one line, non-blank, 1–200 characters — and exits loudly rather than writing an entry the gate would refuse. The output is fully deterministic: run it twice and the bytes are identical.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
