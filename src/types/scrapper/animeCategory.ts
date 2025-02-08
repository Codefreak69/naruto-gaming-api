import { z } from "zod";
import { AnimeSchema, Top10AnimeSchema } from "../anime.ts";

export const ScrapedAnimeCategorySchema = z.object({
  animes: z.array(AnimeSchema),
  genres: z.array(z.string()),
  top10Animes: z.object({
    today: z.array(Top10AnimeSchema),
    week: z.array(Top10AnimeSchema),
    month: z.array(Top10AnimeSchema),
  }),
  category: z.string(),
  totalPages: z.number(),
  currentPage: z.number(),
  hasNextPage: z.boolean(),
});

export const CommonAnimeScrapeTypesSchema = z.enum([
  "animes",
  "totalPages",
  "hasNextPage",
  "currentPage",
]);

export type ScrapedAnimeCategory = z.infer<typeof ScrapedAnimeCategorySchema>;
export type CommonAnimeScrapeTypes = z.infer<
  typeof CommonAnimeScrapeTypesSchema
>;
