const demo = {
  product: "AEO Citation Gap Finder",
  purpose: "AEO operations repo for finding weak, stale, or unsupported claims before they weaken answer-engine trust.",
  routes: ["/", "/claim-audit", "/citations", "/freshness", "/verification", "/docs"],
  priorities: [
    "Find breaking claims before they spread into answer surfaces",
    "Separate citation-ready claims from stale or weak ones",
    "Keep freshness and ownership visible",
    "Turn AEO posture into a release-safe evidence workflow",
  ],
};

console.log(JSON.stringify(demo, null, 2));
