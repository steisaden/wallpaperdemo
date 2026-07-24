import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { FastifyInstance } from "fastify";
import type { ViteDevServer } from "vite";
import type { ViewRenderer } from "../app";

export async function pwaRoutes(
  app: FastifyInstance,
  renderer: ViewRenderer,
  options: { dev: boolean; vite?: ViteDevServer }
): Promise<void> {
  app.get("/offline", async (_request, reply) =>
    reply.type("text/html; charset=utf-8").send(
      renderer.render("pages/offline.njk", {
        page: "offline",
        pageTitle: "Offline — Unquiet Walls",
        pageDescription:
          "The Unquiet Walls portfolio is offline. Cached chapters remain available.",
        themeColor: "#f1eadc"
      })
    )
  );

  app.get("/manifest.webmanifest", async (_request, reply) => {
    const manifest = await readFile(
      resolve(process.cwd(), "public/manifest.webmanifest"),
      "utf8"
    );
    return reply
      .type("application/manifest+json; charset=utf-8")
      .header("Cache-Control", "public, max-age=3600")
      .send(manifest);
  });

  app.get("/sw.js", async (_request, reply) => {
    let source: string;

    if (options.dev && options.vite) {
      const transformed = await options.vite.transformRequest(
        "/src/client/sw.ts"
      );
      source = transformed?.code ?? "";
    } else {
      source = await readFile(
        resolve(process.cwd(), "dist/client/sw.js"),
        "utf8"
      );
    }

    return reply
      .type("application/javascript; charset=utf-8")
      .header("Service-Worker-Allowed", "/")
      .header("Cache-Control", "no-cache, no-store, must-revalidate")
      .header("Pragma", "no-cache")
      .send(source);
  });
}
