import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/server/app";

describe("server-rendered routes", () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ dev: false });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("renders meaningful experience HTML without client rendering", async () => {
    const response = await app.inject({ method: "GET", url: "/" });
    expect(response.statusCode).toBe(200);
    expect(response.body).toContain("<!doctype html>");
    expect(response.body).toContain("It begins with the grain.");
    expect(response.body).toContain("Start a project");
    expect(response.body).toContain("Order samples");
    expect(response.body).toContain('action="/inquiry"');
  });

  it("returns a document-shell fragment for HTMX navigation", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/prompt/",
      headers: { "HX-Request": "true" }
    });
    expect(response.statusCode).toBe(200);
    expect(response.body.trim().startsWith('<div id="document-shell"')).toBe(
      true
    );
    expect(response.body).not.toContain("<!doctype html>");
  });

  it("validates and completes the progressively enhanced inquiry", async () => {
    const invalid = await app.inject({
      method: "POST",
      url: "/inquiry",
      headers: {
        "HX-Request": "true",
        "content-type": "application/x-www-form-urlencoded"
      },
      payload: "name=A&email=wrong&project=small"
    });
    expect(invalid.statusCode).toBe(200);
    expect(invalid.body).toContain("The note needs a little more detail.");

    const valid = await app.inject({
      method: "POST",
      url: "/inquiry",
      headers: {
        "HX-Request": "true",
        "content-type": "application/x-www-form-urlencoded"
      },
      payload:
        "name=Arun&email=arun%40example.com&project=A+powder+room+with+bold+pattern"
    });
    expect(valid.statusCode).toBe(200);
    expect(valid.body).toContain("Demo inquiry staged.");
    expect(valid.headers["hx-trigger"]).toBe("inquiry:complete");
  });
});
