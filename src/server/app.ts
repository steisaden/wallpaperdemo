import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import formbody from "@fastify/formbody";
import middie from "@fastify/middie";
import fastifyStatic from "@fastify/static";
import Fastify, { type FastifyInstance } from "fastify";
import nunjucks from "nunjucks";
import { createServer, type ViteDevServer } from "vite";
import { experienceRoutes } from "./routes/experience";
import { fragmentRoutes } from "./routes/fragments";
import { inquiryRoutes } from "./routes/inquiry";
import { promptRoutes } from "./routes/prompt";
import { pwaRoutes } from "./routes/pwa";

export interface ViewRenderer {
  render(template: string, context: Record<string, unknown>): string;
}

export interface AppOptions {
  dev?: boolean;
  logger?: boolean;
}

export async function buildApp(
  options: AppOptions = {}
): Promise<FastifyInstance> {
  const dev = options.dev ?? process.env.NODE_ENV !== "production";
  const app = Fastify({ logger: options.logger ?? false });
  const views = nunjucks.configure(resolve(process.cwd(), "templates"), {
    autoescape: true,
    noCache: dev,
    throwOnUndefined: false
  });
  let vite: ViteDevServer | undefined;

  const renderer: ViewRenderer = {
    render(template, context) {
      return views.render(template, {
        ...context,
        dev,
        assetScript: dev ? "/src/client/main.ts" : "/assets/app.js",
        assetStyle: dev ? null : "/assets/app.css",
        currentYear: new Date().getFullYear()
      });
    }
  };

  await app.register(formbody);

  if (dev) {
    await app.register(middie);
    vite = await createServer({
      server: { middlewareMode: true },
      appType: "custom"
    });
    app.use(vite.middlewares);
  }

  await app.register(fastifyStatic, {
    root: [
      resolve(process.cwd(), "public"),
      resolve(process.cwd(), "dist/client")
    ],
    prefix: "/",
    decorateReply: true
  });

  await experienceRoutes(app, renderer);
  await promptRoutes(app, renderer);
  await fragmentRoutes(app, renderer);
  await inquiryRoutes(app, renderer);
  await pwaRoutes(app, renderer, { dev, vite });

  app.get("/health", async () => ({ status: "ok" }));

  app.addHook("onClose", async () => {
    await vite?.close();
  });

  app.addHook("onSend", async (request, reply, payload) => {
    if (
      request.url.startsWith("/media/") &&
      request.method === "GET" &&
      (reply.statusCode === 200 || reply.statusCode === 206)
    ) {
      reply.header("Accept-Ranges", "bytes");
      reply.header("Cache-Control", "public, max-age=604800");
    }
    return payload;
  });

  app.setNotFoundHandler(async (request, reply) => {
    const acceptsHtml = request.headers.accept?.includes("text/html");
    if (acceptsHtml) {
      const offline = await readFile(
        resolve(process.cwd(), "templates/pages/offline.njk"),
        "utf8"
      );
      return reply
        .code(404)
        .type("text/html; charset=utf-8")
        .send(
          offline.includes("{%")
            ? renderer.render("pages/offline.njk", {
                page: "offline",
                pageTitle: "Page not found — Unquiet Walls",
                pageDescription: "The requested page could not be found.",
                themeColor: "#f1eadc",
                notFound: true
              })
            : offline
        );
    }
    return reply.code(404).send({ error: "Not found" });
  });

  return app;
}
