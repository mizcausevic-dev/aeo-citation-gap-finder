import express from "express";

import { citationGapBoard, claims, freshnessBoard, payload, summary } from "./services/citationService";
import {
  renderCitations,
  renderClaimAudit,
  renderDocs,
  renderFreshness,
  renderOverview,
  renderVerification,
} from "./services/render";

const app = express();
const port = Number(process.env.PORT ?? 5138);

app.get("/", (_req, res) => {
  res.type("html").send(renderOverview());
});

app.get("/claim-audit", (_req, res) => {
  res.type("html").send(renderClaimAudit());
});

app.get("/citations", (_req, res) => {
  res.type("html").send(renderCitations());
});

app.get("/freshness", (_req, res) => {
  res.type("html").send(renderFreshness());
});

app.get("/verification", (_req, res) => {
  res.type("html").send(renderVerification());
});

app.get("/docs", (_req, res) => {
  res.type("html").send(renderDocs());
});

app.get("/api/dashboard/summary", (_req, res) => {
  res.json(summary());
});

app.get("/api/claims", (_req, res) => {
  res.json(claims());
});

app.get("/api/gaps", (_req, res) => {
  res.json(citationGapBoard());
});

app.get("/api/freshness", (_req, res) => {
  res.json(freshnessBoard());
});

app.get("/api/sample", (_req, res) => {
  res.json(payload());
});

if (require.main === module) {
  app.listen(port, "127.0.0.1", () => {
    console.log(`AEO Citation Gap Finder listening on http://127.0.0.1:${port}`);
  });
}

export default app;
