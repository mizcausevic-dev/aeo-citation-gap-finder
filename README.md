# AEO Citation Gap Finder

AEO Citation Gap Finder is a TypeScript control plane for finding unsupported, stale, or weakly sourced claims before they weaken answer-engine trust.

It focuses on the real release problem:
- which claims are too weak to publish confidently
- which pages are aging out of citation-safe territory
- which evidence packs are strong enough to support public answer surfaces

## Routes

- `/` overview dashboard
- `/claim-audit` claim-by-claim review lane
- `/citations` citation-readiness board
- `/freshness` freshness and owner lane
- `/verification` current proof posture
- `/docs` route and payload surface

## What this repo proves

- AEO can be treated like an evidence and release discipline, not just a content checklist
- citation readiness depends on freshness, source quality, and claim specificity
- unsupported or stale claims can be isolated before they spread into AI-facing surfaces

## Screenshots

![Overview](./screenshots/01-overview-proof.png)
![Claim audit](./screenshots/02-claim-audit-proof.png)
![Citations](./screenshots/03-citations-proof.png)
![Verification](./screenshots/04-verification-proof.png)

## Local development

```powershell
cd aeo-citation-gap-finder
npm install
npm run dev
```

## Validation

- `npm run build`
- `npm run test`
- `npm run demo`
- `npm run smoke`
- `npm run render:assets`
