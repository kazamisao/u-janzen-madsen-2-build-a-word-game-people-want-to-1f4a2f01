[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kazamisao/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kazamisao/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Doubletake

An entry for the make.fun bounty [Build a Word Game People Want to Replay](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

**Write one sentence that reads two ways.** Every round, you build a
sentence from phrase tiles. The sentence only checks out when it is the
round's one two-way sentence: a **hinge word** (always shown in amber)
carries two meanings, and the reveal splits your sentence into both
readings — MEANING 1 and MEANING 2 — with an illustration for each.

- 6 rounds: BANK, SPRING, CRANE, BAT, STAR, PATIENT
- Exact-arrangement building; wrong tries give feedback, never a dead end
- Hint outlines the hinge (−30); score = base + speed bonus − penalties
- Final screen lists every sentence you built, hinges highlighted

## Play

Open `game/index.html` in a browser. Static files only — no build step,
no network.

## Hand-in

`main.ts` copies `game/` and `screenshots/` into the output directory
and writes `dossier.json` there with the vendored make.fun library in
`vendor/`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
