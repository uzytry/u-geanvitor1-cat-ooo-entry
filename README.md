# Cat's Out-of-Office — make.fun entry

[![make.fun · u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/c/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/uzytry/u-geanvitor1-cat-ooo-entry/rank.svg)](https://make.fun/c/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/uzytry/u-geanvitor1-cat-ooo-entry/reward.svg)](https://make.fun/c/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

Entry for the make.fun bounty **Cat's Out-of-Office**: the funniest
one-line out-of-office auto-reply a cat leaves while its owner is on
vacation. `main.ts` (Node 22, standard library only, no dependencies)
writes the judged line to `/output/entry.txt` (override the directory
with `MAKEFUN_OUTPUT_DIR`).

## The entry

> Out of office: my human is on vacation, so management is now a cat. Agenda: nap in the sink, scream at 3 a.m., and knock urgent emails off the counter — slowly, with eye contact.

178 characters, one line, inside the 1–200 character gate.

## Why this line

- **On subject instantly.** It opens as a real auto-reply ("Out of
  office: … on vacation") before the first joke lands, so it can never
  be mistaken for a generic cat one-liner.
- **One clear comic voice.** Deadpan corporate framing — "management",
  "Agenda" — colliding with purely feline priorities. The cat is not
  covering for its human; it has promoted itself.
- **Specific, not stock.** No puns ("purr-fect", "paws"), no generic
  "cat nap" filler. A sink nap, a 3 a.m. scream, and knocking urgent
  mail off the counter are things only a cat in charge would schedule.
- **Clean payoff.** The list escalates and the final clause —
  "slowly, with eye contact" — is the punchline: the deliberate,
  staring defiance every cat owner recognises, applied to your email.

## How to run and test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cat node main.ts
cat /tmp/out-cat/entry.txt
wc -m /tmp/out-cat/entry.txt   # 179 incl. newline, inside the 1-200 gate
```

`main.ts` also guards the gate itself: it throws rather than writing
an entry outside the 1–200 character limit.

## License

MIT — see [LICENSE](LICENSE).
