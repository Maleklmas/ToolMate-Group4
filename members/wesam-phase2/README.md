# ToolMate — personal Phase 2 repository (Wesam Al Naimat, 202010924)

ToolMate is a web API that lets verified residents of a gated compound lend and
borrow household tools (course 603490, Group 4). This repository is Wesam's
individual Phase 2 implementation of the Group 4 quality toolchain.

| Feature | Owner | Status in this repository |
|---|---|---|
| F1 Resident Verification | Malik Sari | baseline |
| F2 Tool Listing | **Wesam Al Naimat** | implemented in Phase 2 (CR-04, TC-10) |
| F3 Catalog Search | Abdullah Ismail | baseline |
| F4 Booking & Conflict Engine | Abdullah Ismail | baseline |
| F5 PIN Handover | Malik Sari | baseline |
| F6 Return Inspection | **Wesam Al Naimat** | implemented in Phase 2 (CR-05, TC-11) |

## Quick start

```bash
npm ci
npm test            # Jest + Supertest
npm run lint        # ESLint (SQA plan section 8)
cp .env.example .env
docker compose up -d --build   # api, mongo, sonarqube, sonar-db
```

See `docs/` for the toolchain guide, traceability matrix, change requests and evidence.
