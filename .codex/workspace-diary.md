## 2026-11-03 - Git repository initialized and pushed
Context: Workspace (SQUYacht app) was not under version control.
Decision: `git init -b main`, kept the existing clio .gitignore; private GitHub repo ytodosan/SQUTrWS; repo-local identity uses GitHub noreply email.
Discovery: Packages are plain folders (not FSM junctions); `.application` (~244 MB), bin/obj and workspaceEnvironmentSettings.json are ignored.
Files: .gitignore, .codex/workspace-diary.md
Impact: Future work can be committed/pushed to origin/main.
