import request from "supertest";
import { describe, it, expect } from "vitest";
import { App } from "./app.js";

describe("GET /api/health", () => {
  it("repond 200 avec le status ok", async () => {
    const app = new App();
    const response = await request(app.server).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
