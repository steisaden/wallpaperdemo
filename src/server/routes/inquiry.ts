import type { FastifyInstance } from "fastify";
import type { ViewRenderer } from "../app";
import { chapters } from "../services/brand-content";

interface InquiryBody {
  name?: string;
  email?: string;
  project?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function inquiryRoutes(
  app: FastifyInstance,
  renderer: ViewRenderer
): Promise<void> {
  app.post<{ Body: InquiryBody }>("/inquiry", async (request, reply) => {
    const values = {
      name: request.body.name?.trim() ?? "",
      email: request.body.email?.trim() ?? "",
      project: request.body.project?.trim() ?? ""
    };
    const errors: Record<string, string> = {};

    if (values.name.length < 2) {
      errors.name = "Tell us what to call you.";
    }
    if (!emailPattern.test(values.email)) {
      errors.email = "Enter a complete email address.";
    }
    if (values.project.length < 12) {
      errors.project =
        "Add a little context—room, scale, and what you want to change.";
    }

    const isHtmx = request.headers["hx-request"] === "true";

    if (Object.keys(errors).length > 0) {
      if (isHtmx) {
        reply.header("HX-Retarget", "#inquiry-region");
        reply.header("HX-Reswap", "innerHTML");
        return reply.type("text/html; charset=utf-8").send(
          renderer.render("fragments/validation-errors.njk", {
            errors,
            values
          })
        );
      }

      return reply.code(400).type("text/html; charset=utf-8").send(
        renderer.render("pages/experience.njk", {
          page: "experience",
          pageTitle: "Unquiet Walls — Interior design portfolio demo",
          pageDescription:
            "A cinematic interior design portfolio demo where wallpaper becomes an illustrated world and a finished room.",
          themeColor: "#123a31",
          chapters,
          errors,
          values
        })
      );
    }

    if (isHtmx) {
      reply.header("HX-Trigger", "inquiry:complete");
      return reply.type("text/html; charset=utf-8").send(
        renderer.render("fragments/inquiry-success.njk", {
          name: values.name
        })
      );
    }

    return reply.code(303).redirect("/?inquiry=sent#inquiry");
  });
}
