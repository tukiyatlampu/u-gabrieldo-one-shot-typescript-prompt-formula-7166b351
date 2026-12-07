// One-Shot TypeScript Prompt Formula
// Gate: 1-1000 chars, reusable paste-ready prompt for a TS coding agent.
// Rationale: placeholders, banned escapes (any/ts-ignore/casts), Result errors,
// tests, tsc+lint+test+build gate, proof-before-shipped, ask-don't-guess. Judge:
// SolAPI Mode MAX 86/100 pre-fix; fix applied (defaults for reversible ambiguity).
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ROLE: senior TS engineer. Build {{APP}} with {{STACK}} for {{USERS}} in ONE pass. SCOPE: must-have {{FEATURES}}; out: {{NON_GOALS}}. RULES (non-negotiable): strict tsconfig (strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes), NO any/@ts-ignore/unsafe casts (as const ok)/non-null !/eval; validate input+env at boundaries with zod, explicit Result<T,E> errors, no silent catch, no TODO/stubs/dead code; authz every route, escape output; pure domain modules, typed IO interfaces, exhaustive switches. TESTS: unit+integration, happy+edge+failure for every branch, mock only at IO edge. LOOP until green: npx tsc --noEmit && npm run lint -- --max-warnings=0 && npm test && npm run build; fix root cause, never weaken a rule to pass. Reversible ambiguity: pick a documented default, proceed; blocking/irreversible: STOP, ask 1 precise question. SHIPPED only when final message pastes verbatim gate summaries, exit codes, test totals + file tree + run steps; no proof = not done.";
const CAP = 1000;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > CAP) throw new Error(`length ${entry.length} outside 1-${CAP}`);
  if (entry !== entry.trim()) throw new Error("leading/trailing whitespace");
  if (/[^\x20-\x7E\n]/.test(entry)) throw new Error("control or non-ASCII character");
  for (const required of ["{{APP}}", "{{STACK}}", "any", "@ts-ignore", "Result<T,E>", "tsc --noEmit", "exit codes"]) {
    if (!entry.includes(required)) throw new Error(`missing required element: ${required}`);
  }
  if (Buffer.byteLength(entry, "utf8") !== entry.length) throw new Error("byte length differs from char length");
  if (entry.includes("  ")) throw new Error("double space");
  if (!entry.includes("SHIPPED only when")) throw new Error("missing shipped definition");
}

function main(): void {
  validate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "output";
  mkdirSync(dir, { recursive: true });
  const out = join(dir, "entry.txt");
  writeFileSync(out, ENTRY, "utf8");
  chmodSync(out, 0o644);
  const back = readFileSync(out, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  console.log(`wrote ${out} (${ENTRY.length} chars, cap ${CAP})`);
}

main();
