import { type AnimeEpisode } from "../anime.ts";

export type ScrapedAnimeEpisodes = {
  totalEpisodes: number;
  episodes: AnimeEpisode[];
};
