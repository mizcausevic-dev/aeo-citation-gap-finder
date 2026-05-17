import app from "./app";
import { once } from "node:events";
import { describe, expect, it } from "vitest";

describe("AEO Citation Gap Finder", () => {
  it("returns summary metrics", async () => {
    const server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("Server failed to bind");
    }

    const response = await fetch(`http://127.0.0.1:${address.port}/api/dashboard/summary`);
    const payload = (await response.json()) as { claimCount: number; breakingCount: number };

    expect(response.status).toBe(200);
    expect(payload.claimCount).toBe(6);
    expect(payload.breakingCount).toBe(2);

    server.close();
  });
});
