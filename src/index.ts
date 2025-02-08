import { serve } from "@hono/node-server";
import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";
import { Hono } from "hono";
import { config } from "dotenv";
import { logger } from "hono/logger";
import type { NarutoGamingAPIVariables } from "./config/variables.js";
import corsConfig from "./config/cors.js";
import {
  cacheConfigSetter,
  cacheControlMiddleWare,
} from "./middleware/cache.js";
import { serveStatic } from "@hono/node-server/serve-static";
import { ratelimit } from "./config/ratelimit.js";
import { narutoGamingRouter } from "./routes/narutogaming.js";
import { errorHandler, notFoundHandler } from "./config/errorHandler.js";

config();

const BASE_PATH = "/api/v1" as const;
const PORT: number = Number(process.env.NARUTO_GAMING_API_PORT) || 3000;
console.log(`PORT: ${PORT}`);
const ANIWATCH_API_HOSTNAME = process.env?.ANIWATCH_API_HOSTNAME;

const app = new OpenAPIHono<{ Variables: NarutoGamingAPIVariables }>();

app.use(logger());
app.use(corsConfig);
app.use(cacheControlMiddleWare);

const ISNT_PERSONAL_DEPLOYMENT = Boolean(ANIWATCH_API_HOSTNAME);
if (ISNT_PERSONAL_DEPLOYMENT) {
  app.use(ratelimit);
}

app.use("/", serveStatic({ root: "public" }));
app.get("/health", (c) =>
  c.text("NARUTO-ナルト-ゲームへようこそ", { status: 200 })
);

app.use(cacheConfigSetter(BASE_PATH.length));

app.route("/narutogaming", narutoGamingRouter);

app.basePath(BASE_PATH).route("/narutogaming", narutoGamingRouter);

app.notFound(notFoundHandler);
app.onError(errorHandler);

app.doc("/swagger.json", {
  openapi: "3.0.0",
  info: {
    title: "Naruto Gaming API",
    version: "1.0.0",
    description: "API for accessing Naruto Gaming related data",
  },
  servers: [
    {
      url: BASE_PATH,
      description: "API server",
    },
  ],
  tags: [
    {
      name: "Naruto Gaming",
      description: "Endpoints related to Naruto Gaming functionality",
    },
  ],
});

// Mount Swagger UI
app.get("/api/v1/doc", swaggerUI({ url: "/swagger.json" }));

console.log(`Server is running on http://localhost:${PORT}`);

serve({
  fetch: app.fetch,
  port: PORT,
});

console.log(`Server is running on http://localhost:${PORT}`);
console.log(
  `Swagger UI is available at http://localhost:${PORT}/api/v1/swagger`
);
console.log(
  `OpenAPI documentation is available at http://localhost:${PORT}/api/v1/doc`
);
