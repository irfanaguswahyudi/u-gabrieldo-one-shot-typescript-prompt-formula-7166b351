# TEST_RESULTS.md — real run output

Date: 2026-12-08 ~13:20 WIB. Node v24.22.1 (grader runs Node 22.23.4; main.ts
uses only type-strippable syntax + node:fs, compatible with Node 22.18+).

## Determinism — two runs from clean copies (FINAL v4)

```
$ rm -rf /tmp/clean1 /tmp/clean2 && mkdir -p /tmp/clean1 /tmp/clean2
$ cp main.ts /tmp/clean1/ && cp main.ts /tmp/clean2/
$ rm -rf /output && (cd /tmp/clean1 && node main.ts)   # run1 exit=0
1cc3cec1115684ede7e8736007a2744665a9a46495ace5afe46ff43858d2fd2f  /output/entry.txt
$ rm -rf /output && (cd /tmp/clean2 && node main.ts)   # run2 exit=0
1cc3cec1115684ede7e8736007a2744665a9a46495ace5afe46ff43858d2fd2f  /output/entry.txt
$ cmp /tmp/entry1.txt /tmp/entry2.txt
BYTE-IDENTICAL
```

## Gate check (UTF-8, 1–1000 chars, not only whitespace)

```
chars: 998
bytes: 998
non-whitespace: true
gate<=1000: true
```

Gate: PASS — 998 chars is inside 1–1000 (2 chars of headroom); UTF-8;
non-blank. NOTE: char count and byte count are both 998 (no multibyte
chars in the final formula after the `→`/`>` swap).

## Version history (all verified the same way, 2 clean-copy runs each)

| Version | Chars | Bytes | sha256 (first 12) | Critique |
|---|---|---|---|---|
| v1 (design) | 828 | 836 | 1b76457573aa | R1 87/100 |
| v2 (R1 fixes) | 912 | 920 | 3ce7d2ea93e3 | R2 91/100 |
| v3 (R2 structural) | 969 | 983 | 070f92badb97 | R3 91/100 |
| v4 (R3 chain repair) | 998 | 998 | 1cc3cec11156 | R4 95/100 |

## Critique

Mode MAX strict-judge critique rounds (judge = published brief, pairwise vs
plausible strong rivals) — full prompts + raw replies in `prompts/`:
- R1 87/100 — lost to Rival A margin 1 (no integration test per feature, no
  error contract, thresholds implied). Fix: v2.
- R2 91/100 — beat Rival A margin 1, Rival B margin 2. Gap: acceptance
  contract missing (agent can verify its own interpretation). Fix: v3.
- R3 91/100 — beat upgraded Rival A' margin 1, B margin 3. Gap: chain
  incomplete — cases/contract could be fitted AFTER implementation. Fix: v4.
- R4 95/100 — chain closed (pre-code cases + contract → public-boundary
  tests → case-ID/error-code mapping). Beats A' margin 2, B margin 3.
  C1 19 / C2 19 / C3 19 / C4 20 / C5 18. (First R4 call returned a degenerate
  209-char preamble only; retried once, full reply received.)
- Biggest remaining risk (R4): mapped passing tests can assert too little of
  the promised behavior (e.g. error payloads / boundary mappings).
