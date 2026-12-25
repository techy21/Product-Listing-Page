$text = @'
@AGENTS.md

# Project rules

## Project

- A mock Product Listing Page built with Next.js, React and TypeScript.
- Data comes from the Fake Store API. There is no real cart.
- PLAN.md is the source of truth. If the code and the plan disagree, stop and ask me.

## How we work

- Use one agent only. Never start subagents.
- Build one step at a time with /build-step.
- Never commit or push until I type "approved".
- Do not add features, files or packages that are not in PLAN.md. Ask first.
- If you are not sure, ask. Do not guess.
- Before you use a Next.js API, read its page in node_modules/next/dist/docs.

## Commands

- Type check: npm run typecheck
- Lint: npm run lint
- Tests: npm test
- I run "npm run dev" in my own window. Do not start or stop it.
- This is Windows. Run one command at a time.

## Tests

- Only for the riskiest logic. PLAN.md says which.
- Write the test first and watch it fail. Then write the code.
- Use node:test and node:assert/strict. Do not install a test package.
- Test files live in src/lib and end in .test.ts.
- In a test, import with the file ending, like "./grid-items.ts".
- A file that is tested may use "import type" with "@/". It must not import anything else with "@/", because Node cannot read that alias.
- Never change a test just to make it pass. Ask me first.

## Code rules

- Strict TypeScript. No "any". No "as" casts to hide an error. No ts-ignore.
- Server Components by default. Add "use client" only where state or browser APIs are needed.
- Keep cacheComponents on in next.config.ts.
- Small components with clear names. Put logic in pure functions in src/lib.
- Put settings in src/config, not inside components.
- Style with Tailwind. Keep it simple.
- Use semantic HTML, labels and alt text.
- Never put secrets in the code.
  '@
  [System.IO.File]::WriteAllText((Join-Path $PWD 'CLAUDE.md'), $text)
