# Test results — gaur-bd (factory run #671, 2026-12-18)

## Unit tests — `node tests/run-tests.js`

30/30 passed. Covers: 7 bilingual sourced facts, uncertainty wording, 6 compare animals, 10 topics + search/filter (EN + বাংলা), 6 ID clues, 8-question quiz scoring, shoulder-height size classes + invalid input, sighting-log validation (future date, bad kind, count range, missing place), Bangla digits.

## Headless-Chrome smoke — `node tests/smoke.mjs`

28/28 passed at 1280px and 390px: title, 7 tabs, 7 fact cards, no horizontal overflow, compare (6 cards), topics (10, search narrows to 1), size check, empty log rejected, valid log added, 24 quiz options, বাংলা toggle, 0 page errors, 0 network requests.

## Uniqueness check (before build)

- Ledger: stem `gaur` = 0 hits; `gayal` search on GitHub = 0.
- builds/: no `gaur-bd` directory before this run.
- GitHub: `user:fahad3235 gaur` = 0 repositories, `user:fahad3235 gayal` = 0.
- Run number claimed atomically via `mkdir claims/671` (669 cobra-bd and 670 chital-bd already claimed by the 10:00/11:00 slots).
