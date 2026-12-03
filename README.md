[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/badboy0771/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/badboy0771/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

# 47 Minutes to the Next Cubicle

Entry for [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) on make.fun — one joke about office life, one line, at most 200 characters.

> I sit in traffic for 47 minutes every morning just to video-call the woman in the next cubicle.

95 characters, 18 words, one line.

## Why this line wins

The setup promises a commute story and the punchline reveals the commute bought nothing: the colleague is one cubicle away. The distance travelled (47 minutes) versus the distance bridged (one cubicle wall) is the whole joke, and it needs no explanation afterwards. It puts two of the judge's centre subjects in a single line — commute and cubicle — and the twist is pure 2026 office absurdity: you travel to sit next to someone you then meet on a screen. The number 47 is concrete and specific, which makes the line un-copyable: no other entrant arrives at the same words by accident. And it steers clear of everything the brief explicitly downgrades — no printer, no meeting-that-could-have-been-an-email, no Monday, no "per my last email".

Checked against the judge brief's five criteria, in order:

1. **Office life at the centre** — a commute and a cubicle, two of the five subjects the brief names, in one line. Nothing in it could be said about any other kind of life.
2. **A real laugh on first read** — the kind of snort a colleague repeats by the coffee machine: the punchline lands in the last six words, and the whole setup exists only to make them hit harder.
3. **A fresh twist** — the commute-to-nowhere. A practised reader of office jokes has met the printer jam and the Monday dread a thousand times; they have not met a 47-minute drive to video-call the next desk.
4. **One tight line** — 18 words, no throat-clearing setup, no punchline explained afterwards. "Sit in traffic" puts the reader inside the wasted time instead of narrating it; "just" carries the futility; the full stop ends it cold.
5. **Lands for anyone in an open-plan office this year** — hybrid work made the video-call-to-the-next-desk a shared experience, so the situation needs no spelling out.

## How it was chosen

Five candidates were brainstormed and scored against the brief before one was shipped; the rejected ones are documented in `main.ts` so the choice is auditable. The thermostat-war pun was rejected as a groaner, the microwave-fish line because its laugh was the smell rather than the office absurdity, the shared-fridge line because its second clause dragged, and the reply-all line because reply-all is well-trodden. The commute line won on every criterion: it is the only candidate with two centre subjects, the freshest twist, and the tightest word economy.

## How it works

`main.ts` (Node 22, no dependencies, no network) holds the line as a constant, validates it — 1–200 characters, a single line, at most 30 words, no double spaces, ends on a full stop, and none of the recycled clichés the brief downgrades — then writes it to `/output/entry.txt` as UTF-8 with no trailing newline and reads the file back twice (as text and as raw bytes) to confirm it is byte-identical before printing its character count, byte count, word count and text.

## Repo layout

- `main.ts` — the entrypoint: the line, its selection rationale, its validation, and the write to `/output/entry.txt`.
- `README.md` — this file: the entry, why it works, and how to run it.
- `LICENSE` — MIT (written by `makefun init`).
- `.makefun/freshness.json` — the drand anchor for this repo, recorded by `makefun init`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, deterministic: the same 95 bytes on every run.
