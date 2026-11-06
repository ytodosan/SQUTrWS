# Development Strategy

How we build in this Creatio workspace. These rules apply to people and AI agents alike. Where this file
and a habit disagree, this file wins; to change a rule, change this file in a reviewed commit.

## 1. Tests first, always

**Always start by writing unit tests, then build the logic.** No production C# is written before a failing
test describes what it must do.

1. **Scaffold** the test project with clio if it doesn't exist yet (never by hand):
   ```bash
   clio unit-test --package SQUYacht
   ```
2. **Red:** write tests for the behaviour you're about to add or change: the happy path, edge cases
   (empty, null, boundary values) and the error results. Run them and watch them fail for the right reason.
3. **Green:** write the smallest amount of code that makes them pass.
4. **Refactor** with the tests green.
5. **Build and run everything** before you commit:
   ```bash
   dotnet build MainSolution.slnx -c dev-n8
   dotnet test tests/UnitTests.slnx -c dev-n8
   ```

For a bug fix, first write a test that reproduces the bug, then fix it.

What doesn't need a unit test: pure metadata (entity columns, page layout, lookups, data bindings). Check those
in the running app instead. Any logic in them (C# source schemas, web services, script tasks, page handlers
with branching) does need tests.

## 2. Design for testability

- Put business rules in small classes with no Creatio runtime dependency (or with it behind an interface),
  so they run in a unit test. Entity listeners, web services and processes stay thin and call those classes.
- **Never throw for expected business or validation outcomes.** Return error-as-value (e.g. `ErrorOr`) and let
  the thin entry point turn it into a UI message or HTTP response.
- No hard-coded GUIDs, limits or currencies in code. Use named constants for lookup ids and **system settings**
  for business values (like `SQUYachtMinPrice` / `SQUYachtMaxPrice`).

## 3. Put things in the right package

Check the package responsibility matrix before adding anything. Don't put work in `Custom`.

## 4. Deploying to the environment

Follow the "Deploying changes to Creatio" section in `AGENTS.md`, and check FSM mode first. In short:

- C# changed → build, then restart.
- Schema changed through clio MCP → run `pkg-to-file-system` (2fs) before you commit.
- Schema edited on disk → run `pkg-to-db` (2db).
- Commit your on-disk work **before** running 2fs: it deletes on-disk items the DB doesn't have.

## 5. Technical debt

Every shortcut you take or find gets a row in the technical debt register in the same commit. When you
touch code that has a debt item, fix it if it's cheap, or at least add tests around it.

## 6. Definition of done

- [ ] Unit tests written first, and they pass
- [ ] `dotnet build MainSolution.slnx -c dev-n8` passes
- [ ] Change is in the right package, per the responsibility matrix
- [ ] No new hard-coded ids or business values
- [ ] Deployed and checked on the environment (2fs/2db as needed)
- [ ] Technical debt register updated, if relevant
- [ ] Diary entry appended to `.codex/workspace-diary.md` for non-trivial work
- [ ] Committed with a clear message
