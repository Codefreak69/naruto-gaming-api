import type { DubEpisode, RawEpisode, SubEpisode } from "../anime.js";

export type ScrapedEpisodeServers = {
  sub: SubEpisode[];
  dub: DubEpisode[];
  raw: RawEpisode[];
  episodeNo: number;
  episodeId: string;
};
