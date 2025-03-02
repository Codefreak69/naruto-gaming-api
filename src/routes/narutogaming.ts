import type { NarutoGamingAPIVariables } from "../config/variables.js";
import { getHomePage } from "../controllers/homePage.js";
import {
  AnimeAboutInfoResponseSchema,
  BaseResponseSchema,
  EpisodeSourcesResponseSchema,
  HomeResponseSchema,
} from "../schema/index.js";
import { type ScrapedHomePage } from "../types/scrapper/homePage.js";
import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { cache } from "../config/cache.js";
import {
  ScrapedAnimeEpisodesSourcesSchema,
  type ScrapedAnimeEpisodesSources,
} from "../types/scrapper/animeEpisodeSrcs.js";
import { getAnimeEpisodeSourcesData } from "../services/animeEpisodeSrcs.js";
import { AnimeServersSchema, type AnimeServers } from "../types/anime.js";
import { getAnimeAboutInfo } from "@/controllers/animeAboutInfo.js";
import { ScrapedAnimeAboutInfo } from "@/types/scrapper/animeAboutInfo.js";

const narutoGamingRouter = new OpenAPIHono<{
  Variables: NarutoGamingAPIVariables;
}>();

const welcomeRoute = createRoute({
  method: "get",
  path: "",
  tags: ["Naruto Gaming"],
  summary: "Welcome endpoint",
  description: "Welcome endpoint for Naruto Gaming API",
  responses: {
    200: {
      description: "Successful response",
      content: {
        "application/json": {
          schema: BaseResponseSchema,
        },
      },
    },
  },
});

// Home route definition
const homeRoute = createRoute({
  method: "get",
  path: "/home",
  tags: ["Naruto Gaming"],
  summary: "Get home page data",
  description: "Retrieves the home page data with caching",
  responses: {
    200: {
      description: "Successful response with home page data",
      content: {
        "application/json": {
          schema: HomeResponseSchema,
        },
      },
    },
  },
});

// Anime About infor route definition

const animeAboutInfoRoute = createRoute({
  method: "get",
  path: "/anime/:animeId",
  parameters: [
    {
      name: "animeId",
      in: "path",
      description: "Anime id",
      required: true,
      schema: { type: "string" },
    },
  ],
  tags: ["Naruto Gaming Anime"],
  summary: "Get anime about info",
  description: "Retrieves the anime about info with caching",
  query: {
    animeId: {
      description: "Anime id",
      required: true,
      schema: { type: "string" },
    },
  },
  responses: {
    200: {
      description: "Successful response with anime about info",
      content: {
        "application/json": {
          schema: AnimeAboutInfoResponseSchema,
        },
      },
    },
  },
});

// Episode sources route definition
const episodeSourcesRoute = createRoute({
  method: "get",
  path: "/episode/sources",
  parameters: [
    {
      name: "animeEpisodeId",
      in: "query",
      description: "Anime episode id",
      required: true,
      schema: { type: "string" },
    },
    {
      name: "server",
      in: "query",
      description: "Server to get sources from",
      required: false,
      schema: { type: "string", enum: AnimeServersSchema._def.values },
    },
    {
      name: "category",
      in: "query",
      description: "Category of the sources",
      required: false,
      schema: { type: "string", enum: ["sub", "dub", "raw"] },
    },
  ],
  tags: ["Naruto Gaming Episodes"],
  summary: "Get episode sources",
  description: "Retrieves the episode sources with caching",
  query: {
    animeEpisodeId: {
      description: "Anime episode id",
      required: true,
      schema: { type: "string" },
    },
    server: {
      description: "Server to get sources from",
      required: false,
      schema: { type: "string" },
    },
    category: {
      description: "Category of the sources",
      required: false,
      schema: { type: "string" },
    },
  },

  responses: {
    200: {
      description: "Successful response with episode sources",
      content: {
        "application/json": {
          schema: EpisodeSourcesResponseSchema,
        },
      },
    },
  },
});

// Register routes with OpenAPI
narutoGamingRouter.openapi(welcomeRoute, (c) => {
  return c.json({
    success: true,
    message: "Welcome to Naruto Gaming API",
  });
});

narutoGamingRouter.openapi(homeRoute, async (c) => {
  const cacheConfig = c.get("CACHE_CONFIG");
  const data = await cache.getOrSet<ScrapedHomePage>(
    getHomePage,
    cacheConfig.key,
    cacheConfig.duration
  );
  return c.json({ success: true, data }, { status: 200 });
});

narutoGamingRouter.openapi(animeAboutInfoRoute, async (c) => {
  const cacheConfig = c.get("CACHE_CONFIG");

  const data = await cache.getOrSet<ScrapedAnimeAboutInfo>(
    async () => getAnimeAboutInfo(c),
    cacheConfig.key,
    cacheConfig.duration
  );
  return c.json({ success: true, data }, { status: 200 });
});

// /api/v2/hianime/episode/sources?animeEpisodeId={episodeId}?server={server}&category={category (dub or sub)}

narutoGamingRouter.openapi(episodeSourcesRoute, async (c) => {
  const cacheConfig = c.get("CACHE_CONFIG");
  const animeEpisodeId = decodeURIComponent(
    c.req.query("animeEpisodeId") || ""
  );
  const server = decodeURIComponent(
    c.req.query("server") || "VidStreaming"
  ) as AnimeServers;
  const category = decodeURIComponent(c.req.query("category") || "sub") as
    | "sub"
    | "dub"
    | "raw";

  const data = await cache.getOrSet<ScrapedAnimeEpisodesSources>(
    async () => getAnimeEpisodeSourcesData(animeEpisodeId, server, category),
    cacheConfig.key,
    cacheConfig.duration
  );

  return c.json({ success: true, data }, { status: 200 });
});

// narutoGamingRouter.get("/episode/sources", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const animeEpisodeId = decodeURIComponent(
//     c.req.query("animeEpisodeId") || ""
//   );
//   const server = decodeURIComponent(
//     c.req.query("server") || HiAnime.Servers.VidStreaming
//   ) as HiAnime.AnimeServers;
//   const category = decodeURIComponent(c.req.query("category") || "sub") as
//     | "sub"
//     | "dub"
//     | "raw";

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeEpisodesSources>(
//     async () => hianime.getEpisodeSources(animeEpisodeId, server, category),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/azlist/{sortOption}?page={page}
// hianimeRouter.get("/azlist/:sortOption", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");

//   const sortOption = decodeURIComponent(
//     c.req.param("sortOption").trim().toLowerCase()
//   ) as HiAnime.AZListSortOptions;
//   const page: number =
//     Number(decodeURIComponent(c.req.query("page") || "")) || 1;

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeAZList>(
//     async () => hianime.getAZList(sortOption, page),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/qtip/{animeId}
// hianimeRouter.get("/qtip/:animeId", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const animeId = decodeURIComponent(c.req.param("animeId").trim());

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeQtipInfo>(
//     async () => hianime.getQtipInfo(animeId),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/category/{name}?page={page}
// hianimeRouter.get("/category/:name", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const categoryName = decodeURIComponent(
//     c.req.param("name").trim()
//   ) as HiAnime.AnimeCategories;
//   const page: number =
//     Number(decodeURIComponent(c.req.query("page") || "")) || 1;

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeCategory>(
//     async () => hianime.getCategoryAnime(categoryName, page),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/genre/{name}?page={page}
// hianimeRouter.get("/genre/:name", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const genreName = decodeURIComponent(c.req.param("name").trim());
//   const page: number =
//     Number(decodeURIComponent(c.req.query("page") || "")) || 1;

//   const data = await cache.getOrSet<HiAnime.ScrapedGenreAnime>(
//     async () => hianime.getGenreAnime(genreName, page),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/producer/{name}?page={page}
// hianimeRouter.get("/producer/:name", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const producerName = decodeURIComponent(c.req.param("name").trim());
//   const page: number =
//     Number(decodeURIComponent(c.req.query("page") || "")) || 1;

//   const data = await cache.getOrSet<HiAnime.ScrapedProducerAnime>(
//     async () => hianime.getProducerAnimes(producerName, page),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/schedule?date={date}
// hianimeRouter.get("/schedule", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const date = decodeURIComponent(c.req.query("date") || "");

//   const data = await cache.getOrSet<HiAnime.ScrapedEstimatedSchedule>(
//     async () => hianime.getEstimatedSchedule(date),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/search?q={query}&page={page}&filters={...filters}
// hianimeRouter.get("/search", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   let { q: query, page, ...filters } = c.req.query();

//   query = decodeURIComponent(query || "");
//   const pageNo = Number(decodeURIComponent(page || "")) || 1;

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeSearchResult>(
//     async () => hianime.search(query, pageNo, filters),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/search/suggestion?q={query}
// hianimeRouter.get("/search/suggestion", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const query = decodeURIComponent(c.req.query("q") || "");

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeSearchSuggestion>(
//     async () => hianime.searchSuggestions(query),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/anime/{animeId}
// hianimeRouter.get("/anime/:animeId", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const animeId = decodeURIComponent(c.req.param("animeId").trim());

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeAboutInfo>(
//     async () => hianime.getInfo(animeId),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/episode/servers?animeEpisodeId={id}
// hianimeRouter.get("/episode/servers", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const animeEpisodeId = decodeURIComponent(
//     c.req.query("animeEpisodeId") || ""
//   );

//   const data = await cache.getOrSet<HiAnime.ScrapedEpisodeServers>(
//     async () => hianime.getEpisodeServers(animeEpisodeId),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

// // /api/v2/hianime/anime/{anime-id}/episodes
// hianimeRouter.get("/anime/:animeId/episodes", async (c) => {
//   const cacheConfig = c.get("CACHE_CONFIG");
//   const animeId = decodeURIComponent(c.req.param("animeId").trim());

//   const data = await cache.getOrSet<HiAnime.ScrapedAnimeEpisodes>(
//     async () => hianime.getEpisodes(animeId),
//     cacheConfig.key,
//     cacheConfig.duration
//   );

//   return c.json({ success: true, data }, { status: 200 });
// });

export { narutoGamingRouter };
