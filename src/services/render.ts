import { citationGapBoard, claims, freshnessBoard, summary } from "./citationService";

function pageShell(title: string, active: string, body: string) {
  const nav = [
    ["/", "Overview", "overview"],
    ["/claim-audit", "Claim Audit", "claims"],
    ["/citations", "Citation Lanes", "citations"],
    ["/freshness", "Freshness", "freshness"],
    ["/verification", "Verification", "verification"],
    ["/docs", "Docs", "docs"],
  ] as const;

  const links = nav
    .map(([href, label, key]) => `<a class="nav-link ${active === key ? "active" : ""}" href="${href}">${label}</a>`)
    .join("");

  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>${title}</title>
      <style>
        :root {
          color-scheme: light;
          --page: #f6f4ef;
          --panel: #ffffff;
          --panel-soft: #f1eee7;
          --line: rgba(35, 42, 51, 0.09);
          --text: #18212b;
          --muted: #627184;
          --accent: #0f7ed6;
          --accent-2: #89d3f2;
          --warm: #d89d56;
          --danger: #c94242;
          --watch: #b47b11;
          --good: #14845d;
        }
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Inter, "Segoe UI", sans-serif;
          color: var(--text);
          background:
            radial-gradient(circle at top, rgba(137, 211, 242, 0.22), transparent 28%),
            linear-gradient(180deg, #f8f6f1 0%, #f2eee8 100%);
        }
        a { color: inherit; text-decoration: none; }
        .shell { max-width: 1380px; margin: 0 auto; padding: 28px; }
        .topbar {
          display: flex; align-items: center; justify-content: space-between; gap: 18px;
          padding: 18px 22px; background: rgba(255,255,255,0.82); border: 1px solid var(--line);
          border-radius: 28px; box-shadow: 0 20px 42px rgba(20, 31, 43, 0.08);
          backdrop-filter: blur(16px);
        }
        .brand { display: flex; align-items: center; gap: 14px; }
        .brand-mark {
          width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          color: white; font-weight: 900; letter-spacing: 0.04em;
          box-shadow: 0 12px 28px rgba(15, 126, 214, 0.18);
        }
        .brand-copy strong { display: block; font-size: 19px; }
        .brand-copy span {
          display: block; margin-top: 4px; font-size: 11px; letter-spacing: 0.18em;
          text-transform: uppercase; color: var(--accent);
        }
        .nav-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .nav-link {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 12px 16px; border-radius: 999px; border: 1px solid var(--line);
          background: rgba(255,255,255,0.62); color: #4d5c6f;
          font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .nav-link.active {
          background: linear-gradient(135deg, var(--accent), #5f8dff);
          color: white; border-color: transparent;
          box-shadow: 0 12px 28px rgba(15, 126, 214, 0.18);
        }
        .hero {
          margin-top: 22px; padding: 30px; border-radius: 32px; border: 1px solid var(--line);
          background: linear-gradient(180deg, rgba(255,255,255,0.95), rgba(251,249,244,0.96));
          box-shadow: 0 22px 52px rgba(27, 33, 43, 0.08);
        }
        .eyebrow {
          color: var(--accent); font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; font-weight: 800;
        }
        h1 {
          margin: 14px 0 12px; font-size: clamp(38px, 4.5vw, 64px); line-height: 0.96;
          letter-spacing: -0.05em; font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
          max-width: 13ch;
        }
        .hero p {
          margin: 0; max-width: 860px; color: var(--muted); font-size: 18px; line-height: 1.6;
        }
        .callout {
          margin-top: 22px; padding: 18px 20px; border-radius: 20px;
          background: var(--panel-soft); border: 1px solid var(--line);
        }
        .callout strong {
          display: block; color: var(--warm); font-size: 10px; text-transform: uppercase;
          letter-spacing: 0.18em; margin-bottom: 8px;
        }
        .callout span { color: var(--text); font-size: 16px; line-height: 1.55; }
        .grid-4, .grid-2, .grid-1 {
          display: grid; gap: 18px; margin-top: 20px;
        }
        .grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .grid-2 { grid-template-columns: 1.16fr 0.94fr; }
        .grid-1 { grid-template-columns: 1fr; }
        .card, .table-shell {
          background: rgba(255,255,255,0.94); border: 1px solid var(--line);
          border-radius: 26px; box-shadow: 0 16px 42px rgba(27, 33, 43, 0.06);
        }
        .metric-card { padding: 20px; }
        .metric-card .label {
          color: #7b8693; font-size: 10px; text-transform: uppercase; letter-spacing: 0.16em; font-weight: 800;
        }
        .metric-card .value {
          margin-top: 12px; font-size: 42px; font-weight: 900; letter-spacing: -0.04em;
        }
        .metric-card p { margin: 12px 0 0; color: var(--muted); font-size: 14px; line-height: 1.5; }
        .section-card { padding: 22px; }
        .section-card h2 {
          margin: 12px 0 8px; font-size: 24px; letter-spacing: -0.03em; font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
        }
        .section-card p { margin: 0; color: var(--muted); line-height: 1.6; }
        .list-row {
          padding: 18px 0; border-top: 1px solid rgba(24,33,43,0.08);
          display: grid; gap: 12px; grid-template-columns: minmax(0, 1.2fr) auto;
        }
        .list-row:first-of-type { border-top: none; }
        .list-row h3 { margin: 0; font-size: 20px; letter-spacing: -0.02em; }
        .list-row .meta { margin-top: 8px; color: var(--muted); font-size: 13px; line-height: 1.55; }
        .pill {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 8px 12px; border-radius: 999px; font-size: 10px; font-weight: 900;
          letter-spacing: 0.14em; text-transform: uppercase; min-width: 104px;
        }
        .pill.breaking { color: var(--danger); background: rgba(201,66,66,0.08); border: 1px solid rgba(201,66,66,0.12); }
        .pill.watch { color: var(--watch); background: rgba(180,123,17,0.1); border: 1px solid rgba(180,123,17,0.12); }
        .pill.healthy { color: var(--good); background: rgba(20,132,93,0.08); border: 1px solid rgba(20,132,93,0.12); }
        .signal-list {
          display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px;
        }
        .signal {
          display: inline-flex; align-items: center; padding: 8px 10px; border-radius: 999px;
          background: rgba(15,126,214,0.08); color: var(--accent);
          font-size: 10px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;
        }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 16px 18px; text-align: left; vertical-align: top; }
        thead th {
          color: #7b8693; font-size: 10px; text-transform: uppercase; letter-spacing: 0.16em;
          border-bottom: 1px solid rgba(24,33,43,0.08);
        }
        tbody tr + tr td { border-top: 1px solid rgba(24,33,43,0.06); }
        tbody td { color: var(--text); font-size: 14px; line-height: 1.5; }
        .mono { font-family: "Cascadia Code", Consolas, monospace; }
        .footer {
          margin-top: 18px; color: #7d8793; font-size: 12px; display: flex; justify-content: space-between; gap: 12px;
        }
        @media (max-width: 1180px) {
          .grid-4, .grid-2 { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 840px) {
          .grid-4, .grid-2 { grid-template-columns: 1fr; }
          .topbar { display: block; }
        }
      </style>
    </head>
    <body>
      <main class="shell">
        <section class="topbar">
          <div class="brand">
            <div class="brand-mark">CG</div>
            <div class="brand-copy">
              <strong>AEO Citation Gap Finder</strong>
              <span>Claim evidence + source freshness control plane</span>
            </div>
          </div>
          <div class="nav-row">${links}</div>
        </section>
        ${body}
        <div class="footer">
          <span>Built to keep unsupported claims out of answer-engine surfaces until they earn citation-safe posture.</span>
          <span>Targets the MCP governance gap, stale answer evidence, and AEO release hygiene.</span>
        </div>
      </main>
    </body>
  </html>`;
}

export function renderOverview() {
  const stats = summary();
  return pageShell(
    "AEO Citation Gap Finder",
    "overview",
    `
      <section class="hero">
        <div class="eyebrow">AEO citation gap finder</div>
        <h1>Find weak AEO claims before they ship into answer surfaces.</h1>
        <p>This repo treats AEO posture like an evidence discipline. It surfaces unsupported product claims, stale supporting docs, weak entity proof, and freshness gaps before they spread into AI-readable answer surfaces.</p>
        <div class="callout">
          <strong>Lead recommendation</strong>
          <span>${stats.leadRecommendation}</span>
        </div>
      </section>
      <section class="grid-4">
        <article class="card metric-card"><div class="label">Claims tracked</div><div class="value">${stats.claimCount}</div><p>Claim statements currently modeled across product, docs, guides, and manifests.</p></article>
        <article class="card metric-card"><div class="label">Breaking gaps</div><div class="value">${stats.breakingCount}</div><p>Claims that should not be pushed into public answer surfaces yet.</p></article>
        <article class="card metric-card"><div class="label">Watch gaps</div><div class="value">${stats.watchCount}</div><p>Claims carrying proof but still needing a freshness or citation pass.</p></article>
        <article class="card metric-card"><div class="label">Citation ready</div><div class="value">${stats.citationReadyCount}</div><p>Claims already supported strongly enough to surface more confidently.</p></article>
      </section>
      <section class="grid-2">
        <article class="card section-card">
          <div class="eyebrow">Priority claim lane</div>
          <h2>The exact claims worth reviewing before the next AEO release cycle.</h2>
          <p>These are the statements most likely to create trust gaps, weak citations, or stale evidence in answer-engine outputs.</p>
          ${citationGapBoard().slice(0, 3).map((record) => `
            <div class="list-row">
              <div>
                <h3>${record.claim}</h3>
                <div class="meta">${record.page} · ${record.entity} · ${record.gapType}</div>
                <div class="signal-list">
                  <span class="signal">${record.pageType}</span>
                  <span class="signal">${record.nextAction}</span>
                </div>
              </div>
              <div><span class="pill ${record.severity}">${record.severity}</span></div>
            </div>
          `).join("")}
        </article>
        <article class="card section-card">
          <div class="eyebrow">Freshness pressure</div>
          <h2>Supporting pages that are aging out of citation-safe territory.</h2>
          <p>AEO strength decays when proof exists but gets stale. This lane keeps the update windows visible and tied to owners.</p>
          ${freshnessBoard().map((lane) => `
            <div class="list-row">
              <div>
                <h3>${lane.page}</h3>
                <div class="meta">${lane.owner} · ${lane.dependency}</div>
                <div class="signal-list">
                  <span class="signal">${lane.updateWindow}</span>
                  <span class="signal">${lane.freshnessDays} days old</span>
                </div>
              </div>
              <div><span class="pill ${lane.risk}">${lane.risk}</span></div>
            </div>
          `).join("")}
        </article>
      </section>
    `,
  );
}

export function renderClaimAudit() {
  return pageShell(
    "AEO Citation Gap Finder",
    "claims",
    `
      <section class="hero">
        <div class="eyebrow">Claim audit</div>
        <h1>Audit every AEO-facing claim for proof, freshness, and citation safety.</h1>
        <p>This is the working queue for the claims that need stronger sourcing, narrower wording, or a better supporting evidence pack before they should be surfaced confidently.</p>
      </section>
      <section class="grid-1">
        <article class="card section-card">
          ${citationGapBoard().map((record) => `
            <div class="list-row">
              <div>
                <h3>${record.claim}</h3>
                <div class="meta">${record.page} · ${record.entity}</div>
                <div class="meta">Gap type: ${record.gapType} · Source posture: ${record.sourceAuthority}</div>
                <div class="signal-list">
                  <span class="signal">${record.evidenceCount} source items</span>
                  <span class="signal">${record.freshnessDays} days old</span>
                  <span class="signal">${record.nextAction}</span>
                </div>
              </div>
              <div><span class="pill ${record.severity}">${record.severity}</span></div>
            </div>
          `).join("")}
        </article>
      </section>
    `,
  );
}

export function renderCitations() {
  return pageShell(
    "AEO Citation Gap Finder",
    "citations",
    `
      <section class="hero">
        <div class="eyebrow">Citation lanes</div>
        <h1>See which claims are citation-ready and which still need stronger evidence.</h1>
        <p>This view separates strong claims from fragile ones so release decisions stay tied to evidence instead of enthusiasm.</p>
      </section>
      <section class="grid-1">
        <article class="table-shell">
          <table>
            <thead>
              <tr>
                <th>Page</th>
                <th>Claim</th>
                <th>Evidence</th>
                <th>Freshness</th>
                <th>Source posture</th>
                <th>Citation ready</th>
              </tr>
            </thead>
            <tbody>
              ${claims().map((record) => `
                <tr>
                  <td><strong>${record.page}</strong><div class="meta">${record.pageType}</div></td>
                  <td>${record.claim}</td>
                  <td>${record.evidenceCount} items</td>
                  <td>${record.freshnessDays} days</td>
                  <td>${record.sourceAuthority}</td>
                  <td><span class="pill ${record.citationReady ? "healthy" : record.severity}">${record.citationReady ? "ready" : "not ready"}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </article>
      </section>
    `,
  );
}

export function renderFreshness() {
  return pageShell(
    "AEO Citation Gap Finder",
    "freshness",
    `
      <section class="hero">
        <div class="eyebrow">Freshness board</div>
        <h1>Track the supporting pages aging past safe answer-engine freshness windows.</h1>
        <p>This route makes it easier to assign owners, update windows, and supporting dependencies before stale evidence weakens your public answer posture.</p>
      </section>
      <section class="grid-1">
        <article class="card section-card">
          ${freshnessBoard().map((lane) => `
            <div class="list-row">
              <div>
                <h3>${lane.page}</h3>
                <div class="meta">${lane.owner} · dependency: ${lane.dependency}</div>
                <div class="signal-list">
                  <span class="signal">${lane.updateWindow}</span>
                  <span class="signal">${lane.freshnessDays} days old</span>
                </div>
              </div>
              <div><span class="pill ${lane.risk}">${lane.risk}</span></div>
            </div>
          `).join("")}
        </article>
      </section>
    `,
  );
}

export function renderVerification() {
  const stats = summary();
  return pageShell(
    "AEO Citation Gap Finder",
    "verification",
    `
      <section class="hero">
        <div class="eyebrow">Verification</div>
        <h1>See what the current citation posture proves about safety, coverage, and freshness.</h1>
        <p>The current snapshot shows how many claims are safe, how many are blocked, and whether the evidence pack is keeping pace with what public pages are promising.</p>
      </section>
      <section class="grid-4">
        <article class="card metric-card"><div class="label">Average freshness</div><div class="value">${stats.averageFreshness}</div><p>Average age of supporting evidence across the current claim set.</p></article>
        <article class="card metric-card"><div class="label">Breaking claims</div><div class="value">${stats.breakingCount}</div><p>Claims still too weak or stale to trust in answer-surface publishing.</p></article>
        <article class="card metric-card"><div class="label">Citation ready</div><div class="value">${stats.citationReadyCount}</div><p>Claims currently specific and supported enough to earn stronger confidence.</p></article>
        <article class="card metric-card"><div class="label">Watch list</div><div class="value">${stats.watchCount}</div><p>Claims with recoverable evidence posture that still need attention.</p></article>
      </section>
    `,
  );
}

export function renderDocs() {
  const routes = [
    ["/", "Overview dashboard and claim-risk summary"],
    ["/claim-audit", "Full audit queue for unsupported or stale claims"],
    ["/citations", "Citation-readiness board across current claims"],
    ["/freshness", "Freshness and owner update lanes"],
    ["/verification", "Top-line proof posture for the current claim set"],
    ["/api/dashboard/summary", "Overview metrics"],
    ["/api/claims", "Claim inventory payload"],
    ["/api/gaps", "Priority citation gap board"],
    ["/api/freshness", "Freshness lane payload"],
    ["/api/sample", "Composite payload"],
  ] as const;

  return pageShell(
    "AEO Citation Gap Finder",
    "docs",
    `
      <section class="hero">
        <div class="eyebrow">Docs</div>
        <h1>Route and payload surface for the citation gap finder.</h1>
        <p>The HTML routes tell the operational story. The JSON routes expose the same evidence posture for tests, audits, and release workflows.</p>
      </section>
      <section class="grid-1">
        <article class="table-shell">
          <table>
            <thead>
              <tr><th>Route</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              ${routes.map(([route, purpose]) => `
                <tr>
                  <td class="mono">${route}</td>
                  <td>${purpose}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </article>
      </section>
    `,
  );
}
