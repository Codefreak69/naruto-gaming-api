import { AZ_LIST_SORT_OPTIONS } from "../utils/constant.js";
import { z } from "zod";

// Base Anime Schema
export const AnimeSchema = z.object({
  id: z.string().nullable(),
  name: z.string().nullable(),
  jname: z.string().nullable(),
  poster: z.string().nullable(),
  duration: z.string().nullable(),
  type: z.string().nullable(),
  rating: z.string().nullable(),
  episodes: z.object({
    sub: z.number().nullable(),
    dub: z.number().nullable(),
  }),
});

// Common props type helper
const pickCommonAnimeProps = (schema: z.ZodObject<any>) =>
  schema.extend({
    id: schema.shape.id,
    name: schema.shape.name,
    poster: schema.shape.poster,
  });

// Top 10 Anime Schema
export const Top10AnimeSchema = pickCommonAnimeProps(AnimeSchema).extend({
  episodes: z.object({
    sub: z.number().nullable(),
    dub: z.number().nullable(),
  }),
  rank: z.number().nullable(),
  jname: z.string().nullable(),
});

// Time Period Schema
export const Top10AnimeTimePeriodSchema = z.enum(["day", "week", "month"]);

// Most Popular Anime Schema
export const MostPopularAnimeSchema = pickCommonAnimeProps(AnimeSchema).extend({
  episodes: z.object({
    sub: z.number().nullable(),
    dub: z.number().nullable(),
  }),
  type: z.string().nullable(),
  jname: z.string().nullable(),
});

// Spotlight Anime Schema
export const SpotlightAnimeSchema = MostPopularAnimeSchema.extend({
  rank: z.number().nullable(),
  description: z.string().nullable(),
  otherInfo: z.array(z.string()),
});

// Trending Anime Schema
export const TrendingAnimeSchema = pickCommonAnimeProps(AnimeSchema).extend({
  jname: z.string().nullable(),
  rank: z.number().nullable(),
});

// Other Anime Types
export const LatestEpisodeAnimeSchema = AnimeSchema;
export const TopUpcomingAnimeSchema = AnimeSchema;
export const TopAiringAnimeSchema = MostPopularAnimeSchema;
export const MostFavoriteAnimeSchema = MostPopularAnimeSchema;
export const LatestCompletedAnimeSchema = MostPopularAnimeSchema;

// Anime Character Schema
export const AnimeCharacterSchema = z.object({
  id: z.string(),
  poster: z.string(),
  name: z.string(),
  cast: z.string(),
});

// Anime Characters and Voice Actors Schema
export const AnimeCharactersAndVoiceActorsSchema = z.object({
  character: AnimeCharacterSchema,
  voiceActor: AnimeCharacterSchema,
});

// Anime Promotional Video Schema
export const AnimePromotionalVideoSchema = z.object({
  title: z.string().optional(),
  source: z.string().optional(),
  thumbnail: z.string().optional(),
});

// Anime General About Info Schema
export const AnimeGeneralAboutInfoSchema = pickCommonAnimeProps(
  AnimeSchema
).extend({
  description: z.string().nullable(),
  anilistId: z.number().nullable(),
  malId: z.number().nullable(),
  stats: z.object({
    quality: z.string().nullable(),
    duration: z.string().nullable(),
    episodes: z.object({
      sub: z.number().nullable(),
      dub: z.number().nullable(),
    }),
    rating: z.string().nullable(),
    type: z.string().nullable(),
  }),
  promotionalVideos: z.array(AnimePromotionalVideoSchema),
  charactersVoiceActors: z.array(AnimeCharactersAndVoiceActorsSchema),
});

// Recommended and Related Anime Schemas
export const RecommendedAnimeSchema = AnimeSchema;
export const RelatedAnimeSchema = MostPopularAnimeSchema;

// Season Schema
export const SeasonSchema = pickCommonAnimeProps(AnimeSchema).extend({
  isCurrent: z.boolean(),
  title: z.string().nullable(),
});

// Anime Search Suggestion Schema
export const AnimeSearchSuggestionSchema = MostPopularAnimeSchema.omit({
  episodes: true,
  type: true,
}).extend({
  moreInfo: z.array(z.string()),
});

// Anime Episode Schema
export const AnimeEpisodeSchema = z.object({
  title: z.string().nullable(),
  episodeId: z.string().nullable(),
  number: z.number(),
  isFiller: z.boolean(),
});

// Episode Server Schemas
export const SubEpisodeSchema = z.object({
  serverName: z.string(),
  serverId: z.number().nullable(),
});

export const DubEpisodeSchema = SubEpisodeSchema;
export const RawEpisodeSchema = SubEpisodeSchema;

// type ObjectToSumType<Obj> = {
//   [K in keyof Obj]: Obj[K] extends Readonly<Obj[K]> ? K : never;
// }[keyof Obj];

// export type AZListSortOptions = ObjectToSumType<typeof AZ_LIST_SORT_OPTIONS>;

export const AZListSortOptionsSchema = z.enum(
  Object.keys(AZ_LIST_SORT_OPTIONS) as [keyof typeof AZ_LIST_SORT_OPTIONS]
);
// Servers Enum Schema
export enum Servers {
  VidStreaming = "hd-1",
  MegaCloud = "megacloud",
  StreamSB = "streamsb",
  StreamTape = "streamtape",
  VidCloud = "hd-2",
  AsianLoad = "asianload",
  GogoCDN = "gogocdn",
  MixDrop = "mixdrop",
  UpCloud = "upcloud",
  VizCloud = "vizcloud",
  MyCloud = "mycloud",
  Filemoon = "filemoon",
}

// Create a Zod schema for the Servers enum
export const ServersSchema = z.enum([
  Servers.VidStreaming,
  Servers.MegaCloud,
  Servers.StreamSB,
  Servers.StreamTape,
  Servers.VidCloud,
  Servers.AsianLoad,
  Servers.GogoCDN,
  Servers.MixDrop,
  Servers.UpCloud,
  Servers.VizCloud,
  Servers.MyCloud,
  Servers.Filemoon,
]);

// Anime Categories Schema
export const AnimeCategoriesSchema = z.enum([
  "most-favorite",
  "most-popular",
  "subbed-anime",
  "dubbed-anime",
  "recently-updated",
  "recently-added",
  "top-upcoming",
  "top-airing",
  "movie",
  "special",
  "ova",
  "ona",
  "tv",
  "completed",
]);

// Anime Servers Schema
export const AnimeServersSchema = z.enum([
  "hd-1",
  "hd-2",
  "megacloud",
  "streamsb",
  "streamtape",
]);

// Type inferences (if needed)
export type Anime = z.infer<typeof AnimeSchema>;
export type Top10Anime = z.infer<typeof Top10AnimeSchema>;
export type SpotlightAnimeSchemaType = z.infer<typeof SpotlightAnimeSchema>;
export type TrendingAnimeSchemaType = z.infer<typeof TrendingAnimeSchema>;
export type AnimeGeneralAboutInfoSchemaType = z.infer<
  typeof AnimeGeneralAboutInfoSchema
>;

export type MostPopularAnime = z.infer<typeof MostPopularAnimeSchema>;
export type Top10AnimeTimePeriod = z.infer<typeof Top10AnimeTimePeriodSchema>;
export type AnimeEpisode = z.infer<typeof AnimeEpisodeSchema>;

export type AZListSortOptions = z.infer<typeof AZListSortOptionsSchema>;

export type DubEpisode = z.infer<typeof DubEpisodeSchema>;
export type SubEpisode = z.infer<typeof SubEpisodeSchema>;
export type RawEpisode = z.infer<typeof RawEpisodeSchema>;

export type AnimeSearchSuggestions = z.infer<
  typeof AnimeSearchSuggestionSchema
>;

export type Season = z.infer<typeof SeasonSchema>;
export type RelatedAnime = z.infer<typeof RelatedAnimeSchema>;
export type RecommendedAnime = z.infer<typeof RecommendedAnimeSchema>;
export type AnimeGeneralAboutInfo = z.infer<typeof AnimeGeneralAboutInfoSchema>;
export type AnimeServers = z.infer<typeof AnimeServersSchema>;
