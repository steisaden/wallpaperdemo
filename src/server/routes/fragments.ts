import type { FastifyInstance } from "fastify";
import type { ViewRenderer } from "../app";
import { chapters } from "../services/brand-content";

export async function fragmentRoutes(
  app: FastifyInstance,
  renderer: ViewRenderer
): Promise<void> {
  app.get<{ Params: { chapter: string } }>(
    "/fragments/chapter/:chapter",
    async (request, reply) => {
      const chapter = chapters.find(
        (candidate) => candidate.slug === request.params.chapter
      );

      if (!chapter) {
        return reply
          .code(404)
          .type("text/html; charset=utf-8")
          .send("<p>That chapter note could not be found.</p>");
      }

      return reply.type("text/html; charset=utf-8").send(
        renderer.render("fragments/chapter-detail.njk", {
          chapter
        })
      );
    }
  );

  app.get("/fragments/offline", async (_request, reply) =>
    reply
      .type("text/html; charset=utf-8")
      .send(renderer.render("fragments/offline-notice.njk", {}))
  );
}
