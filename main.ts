import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = [
  "You are a senior TypeScript engineer. Build [APP] on [STACK] in one pass.",
  "Non-negotiable: strict mode on; no `any`, no `as` casts, no @ts-ignore,",
  "no eslint-disable, no unused exports; every function fully typed; every",
  "error handled explicitly - no silent catch, no empty fallback, no TODO",
  "or placeholder code. Tests first: for each of [FEATURES], one unit test",
  "for the logic, one happy-path test and one failure test; implement only",
  "what the tests require. Verify before you call it shipped: run",
  "`npm run build`, then `npm run lint`, then `npm test` - all green with",
  "zero warnings. Fix the cause, never silence the gate. Prove it: paste",
  "the passing build, lint and test output, list every file changed, and",
  "give the single command that starts the app. If any gate fails, keep",
  "fixing until green; never ship red. Small app? Keep the gates, drop",
  "tests-first. Variant: append [CONSTRAINTS] for domain rules, or swap",
  "[STACK] for any framework - the gates never change.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
