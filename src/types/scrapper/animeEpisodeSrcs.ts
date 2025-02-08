import { z } from "zod";
import { IntroSchema, SubtitleSchema, VideoSchema } from "../extractors.ts";

// export type ScrapedAnimeEpisodesSources = {
//   headers?: {
//     [k: string]: string;
//   };
//   intro?: Intro;
//   subtitles?: Subtitle[];
//   sources: Video[];
//   download?: string;
//   embedURL?: string;
// };

export const ScrapedAnimeEpisodesSourcesSchema = z.object({
  headers: z.record(z.string()).optional(),
  intro: IntroSchema.optional(),
  subtitles: z.array(SubtitleSchema).optional(),
  sources: z.array(VideoSchema),
  download: z.string().optional(),
  embedURL: z.string().optional(),
});

export type ScrapedAnimeEpisodesSources = z.infer<
  typeof ScrapedAnimeEpisodesSourcesSchema
>;
