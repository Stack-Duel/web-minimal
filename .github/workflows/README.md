# Workflows

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `checks.yml` | pull request, push to `master` | Lint, typecheck, unit, integration, end-to-end, and accessibility checks. The last two clone `server-minimal` and run its API. |
| `sonarcloud.yml` | pull request, push to `master` | Analysis and coverage. Skipped for forks and Dependabot. |

## Repository hardening

Applied to `Stack-Duel/web-minimal`, matching `Stack-Duel/server-minimal`:

- Public, squash-merge only, linear history, branch deleted on merge.
- Rulesets: `master` (PR, thread resolution, all six `checks.yml` checks on an up-to-date
  branch, no force push, no deletion, no bypass), `release/**` (no creation, deletion or force
  push), and all tags (no deletion or force push). Org admins can bypass the last two.
- No approval is required on `master` because only the owner has write access, so merging is the
  approval. Require one before giving anyone else write access.
- Actions restricted to GitHub-owned plus `pnpm/action-setup`,
  `SonarSource/sonarqube-auth-action` and `SonarSource/sonarqube-scan-action`, with SHA pinning
  required and a read-only default workflow token. The allowlist is under Settings, Actions,
  General.
- Workflow runs from external contributors require approval.
- Secret scanning, push protection, Dependabot alerts, Dependabot security updates, and
  private vulnerability reporting are on.

Adding a new third-party action means adding it to the Actions allowlist, not just to a
workflow file.

Renaming or adding a check in `checks.yml` means updating the required checks in the `master`
ruleset. A required check that no longer runs blocks every pull request.
