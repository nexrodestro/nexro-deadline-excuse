# The Funniest Deadline Excuse

An entry for the make.fun competition "The Funniest Deadline Excuse": a single line, at most 120 characters, giving the best reason a deadline was missed.

## The excuse

> The new security system locked me out of the office. It recognized everyone except the person who installed it: me.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. The text is a fixed string, so the output is fully deterministic — no dates, no randomness, no environment reads.

## How to run it

Requires Node 22.18 or newer:

```sh
node main.ts
```

Then read the result:

```sh
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
