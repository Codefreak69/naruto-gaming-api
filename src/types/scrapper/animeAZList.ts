import { z } from "zod";
import { ScrapedAnimeCategorySchema } from "./animeCategory.ts";
import { AZListSortOptionsSchema } from "../anime.ts";

export const ScrapedAnimeAZListSchema = ScrapedAnimeCategorySchema.pick({
  animes: true,
  totalPages: true,
  hasNextPage: true,
  currentPage: true,
}).extend({
  sortOption: AZListSortOptionsSchema,
});

export type ScrapedAnimeAZList = z.infer<typeof ScrapedAnimeAZListSchema>;
