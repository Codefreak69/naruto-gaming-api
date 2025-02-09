import { getAnimeEpisodeSourcesData } from "../services/animeEpisodeSrcs.js";
import { Servers, type AnimeServers } from "../types/anime.js";
import { HiAnimeError } from "../utils/error.js";
import type { Context } from "hono";

export async function getAnimeEpisodeSourcesController(c: Context) {
  try {
    const episodeId = c.req.query("episodeId");
    const server = c.req.query("server");
    const category = c.req.query("category");

    if (!episodeId || typeof episodeId !== "string") {
      throw new HiAnimeError(
        "Episode ID is required",
        getAnimeEpisodeSourcesController.name,
        400
      );
    }

    const serverType: AnimeServers =
      (server as AnimeServers) || Servers.VidStreaming;
    const categoryType = (category as "sub" | "dub" | "raw") || "sub";

    const data = await getAnimeEpisodeSourcesData(
      episodeId,
      serverType,
      categoryType
    );

    return c.json({ success: true, data }, 200);
  } catch (err: any) {
    return c.json(
      { success: false, message: err.message },
      err.statusCode || 500
    );
  }
}
