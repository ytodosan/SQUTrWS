## 2026-11-03 - Git repository initialized and pushed
Context: Workspace (SQUYacht app) was not under version control.
Decision: `git init -b main`, kept the existing clio .gitignore; private GitHub repo ytodosan/SQUTrWS; repo-local identity uses GitHub noreply email.
Discovery: Packages are plain folders (not FSM junctions); `.application` (~244 MB), bin/obj and workspaceEnvironmentSettings.json are ignored.
Files: .gitignore, .codex/workspace-diary.md
Impact: Future work can be committed/pushed to origin/main.

## 2026-11-06 - Yacht price limits moved to system settings
Context: SQUYachtEvents listener had a hard-coded max price (100000, not 1M as remembered); min price setting existed but was only used client-side.
Decision: Created SysSettings `SQUYachtMaxPrice` (Float, 100000) on SQUTr via clio `create-sys-setting`; added local bindings SysSettings_/SysSettingsValue_SQUYachtMaxPrice mirroring the MinPrice ones with the env's real Ids. Listener reads both settings (0 = no limit) and rejects price above max / below min; new localizable string ValueIsTooSmall.
Discovery: SQUTr has FSM on, but this workspace is a separate copy (no junction) - the max-price bindings exist only on disk, not registered in SQUTr's package DB. User compiles/tests manually.
Files: packages/SQUYacht/Schemas/SQUYachtEvents/SQUYachtEvents.cs, packages/SQUYacht/Schemas/SQUYachtEvents/metadata.json, packages/SQUYacht/Resources/SQUYachtEvents.SourceCode/resource.en-US.xml, packages/SQUYacht/Data/SysSettings_SQUYachtMaxPrice/, packages/SQUYacht/Data/SysSettingsValue_SQUYachtMaxPrice/
Impact: Price limits are configurable without code changes.

## 2026-11-06 - SQU branding (theme, logos, favicon, background)
Context: Align SQUTr app look with https://www.squ.edu.om/ during live training demo.
Decision: Theme "Sultan Qaboos University" (id 5a1d0c3e-7b2f-4e8a-9c61-2f0b8d4e7a13): primary #3277ae (site blue), secondary #002147 (navy), accent #d1a227 (crest gold), headings PT Serif, body Roboto. Logos from site SQU-LOGO.png; white-text variant generated for dark top panel; site favicon (32x32 PNG); background-1.svg recolored with primary stops. All bound into package SQUYacht.
Discovery: FSM is ON for SQUTr; create-theme writes Files/themes/<id>/ directly. pkg-to-file-system deleted on-disk-only SysSettings_SQUYachtMaxPrice bindings (not in DB) - restored from git; push them with 2db or recreate the setting if needed.
Files: .branding/*, packages/SQUYacht/Files/themes/, packages/SQUYacht/Data/SysSettingsValue_*Logo*, SysImage_ShellBackground
Impact: Branding ships with SQUYacht package; source assets kept in .branding/.

## 2026-11-06 - Team docs: strategy, responsibility matrix, technical debt
Context: User wants shareable team guidance in the repo, wired into agent instructions.
Decision: Added docs/STRATEGY.md (tests-first: failing unit tests before logic), docs/PACKAGE-RESPONSIBILITY-MATRIX.md, docs/TECHNICAL-DEBT.md (TD-01..TD-12); AGENTS.md gets a "Team documents - read these first" table at the top plus rules in "Non-negotiable rules".
Discovery: Debt found while surveying: no tests, YachtService Guid parse can throw + hard-coded Afloat GUID + demo GetExample endpoint, listener throws for validation, MaxPrice bindings not in DB, branding in app package, no GitHub CI, broken docs link in AGENTS.md.
Files: docs/STRATEGY.md, docs/PACKAGE-RESPONSIBILITY-MATRIX.md, docs/TECHNICAL-DEBT.md, AGENTS.md
Impact: Agents and colleagues have one place for workflow rules, package placement and the debt backlog.

## 2026-11-06 - Yacht form page redesign (widgets, panels, profile islands)
Context: User asked to modernize SQUYacht_FormPage ("looks like 2000s") with widgets.
Decision: Full-body `update-page` (replace) on SQUTr built from the existing body; kept every element name referenced by handlers/business rule (NumberInput_cybw0da, PDS_SQUManager_f0lt5wl). Added 3 rental KPI tiles (count/sum/avg of SQUYachtRental via dependencies SQUParentYacht->PDS.Id), Specifications / Crew & management / Notes expansion panels, Captain + Manager read-only profile islands (forward refs to Contact JobTitle/MobilePhone/Email, visible via `| crt.ToBoolean`), revenue-by-month bar chart and an Expanded-list style Rentals panel (add/refresh/menu with export, import, "add 3 rentals" process/search). Status moved to the main profile island.
Discovery: update-page on SQUTr wrote straight into this workspace's package files (Schemas/SQUYacht_FormPage, Resources/SQUYacht_FormPage.ClientUnit) - no 2fs needed despite the earlier "separate copy" note. Built-in browser hits SQUTr login; user prefers manual browser verification. crt.ContactCompactProfile needs CrtCustomer360App and binds a record Id, so related profiles were built from forward-reference fields instead.
Files: packages/SQUYacht/Schemas/SQUYacht_FormPage/*, packages/SQUYacht/Resources/SQUYacht_FormPage.ClientUnit/resource.en-US.xml
Impact: Page reference for future widget/panel work on this app; builder script pattern (keep original inserts, re-parent) avoids losing designer elements.

## 2026-11-06 - SQU branding refreshed to Visual Brand v1.0 (2026)
Context: SQU supplied new brand book "SQU Visual Brand v1.0 General.pdf" (25 pages, Arabic).
Decision: Same theme id 5a1d0c3e-... rebuilt via build-theme (scratch workspace) + `clio update-theme --css-content-file`: primary SQU Dark Blue #1f4ac2, secondary SQU Light Blue #008fba, accent SQU Gold #e9a455; font IBM Plex Sans Arabic (brand's secondary/digital font; primary Effra CC is Adobe-only, Frutiger LT Arabic is logo-only). Logo + crest rendered from PDF p6 vectors (PyMuPDF, alpha); white-text variant per p8 rule; favicon = crest 64x64.
Discovery: build-theme with workspace-directory requires .clio/workspaceSettings.json; theme folder in FSM is named by id, so do not build-theme into the real workspace. 2fs again deleted on-disk-only SQUYachtMaxPrice bindings - restored.
Files: .branding/*, packages/SQUYacht/Files/themes/5a1d0c3e-7b2f-4e8a-9c61-2f0b8d4e7a13/theme.css, packages/SQUYacht/Data/*Logo*, SysImage_ShellBackground
Impact: Brand palette other colors for later use: Purple #733380, Black #211f1f, Gold 2 #d1a22a, Building #ad9482, Sand #dec4a3, Green #1a701c, Red #7d2626.

## 2026-11-06 - YachtService afloat status moved to system setting + SonarQube rule
Context: `YachtService.GetMaxPriceByDriveTypeId` hard-coded the "Afloat" SQUYachtStatus id (3b643fdd-...), TD-03.
Decision: Lookup SysSettings `SQUYachtAfloatStatus` (ref SQUYachtStatus, default Afloat) created on SQUTr via `create-sys-setting`; DB-first bindings SysSettings_/SysSettingsValue_SQUYachtAfloatStatus registered in SQUYacht (`create-data-binding-db`), on-disk files written by hand with the DB binding UIds (no 2fs - another session had uncommitted work). Logic in testable `YachtAfloatStatusProvider` (Func<string,Guid> reader) in the same schema file; empty setting -> -1. Unit-test project scaffolded with `clio unit-test --package SQUYacht`. SonarQube rule SQU-HardcodedId = `tools/sonar/Find-HardcodedIds.ps1` (Generic Issue Import report, `sonar-project.properties`); STRATEGY.md §2 rule added. Not compiled/built/tested at user's request.
Discovery: SysSettingsValue DB-first binding fails with `Value "TextValue" was not found` unless TextValue/IntegerValue/FloatValue/BooleanValue are passed in the row. A concurrent session's 2fs deleted the MaxPrice bindings mid-task (TD-06 still open); it restored them before committing. Page JS GUIDs are all designer `"id"` entries - the rule skips those.
Files: packages/SQUYacht/Schemas/SQUYachtService/SQUYachtService.cs, packages/SQUYacht/Data/SysSettings*_SQUYachtAfloatStatus/, tests/SQUYacht/YachtAfloatStatusProviderTests.cs, tools/sonar/Find-HardcodedIds.ps1, sonar-project.properties, docs/STRATEGY.md, docs/TECHNICAL-DEBT.md
Impact: Lookup ids follow the setting+binding pattern; the rule catches new GUID literals before review.

## 2026-11-06 - Three extra SQU theme variants for profile selection
Context: Students asked for several prototypes selectable from the theme picker instead of one.
Decision: Added themes in SQUYacht (all IBM Plex Sans Arabic): "SQU Academic Purple" (#733380 / #1f4ac2 / #e9a455, id ...4e01), "SQU Campus Light Blue" (#008fba / #1f4ac2 / #e9a455, ...4e02), "SQU Heritage Maroon" (#7d2626 / #211f1f / #d1a22a, ...4e03). Existing "Sultan Qaboos University" (Dark Blue) remains applied to Supervisor; default theme unchanged.
Discovery: SQU Building #ad9482 fails readability as secondary (2.86:1) - used SQU Black instead.
Files: packages/SQUYacht/Files/themes/8c2e4f61-3a5b-4d7e-9f10-6b2a1c3d4e0{1,2,3}/
Impact: Users pick a theme in their profile; logos/background are shared across all themes.

## 2026-11-06 - Per-theme maroon background for "SQU Heritage Maroon"
Context: Maroon theme should show a maroon/brown background while others keep the blue one.
Decision: Shell background (CrtBackgroundConfig) is environment-wide, so the maroon theme CSS overrides it: `.squ-heritage-maroon crt-app-background .app-background .image-container img.image { content: url(data:image/svg+xml,...) }` (background-1.svg recolored with the theme's primary stops). Pushed with `clio update-theme --css-content-file`.
Discovery: Shell adds the theme cssClassName to <body> (themeDomService.applyThemeClassToBody); crt-app-background renders img.image.main + img.image.glassmorphism inside .image-container. Rebuilding this theme with build-theme drops the override - re-append the block marked "SQU maroon background override".
Files: packages/SQUYacht/Files/themes/8c2e4f61-3a5b-4d7e-9f10-6b2a1c3d4e03/theme.css, .branding/squ-background-maroon.svg
Impact: Pattern for per-theme backgrounds without changing the global setting.

## 2026-11-30 - Unit tests for SQUYachtSizeClassifier (CI/CD course dry run)
Context: Trainer published source-code schema `SQUYachtSizeClassifier.IsSuperyacht(int length)` (24 m threshold, 0 = unknown length) in Studio for the CI/CD course's unit-test step and asked Claude to write its tests.
Decision: Added `SQUYachtSizeClassifierTests` in the existing clio-scaffolded project, matching its style (NUnit + FluentAssertions, `Category = "UnitTests"`): constant check + 5 `[TestCase]`s (23, 24 boundary, 40, 0 sentinel, -5).
Discovery: clio knowledge base (libraryVersion 1.15.282) has no guide for plain source-code-schema unit tests and no framework-detection rule. Its build line `dotnet build MainSolution.slnx -c dev-nf` FAILS here (CoreLibPath resolves to C:\Dev\bin; package csproj does not import .build-props). Works with CoreTargetFramework=net472, CoreLibPath=<ws>\.application\net-framework\core-bin, RelativePkgFolderPath=<ws>\.application\net-framework\packages, then `dotnet test tests/UnitTests.slnx -c dev-nf` -> 11/11 passed. `clio unit-test --package SQUYacht` on an existing project is a silent no-op ("Done").
Files: tests/SQUYacht/SQUYachtSizeClassifierTests.cs
Impact: Same env vars as the course's tasks\run-tests.cmd are required; don't rely on the KB's plain build command.
