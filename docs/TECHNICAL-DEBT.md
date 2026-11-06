# Technical Debt Register

Known shortcuts and gaps in this workspace. Add an item when you take a shortcut or find one, and move it to
**Resolved** (with the commit) when you fix it. Don't delete entries.

**Severity:** High = causes defects or blocks safe change · Medium = slows work or surprises people · Low = cosmetic.

## Open

| ID | Severity | Area | Debt | Proposed fix | Where |
|---|---|---|---|---|---|
| TD-01 | High | Tests | No unit tests at all; `tests/` holds only a placeholder, so nothing protects the price rules or the web service | Scaffold with `clio unit-test --package SQUYacht`, then cover `YachtEntityEventListener` and `YachtService` first (see the strategy doc) | `tests/` |
| TD-02 | High | Web service | `GetMaxPriceByDriveTypeId` calls `new Guid(driveTypeId)`, which throws `FormatException` on bad input, and it returns the magic value `-1` for empty input | Validate with `Guid.TryParse`; return an error-as-value result instead of `-1` | `packages/SQUYacht/Schemas/SQUYachtService/SQUYachtService.cs` |
| TD-04 | Medium | Web service | `GetExample` is a leftover demo endpoint exposed in production | Remove it, or move it to a training-only package | same file |
| TD-05 | Medium | Validation | The entity listener throws a generic `Exception` for an expected business rule, and the currency `EUR` is hard-coded in the message | Isolate the rule in a testable validator that returns error-as-value; the listener only maps the result to the UI message. Take the currency from settings | `packages/SQUYacht/Schemas/SQUYachtEvents/SQUYachtEvents.cs` |
| TD-06 | High | Deployment | `SysSettings_SQUYachtMaxPrice` bindings exist on disk but not in the SQUTr package DB; a `pkg-to-file-system` (2fs) deletes them | Load with `pkg-to-db` (2db), then confirm with 2fs that they survive | `packages/SQUYacht/Data/SysSettings*_SQUYachtMaxPrice` |
| TD-07 | Low | Package design | Site-wide branding (theme, logos, favicon, background) lives in the app package `SQUYacht` | Move to a dedicated `SQUBranding` package | `packages/SQUYacht/Files/themes`, `Data/SysSettingsValue_*Logo*` |
| TD-08 | Medium | Dependencies | `SQUYacht` depends on `SQUMain`, which is not in the workspace, so the dependency can't be reviewed or built locally | Add `SQUMain` to the workspace, or document its contents | `packages/SQUYacht/descriptor.json` |
| TD-09 | Low | Naming | Process `SQUYachtRental3Inserts` is named after its implementation, not its purpose | Rename to a business name (e.g. `SQUYachtGenerateRentals`) | `packages/SQUYacht/Schemas/SQUYachtRental3Inserts` |
| TD-10 | Medium | CI | The repo is on GitHub, but CI is defined only for GitLab (`.gitlab-ci.yml`) and Jenkins (`Jenkinsfile`), so nothing runs on push | Add a GitHub Actions workflow that builds and runs unit tests | repo root |
| TD-11 | Low | Docs | `AGENTS.md` links to `docs/angular-esproj-solution-integration.md`, which doesn't exist | Add the doc, or remove the link (only matters once there's an Angular project) | `AGENTS.md` |
| TD-12 | Low | Repo hygiene | No `.gitattributes`; Git warns about LF/CRLF changes on `.js` and `.md` files | Add `.gitattributes` with explicit `eol` rules | repo root |
| TD-13 | Medium | Tests | `YachtService.GetMaxPriceByDriveTypeId` itself has no unit test; only `YachtAfloatStatusProvider` is covered. The empty-setting path returns the magic `-1` (same as TD-02) | Cover the service with a mocked `Select` (`SetUpTestData`) once TD-02 replaces `-1` with an error result | `packages/SQUYacht/Schemas/SQUYachtService/SQUYachtService.cs` |
| TD-14 | Medium | CI | SonarQube rule `SQU-HardcodedId` is a script; no pipeline runs it or the scanner yet | Run `tools/sonar/Find-HardcodedIds.ps1 -FailOnIssues` and the scanner in the CI job from TD-10 | `tools/sonar/`, `sonar-project.properties` |

## Resolved

| ID | Resolved on | Commit | Note |
|---|---|---|---|
| TD-03 | 2026-11-06 | _this commit_ | "Afloat" status GUID moved to system setting `SQUYachtAfloatStatus` (bound in `SQUYacht`), read through `YachtAfloatStatusProvider`; SonarQube rule `SQU-HardcodedId` prevents new literals |
