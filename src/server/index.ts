import { buildApp } from "./app";

const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "0.0.0.0";

const app = await buildApp({
  dev: process.env.NODE_ENV !== "production",
  logger: true
});

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
