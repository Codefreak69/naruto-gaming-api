import { z } from "zod";

export const VideoSchema = z
  .object({
    url: z.string().url(),
    quality: z.string().optional(),
    isM3U8: z.boolean().optional(),
    size: z.number().optional(),
  })
  .passthrough();

export const SubtitleSchema = z.object({
  id: z.string().optional(),
  url: z.string(),
  lang: z.string(),
});

export const IntroSchema = z.object({
  start: z.number(),
  end: z.number(),
});

export type Video = z.infer<typeof VideoSchema>;
export type Subtitle = z.infer<typeof SubtitleSchema>;
export type Intro = z.infer<typeof IntroSchema>;
