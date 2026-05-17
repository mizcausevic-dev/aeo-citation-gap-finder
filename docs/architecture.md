# Architecture

AEO Citation Gap Finder is a lightweight TypeScript + Express application with HTML-rendered operational routes and JSON APIs.

## Core files

- `src/data/sampleClaims.ts`
  - sample claim inventory and freshness lanes
- `src/services/citationService.ts`
  - claim scoring, summary metrics, and composite payloads
- `src/services/render.ts`
  - HTML rendering for overview, audit, freshness, and verification surfaces
- `src/app.ts`
  - route wiring for HTML and JSON outputs

## Route design

- `/`
  - overview dashboard and lead recommendation
- `/claim-audit`
  - full queue of weak or stale claims
- `/citations`
  - citation-readiness board
- `/freshness`
  - update pressure lane by page and owner
- `/verification`
  - top-line proof posture metrics
- `/docs`
  - route and payload documentation

## Why this shape

The repo is intentionally simple: a readable control plane with enough structure to prove the operating model. The emphasis is on claim evidence posture, not on persistence or user management. That keeps the system honest and easy to extend into more advanced AEO release workflows later.
