# Repository settings (SQA plan 10.6, configuration item CI-13)

The project is committed locally until the instructor asks for it to be published
(CR-11). The local controls below enforce the same rules now; the GitHub settings
are ready to apply when the repository is pushed.

| Rule (SQA plan 10.6) | Local enforcement now | GitHub setting on push |
|---|---|---|
| No direct pushes / commits to `main` | `.githooks/pre-commit` rejects commits on `main` | Branch protection: require a pull request |
| Required status checks, up to date | `scripts/merge-pr.sh` runs the 5 checks; `.githooks/pre-merge-commit` re-runs lint + tests | Required checks: build-and-test, sonarqube-quality-gate, docker-build-and-scan, dependency-review, commit-convention; "require branches to be up to date" |
| 1 approval from a code owner, stale approvals dismissed | Deferred: no second account locally (recorded in each PR file) | Required approvals = 1; dismiss stale approvals; require review from Code Owners |
| Conversation resolution | PR checklist in `docs/pull-requests/` | Require conversation resolution |
| No bypass, no force push, no deletion | Merges only with `--no-ff`; tags are annotated and never moved | Do not allow bypassing; block force pushes and deletions |
| Conventional Commits | `.githooks/commit-msg` | `commit-convention` job |
| Secrets never committed | `.gitignore` has `.env`; `pre-commit` rejects `.env` | Secret scanning + push protection; tokens as Actions secrets `SONAR_TOKEN`, `SONAR_HOST_URL` |
| Self-hosted runner protected | — | Require approval for fork pull-request workflows |

## Enabling the local controls on a fresh clone

```bash
git config core.hooksPath .githooks
```

## Applying branch protection on GitHub (when pushed)

```bash
gh api -X PUT repos/<owner>/toolmate/branches/main/protection --input docs/branch-protection.json
```
