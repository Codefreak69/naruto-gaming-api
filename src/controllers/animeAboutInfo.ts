// src/controllers/animeController.ts

// import { AnimeService } from "@/services/animeAboutInfo.js";
// import { ScrapedAnimeAboutInfo } from "@/types/scrapper/animeAboutInfo.js";
// import { HiAnimeError } from "@/utils/error.js";

// export class AnimeAboutController {
//   private animeService: AnimeService;

//   constructor() {
//     this.animeService = new AnimeService();
//   }

//   async getAnimeAboutInfo(animeId: string): Promise<ScrapedAnimeAboutInfo> {
//     try {
//       if (animeId.trim() === "" || animeId.indexOf("-") === -1) {
//         throw new HiAnimeError("invalid anime id", "getAnimeAboutInfo", 400);
//       }

//       const animeInfo = await this.animeService.getAnimeAboutInfo(animeId);
//       return animeInfo;
//     } catch (err: any) {
//       throw HiAnimeError.wrapError(err, "getAnimeAboutInfo");
//     }
//   }
// }

import { getAnimeAboutInfoData } from "../services/animeAboutInfo.js";
import { ScrapedAnimeAboutInfo } from "../types/scrapper/animeAboutInfo.js";
import { HiAnimeError } from "../utils/error.js";
import type { Context } from "hono";

export async function getAnimeAboutInfo(
  c: Context
): Promise<ScrapedAnimeAboutInfo> {
  try {
    const animeId = c.req.query("animeId");
    console.log("ANIME ID: ", animeId);

    if (
      !animeId ||
      typeof animeId !== "string" ||
      animeId.trim() === "" ||
      animeId.indexOf("-") === -1
    ) {
      throw new HiAnimeError("Invalid anime ID", getAnimeAboutInfo.name, 400);
    }

    const data = await getAnimeAboutInfoData(animeId);

    return data;
  } catch (err: any) {
    throw HiAnimeError.wrapError(err, getAnimeAboutInfo.name);
  }
}
