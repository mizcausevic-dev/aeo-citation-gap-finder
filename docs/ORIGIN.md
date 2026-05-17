# Why We Built This

As answer-engine optimization matured, one pattern kept showing up: teams were happy to publish bold claims into AI-readable surfaces long before those claims had a disciplined evidence pack behind them. Product pages, documentation, manifests, and guides often sounded stronger than the proof chain actually supporting them.

That gap matters.

AEO is not only about structure, schema, and discoverability. It is also about whether the claims a brand wants surfaced can survive citation pressure. Weak evidence, stale docs, one-source benchmarks, and over-broad statements create the same kind of trust problem in answer engines that broken data creates in analytics.

AEO Citation Gap Finder was built to turn that problem into an operating surface. Instead of asking whether a page is merely published, it asks whether its claims are citation-safe, current enough, and specific enough to be repeated by downstream answer systems without quietly weakening trust.

The design philosophy is straightforward:

- operator-first instead of SEO-theory-first
- evidence posture over vanity claim volume
- freshness and source quality treated as release signals
- simple HTML routes that make the review lane easy to inspect

This repo also reflects a broader change in how AEO work should be managed. Teams need more than schema validation and manifest publishing. They need a claim-level audit layer that can stop unsupported statements before they spread into `llms.txt`, entity manifests, answer hubs, and public release flows.

What is next:

- connect the claim board to a real publishing workflow
- add claim diffing between content releases
- expand source scoring with first-party, analyst, benchmark, and implementation evidence classes
- pair citation gaps with approval or rollback actions in a release manager
