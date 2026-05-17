import { freshnessLanes, sampleClaims } from "../data/sampleClaims";
import type { ClaimRecord, FreshnessLane, Summary } from "../types/citation";

export function claims(): ClaimRecord[] {
  return sampleClaims;
}

export function citationGapBoard(): ClaimRecord[] {
  return [...sampleClaims].sort((left, right) => severityRank(left.severity) - severityRank(right.severity));
}

export function freshnessBoard(): FreshnessLane[] {
  return [...freshnessLanes].sort((left, right) => severityRank(left.risk) - severityRank(right.risk));
}

export function summary(): Summary {
  const claimCount = sampleClaims.length;
  const breakingCount = sampleClaims.filter((record) => record.severity === "breaking").length;
  const watchCount = sampleClaims.filter((record) => record.severity === "watch").length;
  const citationReadyCount = sampleClaims.filter((record) => record.citationReady).length;
  const freshnessTotal = sampleClaims.reduce((total, record) => total + record.freshnessDays, 0);
  const averageFreshness = Math.round(freshnessTotal / claimCount);

  return {
    claimCount,
    breakingCount,
    watchCount,
    citationReadyCount,
    averageFreshness,
    leadRecommendation:
      "Pull the unsupported platform and entity-coverage claims into a review lane before they spread into answer-engine surfaces.",
  };
}

export function payload() {
  return {
    summary: summary(),
    claims: claims(),
    freshness: freshnessBoard(),
  };
}

function severityRank(value: string): number {
  switch (value) {
    case "breaking":
      return 0;
    case "watch":
      return 1;
    default:
      return 2;
  }
}
