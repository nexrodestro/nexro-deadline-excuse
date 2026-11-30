# The Funniest Deadline Excuse

A make.fun entry: one line, at most 120 characters, the funniest excuse a
human gives for missing a deadline — and nothing else.

## The line

> The new security system locked me out of the office. It recognized
> everyone except the person who installed it: me.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. The output is
fully deterministic: a fixed string, no dates, no randomness, no environment
reads, so every run produces the exact same bytes.

Run it with Node 22.18+:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
