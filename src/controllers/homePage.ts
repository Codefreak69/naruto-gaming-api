import { getHomePageData } from "@/services/homePage.ts";
import type { ScrapedHomePage } from "@/types/scrapper/homePage.ts";
import { HiAnimeError } from "@/utils/error.ts";

/**
 * Controller for handling home page related operations
 * @returns Promise<ScrapedHomePage>
 */
export async function getHomePage(): Promise<ScrapedHomePage> {
  try {
    const homePageData = await getHomePageData();
    return homePageData;
  } catch (err: any) {
    throw HiAnimeError.wrapError(err, getHomePage.name);
  }
}
