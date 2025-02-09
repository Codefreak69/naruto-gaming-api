import { z } from "zod";
import { ScrapedAnimeCategorySchema } from "./animeCategory.js";
import { AZListSortOptionsSchema } from "../anime.js";

export const ScrapedAnimeAZListSchema = ScrapedAnimeCategorySchema.pick({
  animes: true,
  totalPages: true,
  hasNextPage: true,
  currentPage: true,
}).extend({
  sortOption: AZListSortOptionsSchema,
});

export type ScrapedAnimeAZList = z.infer<typeof ScrapedAnimeAZListSchema>;
