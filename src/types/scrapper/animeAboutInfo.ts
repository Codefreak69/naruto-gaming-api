// import {
//   type Season,
//   type RelatedAnime,
//   type RecommendedAnime,
//   type AnimeGeneralAboutInfo,
// } from "../anime.js";
// import { type ScrapedAnimeSearchResult } from "./animeSearch.js";

// export type ScrapedAnimeAboutInfo = Pick<
//   ScrapedAnimeSearchResult,
//   "mostPopularAnimes"
// > & {
//   anime: {
//     info: AnimeGeneralAboutInfo;
//     moreInfo: Record<string, string | string[]>;
//   };
//   seasons: Season[];
//   relatedAnimes: RelatedAnime[];
//   recommendedAnimes: RecommendedAnime[];
// };
// //

import { z } from "zod";
import {
  SeasonSchema,
  RelatedAnimeSchema,
  RecommendedAnimeSchema,
  AnimeGeneralAboutInfoSchema,
} from "../anime.js";
import { ScrapedAnimeSearchResultSchema } from "./animeSearch.js";

// Define the ScrapedAnimeAboutInfo schema
export const ScrapedAnimeAboutInfoSchema = ScrapedAnimeSearchResultSchema.pick({
  mostPopularAnimes: true,
}).extend({
  anime: z.object({
    info: AnimeGeneralAboutInfoSchema,
    moreInfo: z.record(z.union([z.string(), z.array(z.string())])),
  }),
  seasons: z.array(SeasonSchema),
  relatedAnimes: z.array(RelatedAnimeSchema),
  recommendedAnimes: z.array(RecommendedAnimeSchema),
});

// Infer the TypeScript type from the Zod schema
export type ScrapedAnimeAboutInfo = z.infer<typeof ScrapedAnimeAboutInfoSchema>;
