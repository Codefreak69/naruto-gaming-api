import { config } from "dotenv";
import { NarutoGamingAPICache } from "../config/cache.js";
import type { MiddlewareHandler } from "hono";

config();

export const cacheControlMiddleWare: MiddlewareHandler = async (c, next) => {
  const sMaxAge = process.env.NARUTOGAMING_API_S_MAXAGE || "60";
  const staleWhileRevalidate =
    process.env.NARUTOGAMING_API_STALE_WHILE_REVALIDATE || "30";

  c.header(
    "Cache-Control",
    `s-maxage=${sMaxAge}, stale-while-revalidate=${staleWhileRevalidate}`
  );

  await next();
};

export function cacheConfigSetter(keySlicIndex: number): MiddlewareHandler {
  return async (c, next) => {
    const { pathname, search } = new URL(c.req.url);

    c.set("CACHE_CONFIG", {
      key: `${pathname.slice(keySlicIndex) + search}`,
      duration: Number(
        c.req.header(NarutoGamingAPICache.CACHE_EXPIRY_HEADER_NAME) ||
          NarutoGamingAPICache.DEFAULT_CACHE_EXPIRY_SECONDS
      ),
    });

    await next();
  };
}
