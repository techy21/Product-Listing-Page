New-Item -ItemType Directory -Force .claude/commands | Out-Null
$text = @'

---

description: Build one step from PLAN.md, check it, then wait for approval
argument-hint: "<number>"
disable-model-invocation: true

---

Build step $ARGUMENTS from PLAN.md.

1. If "$ARGUMENTS" is not one step number in PLAN.md, stop and ask me.
2. Run git status. If there are uncommitted changes, stop and tell me.
3. Read the Requirements and Decisions in PLAN.md. Then read only this step.
4. If this step lists tests, write them first. Run npm test and show me that they fail. Then write the code.
5. Build only this step. Do not start the next one.
6. Run these one at a time: npm run typecheck, npm run lint, npm test.
7. If one fails, fix the cause and run all three again. Never turn off a rule or change a test to make it pass.
8. Stop. Do not commit. Show me:
   - the files you changed, with one line for each
   - the result of each check, with the number of tests that passed
   - what I should check in the browser, from "Done when"
   - anything you are not sure about
9. If I ask for a change, make it, run all three checks again, and stop again.
10. Only when I type "approved", commit this step with a short clear message and push. Then stop.
    '@
    [System.IO.File]::WriteAllText((Join-Path $PWD '.claude/commands/build-step.md'), $text)
