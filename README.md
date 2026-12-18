# Gaur BD — গৌর / গয়াল Field Guide

Offline bilingual (EN/বাংলা) field guide to the gaur (*Bos gaurus*), the largest living wild cattle, and its genuinely uncertain status in Bangladesh.

**Live:** https://fahad3235.github.io/gaur-bd/
**Factory run:** #671 · 2026-12-18 (12:00 Asia/Dhaka slot)

## Problem

Most Bangla sources call the gaur গয়াল and imply it simply "lives in the Hill Tracts". The evidence is murkier: IUCN lists Bangladesh as extant but non-breeding (2008 assessment, text: probably extinct as a resident), while later camera traps recorded a few animals in the Chittagong Hill Tracts, mostly Bandarban. This guide separates what is known from what is not, and teaches readers not to confuse gaur, gayal/mithun, cow and buffalo.

## Features

1. **Guide** — 7 source-labelled fact cards (EN/বাংলা toggle), with the Bangladesh uncertainty stated up front.
2. **Compare** — gaur vs gayal/mithun (*Bos frontalis*, the domesticated form) vs cow vs buffalo, plus banteng and yak as comparison animals.
3. **Places & threats** — 10 searchable/filterable cards (Bandarban, Sangu–Matamuhari, Pablakhali, hunting, forest loss, CITES, camera traps).
4. **ID game** — 6 clue rounds: gaur / gayal / cow / buffalo.
5. **Size check** — shoulder-height classifier against the handbook adult range (165–220 cm), with honest overlap warnings.
6. **Sighting log** — validated date/place/kind/count entries in `localStorage` only; labelled as notes, not proof.
7. **Quiz** — 8 bilingual questions with instant scoring.

## Stack

Vanilla HTML/CSS/JS. No dependencies, no build step, no network calls, no tracking.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/gaur-bd.git
cd gaur-bd
# open index.html, or:
python3 -m http.server 8000
```

## Testing

```bash
node tests/run-tests.js   # 30/30 unit checks
node tests/smoke.mjs      # 28/28 headless-Chrome checks (1280px + 390px, 0 page errors, 0 network)
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

Static site — GitHub Pages from the `main` branch root works as-is; any static host will do.

## Limitations

- Bangladesh gaur status is uncertain and may change with new surveys; figures here are dated and source-labelled, not live data.
- The size check is an educational classifier, not an identification tool — size alone never identifies a species.
- Sighting-log entries are personal notes in one browser; they are not verified records and are never uploaded.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). Facts checked 2026-12-18 against the IUCN Red List assessment, CITES Appendix I listing, and *Handbook of the Mammals of the World* descriptive notes.
