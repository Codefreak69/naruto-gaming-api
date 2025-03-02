import { ScrapedAnimeAboutInfoSchema } from "../types/scrapper/animeAboutInfo.js";
import { ScrapedAnimeEpisodesSourcesSchema } from "../types/scrapper/animeEpisodeSrcs.js";
import { ScrapedHomePageSchema } from "../types/scrapper/homePage.js";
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

const AnimeAboutInfoResponseSchema = z.object({
  success: z.boolean(),
  data: ScrapedAnimeAboutInfoSchema,
});

export {
  BaseResponseSchema,
  HomeResponseSchema,
  EpisodeSourcesResponseSchema,
  AnimeAboutInfoResponseSchema,
};
