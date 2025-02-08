import { ScrapedAnimeEpisodesSourcesSchema } from "@/types/scrapper/animeEpisodeSrcs.ts";
import { ScrapedHomePageSchema } from "@/types/scrapper/homePage.ts";
import { z } from "zod";

const BaseResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

const HomeResponseSchema = z.object({
  success: z.boolean(),
  data: ScrapedHomePageSchema,
});

const EpisodeSourcesResponseSchema = z.object({
  success: z.boolean(),
  data: ScrapedAnimeEpisodesSourcesSchema,
});

export { BaseResponseSchema, HomeResponseSchema, EpisodeSourcesResponseSchema };
