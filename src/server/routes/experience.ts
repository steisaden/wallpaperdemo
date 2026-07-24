import type { FastifyInstance } from "fastify";
import { chapters } from "../services/brand-content";
import type { ViewRenderer } from "../app";

export async function experienceRoutes(
  app: FastifyInstance,
  renderer: ViewRenderer
): Promise<void> {
  app.get("/", async (request, reply) => {
    const template =
      request.headers["hx-request"] === "true"
        ? "pages/_experience-shell.njk"
        : "pages/experience.njk";

    return reply.type("text/html; charset=utf-8").send(
      renderer.render(template, {
        page: "experience",
        pageTitle: "Unquiet Walls — Interior design portfolio demo",
        pageDescription:
          "A cinematic interior design portfolio demo where wallpaper becomes an illustrated world and a finished room.",
        themeColor: "#123a31",
        chapters,
        inquirySent: request.query
          ? (request.query as { inquiry?: string }).inquiry === "sent"
          : false
      })
    );
  });
}
