[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/tukiyatlampu/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/tukiyatlampu/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

- Bounty: `u-gabrieldo-one-shot-typescript-prompt-formula-7166b351` ($2)
- Deadline: 9 Dec 2026, 07:05 WIB
- Entry fee: free (verified by coordinator, `no_entry_fee`)
- Gate: 1-1000 characters, reusable prompt formula for a TypeScript coding agent

## Entry (984 chars)

> ROLE: senior TS engineer. Build {{APP}} with {{STACK}} for {{USERS}} in ONE pass. SCOPE: must-have {{FEATURES}}; out: {{NON_GOALS}}. RULES (non-negotiable): strict tsconfig (strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes), NO any/@ts-ignore/unsafe casts (as const ok)/non-null !/eval; validate input+env at boundaries with zod, explicit Result<T,E> errors, no silent catch, no TODO/stubs/dead code; authz every route, escape output; pure domain modules, typed IO interfaces, exhaustive switches. TESTS: unit+integration, happy+edge+failure for every branch, mock only at IO edge. LOOP until green: npx tsc --noEmit && npm run lint -- --max-warnings=0 && npm test && npm run build; fix root cause, never weaken a rule to pass. Reversible ambiguity: pick a documented default, proceed; blocking/irreversible: STOP, ask 1 precise question. SHIPPED only when final message pastes verbatim gate summaries, exit codes, test totals + file tree + run steps; no proof = not done.

## Judge

SolAPI Mode MAX, senior-staff-engineer pass over 3 structure variants. Score: 86/100 for the winning variant (field: 86, 82, 76). Judge: best scope definition, concrete constraints, executable verification loop, explicit completion evidence; weakness was rigidity (any ambiguity stopping the one-shot, blanket cast ban), fixed with documented defaults for reversible ambiguity and an `as const` allowance.

## Checklist

- [x] Reusable placeholders (app, stack, users, features, non-goals)
- [x] Non-negotiable constraints: strict TS, no any/ts-ignore/casts, Result errors
- [x] Tests required; tsc + lint + test + build gate
- [x] Proof-before-shipped rule and ask-don't-guess stop rule
- [x] Within 1000-char cap, no trailing newline in `entry.txt`
- [x] `main.ts` (Node stdlib only) writes byte-identical `entry.txt`, chmod 0644
- [x] `.makefun/owner.json` present (58 bytes)

## Run

```sh
node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

GitHub push and make.fun submission are handled by the parent coordinator, not this package.
