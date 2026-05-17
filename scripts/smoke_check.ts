import app from "../src/app";
import { once } from "node:events";

async function main() {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("Server failed to bind");
  }

  const base = `http://127.0.0.1:${address.port}`;
  const routes = ["/", "/claim-audit", "/citations", "/freshness", "/verification", "/docs", "/api/dashboard/summary"];

  for (const route of routes) {
    const response = await fetch(`${base}${route}`);
    if (response.status !== 200) {
      server.close();
      throw new Error(`Smoke check failed for ${route} with status ${response.status}`);
    }
  }

  server.close();
  console.log("Smoke checks passed for AEO Citation Gap Finder routes.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
