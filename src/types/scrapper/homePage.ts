import { z } from "zod";
import {
  LatestEpisodeAnimeSchema,
  LatestCompletedAnimeSchema,
  MostFavoriteAnimeSchema,
  MostPopularAnimeSchema,
  SpotlightAnimeSchema,
  TopAiringAnimeSchema,
  TopUpcomingAnimeSchema,
  TrendingAnimeSchema,
} from "../anime.js";
import { ScrapedAnimeCategorySchema } from "./animeCategory.js";

export const ScrapedHomePageSchema = ScrapedAnimeCategorySchema.pick({
  genres: true,
  top10Animes: true,
}).extend({
  spotlightAnimes: z.array(SpotlightAnimeSchema),
  trendingAnimes: z.array(TrendingAnimeSchema),
  latestEpisodeAnimes: z.array(LatestEpisodeAnimeSchema),
  topUpcomingAnimes: z.array(TopUpcomingAnimeSchema),
  topAiringAnimes: z.array(TopAiringAnimeSchema),
  mostPopularAnimes: z.array(MostPopularAnimeSchema),
  mostFavoriteAnimes: z.array(MostFavoriteAnimeSchema),
  latestCompletedAnimes: z.array(LatestCompletedAnimeSchema),
});

export type ScrapedHomePage = z.infer<typeof ScrapedHomePageSchema>;
