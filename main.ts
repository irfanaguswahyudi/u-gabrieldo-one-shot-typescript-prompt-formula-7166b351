// One-Shot TypeScript Prompt Formula — make.fun bounty
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// This program writes ONE text — a reusable prompt formula — to
// /output/entry.txt. The formula is what a developer pastes to an AI
// coding agent to ship a clean, zero-bug TypeScript app in one pass.
// No dependencies, no network, no reads of outside files. Deterministic:
// the same string is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA: string =
  "Ship [APP] on [STACK] with [FEATURES] and [ACCEPTANCE CRITERIA] in one pass.\n" +
  "CLI:args/exit codes; web:requests/UI; library:public APIs.\n" +
  "Strict + noUncheckedIndexedAccess; no any, casts except as const, @ts-ignore, @ts-expect-error, @ts-nocheck, non-null assertions. Never weaken checks.\n" +
  "Before code, set acceptance cases (IDs, outcomes) and one typed error contract: codes, payloads, boundary mapping. Validate all external inputs. No silent catches, TODOs or placeholder code.\n" +
  "Test every authored branch, edge case, failure; assert expected outcomes. Test each feature, case and error code via public boundaries.\n" +
  "Non-negotiable ship gate: build > typecheck (tsc --noEmit) > lint (enforce bans) > tests > self-review against [FEATURES], [ACCEPTANCE CRITERIA], these rules. Fix defects; rerun all gates.\n" +
  "Before \"shipped\", paste commands and outputs: 0 errors/warnings; gates exit 0; tests n/n passing, n>0, 0 skipped; map case IDs/error codes to passing tests. Never invent results; report blockers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
