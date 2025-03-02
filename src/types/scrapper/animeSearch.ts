// import type {
//   ScrapedAnimeCategory,
//   CommonAnimeScrapeTypes,
// } from "./animeCategory.js";
// import type { MostPopularAnime } from "../anime.js";
// import type { SearchFilters } from "../animeSearch.js";

// export type ScrapedAnimeSearchResult = Pick<
//   ScrapedAnimeCategory,
//   CommonAnimeScrapeTypes
// > & {
//   mostPopularAnimes: MostPopularAnime[];
//   searchQuery: string;
//   searchFilters: SearchFilters;
// };

import { z } from "zod";
import {
  ScrapedAnimeCategorySchema,
  CommonAnimeScrapeTypesSchema,
} from "./animeCategory.js";
import { MostPopularAnimeSchema } from "../anime.js";
import { SearchFiltersSchema } from "../animeSearch.js";

// Define the ScrapedAnimeSearchResult schema
export const ScrapedAnimeSearchResultSchema = ScrapedAnimeCategorySchema.pick({
  animes: true,
  totalPages: true,
  hasNextPage: true,
  currentPage: true,
}).extend({
  mostPopularAnimes: z.array(MostPopularAnimeSchema),
  searchQuery: z.string(),
  searchFilters: SearchFiltersSchema,
});

// Infer the TypeScript type from the Zod schema
export type ScrapedAnimeSearchResult = z.infer<
  typeof ScrapedAnimeSearchResultSchema
>;
