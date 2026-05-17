export type Severity = "breaking" | "watch" | "healthy";

export interface ClaimRecord {
  id: string;
  page: string;
  pageType: string;
  entity: string;
  claim: string;
  gapType: string;
  severity: Severity;
  evidenceCount: number;
  freshnessDays: number;
  sourceAuthority: string;
  citationReady: boolean;
  nextAction: string;
}

export interface Summary {
  claimCount: number;
  breakingCount: number;
  watchCount: number;
  citationReadyCount: number;
  averageFreshness: number;
  leadRecommendation: string;
}

export interface FreshnessLane {
  page: string;
  owner: string;
  freshnessDays: number;
  dependency: string;
  risk: Severity;
  updateWindow: string;
}
