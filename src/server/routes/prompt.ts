import type { FastifyInstance } from "fastify";
import type { ViewRenderer } from "../app";
import {
  chapters,
  promptMeta,
  reconstructionPrompt
} from "../services/brand-content";

export async function promptRoutes(
  app: FastifyInstance,
  renderer: ViewRenderer
): Promise<void> {
  app.get("/prompt/", async (request, reply) => {
    const template =
      request.headers["hx-request"] === "true"
        ? "pages/_prompt-shell.njk"
        : "pages/prompt.njk";

    return reply.type("text/html; charset=utf-8").send(
      renderer.render(template, {
        page: "prompt",
        pageTitle: "Reconstruction archive — Unquiet Walls",
        pageDescription:
          "Creative prompt, design derivation and technical architecture for the Unquiet Walls cinematic portfolio demo.",
        themeColor: "#f1eadc",
        chapters,
        promptMeta,
        reconstructionPrompt
      })
    );
  });

  app.get("/prompt/reconstruction", async (request, reply) => {
    if (request.headers["hx-request"] === "true") {
      return reply.type("text/html; charset=utf-8").send(
        renderer.render("fragments/reconstruction-prompt.njk", {
          reconstructionPrompt
        })
      );
    }

    return reply.redirect("/prompt/#reconstruction");
  });
}
