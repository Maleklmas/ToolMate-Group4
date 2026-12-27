# Running the quality pipeline locally (act)

The project has no GitHub remote yet (CR-11), so `.github/workflows/quality.yml` is run
unchanged with [act](https://github.com/nektos/act) 0.2.99 on the developer machine. The
self-hosted label is mapped to a runner container on the SonarQube Docker network, which
matches Set-up A: the SonarQube job runs next to the SonarQube server.

```bash
# .secrets (git-ignored): SONAR_TOKEN=<token>  SONAR_HOST_URL=http://sonarqube:9000
act push -W .github/workflows/quality.yml -e push-main.json --secret-file .secrets \
  -P ubuntu-latest=catthehacker/ubuntu:act-latest \
  -P self-hosted=catthehacker/ubuntu:act-latest \
  --network toolmate_sonar --container-daemon-socket //var/run/docker.sock

act pull_request -j commit-convention -e pr.json -P ubuntu-latest=catthehacker/ubuntu:act-latest
```

Differences from a GitHub run:

| Item | GitHub | Local act run |
|---|---|---|
| LCOV hand-over between jobs | upload-artifact@v7 / download-artifact@v8 | act's artifact server rejects the v7 protocol (`unknown field "mime_type"`); under act (`ACT=true`) the SonarQube job regenerates coverage instead |
| dependency-review | GitHub dependency graph API | not available offline; the local PR script runs `npm audit --omit=dev --audit-level=high` when the lockfile changes |
| Secrets | Actions secrets | git-ignored `.secrets` file; act masks them as `***` in logs |

Evidence: `docs/evidence/act-push-run.log`, `docs/evidence/act-pr-run.log`.
