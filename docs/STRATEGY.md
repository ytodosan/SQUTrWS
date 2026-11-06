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
- No hard-coded GUIDs, limits or currencies in code. Business values (like `SQUYachtMinPrice` /
  `SQUYachtMaxPrice`) and lookup record ids both come from **system settings** (see the rule below).

### Rule: record ids come from system settings, never from code

Any record id your logic depends on (a status, a type, a default owner…) is read at run time from a system
setting. A GUID literal ties the code to one environment's data: it breaks silently on any environment where
the record has a different id, and nobody can change it without a code change and a recompile. A named
constant has the same problem, so it doesn't count as a fix.

When you need a record id in C# or in a page handler:

1. **Create a system setting** of type *Lookup* that references the lookup's object, with the current record
   as its default value. Code it `<Prefix><Object><Purpose>`, e.g. `SQUYachtAfloatStatus`.
2. **Bind it to the owning package:** both `Data/SysSettings_<Code>` and `Data/SysSettingsValue_<Code>`.
   Without these bindings the setting exists only on your environment and the next one gets nothing.
3. **Read it in code:** `SysSettings.GetValue(userConnection, code, Guid.Empty)`, behind a small class that
   takes the reader as a delegate or interface so it runs in a unit test (example: `YachtAfloatStatusProvider`
   in `SQUYachtService`). Handle the empty value explicitly: return an error result, never use `Guid.Empty`
   in a query.
4. **Test** the resolver: the configured value is used, and an empty setting is handled.

**Enforced by SonarQube rule `SQU-HardcodedId`** (`tools/sonar/Find-HardcodedIds.ps1`, wired through
`sonar-project.properties`). Run it before you commit:

```bash
pwsh tools/sonar/Find-HardcodedIds.ps1 -FailOnIssues
```

It reports every GUID literal in package C# and page JavaScript, apart from generated code, package data and
designer element ids (`"id"` / `"uId"` in page schemas). The only allowed exception is a platform-fixed id
that is identical on every Creatio environment. Mark that line with a
`// sonar-allow-hardcoded-id: <reason>` comment, and expect it to be challenged in review.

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
- [ ] No new hard-coded ids or business values: `pwsh tools/sonar/Find-HardcodedIds.ps1 -FailOnIssues` passes
- [ ] Deployed and checked on the environment (2fs/2db as needed)
- [ ] Technical debt register updated, if relevant
- [ ] Diary entry appended to `.codex/workspace-diary.md` for non-trivial work
- [ ] Committed with a clear message
