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
