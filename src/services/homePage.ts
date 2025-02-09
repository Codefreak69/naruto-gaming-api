import { client } from "../config/client.js";
import type { ScrapedHomePage } from "../types/scrapper/homePage.js";
import {
  extractAnimes,
  extractMostPopularAnimes,
  extractTop10Animes,
} from "../utils/cheerio-methods.js";
import { SRC_HOME_URL } from "../utils/constant.js";
import { HiAnimeError } from "../utils/error.js";
import { load, type CheerioAPI, type SelectorType } from "cheerio";

/**
 * Service for fetching and processing home page data
 * @returns Promise<ScrapedHomePage>
 */
export async function getHomePageData(): Promise<ScrapedHomePage> {
  const res: ScrapedHomePage = {
    spotlightAnimes: [],
    trendingAnimes: [],
    latestEpisodeAnimes: [],
    topUpcomingAnimes: [],
    top10Animes: {
      today: [],
      week: [],
      month: [],
    },
    topAiringAnimes: [],
    mostPopularAnimes: [],
    mostFavoriteAnimes: [],
    latestCompletedAnimes: [],
    genres: [],
  };

  try {
    const mainPage = await client.get(SRC_HOME_URL as string);
    const $: CheerioAPI = load(mainPage.data);

    await Promise.all([
      extractSpotlightAnimes($, res),
      extractTrendingAnimes($, res),
      extractOtherSections($, res),
    ]);

    return res;
  } catch (err: any) {
    throw HiAnimeError.wrapError(err, getHomePageData.name);
  }
}

/**
 * Extract spotlight animes from the page
 */
async function extractSpotlightAnimes(
  $: CheerioAPI,
  res: ScrapedHomePage
): Promise<void> {
  const spotlightSelector: SelectorType =
    "#slider .swiper-wrapper .swiper-slide";

  $(spotlightSelector).each((_, el) => {
    const otherInfo = $(el)
      .find(".deslide-item-content .sc-detail .scd-item")
      .map((_, el) => $(el).text().trim())
      .get()
      .slice(0, -1);

    res.spotlightAnimes.push({
      rank:
        Number(
          $(el)
            .find(".deslide-item-content .desi-sub-text")
            ?.text()
            .trim()
            .split(" ")[0]
            .slice(1)
        ) || null,
      id:
        $(el)
          .find(".deslide-item-content .desi-buttons a")
          ?.last()
          ?.attr("href")
          ?.slice(1)
          ?.trim() || null,
      name: $(el)
        .find(".deslide-item-content .desi-head-title.dynamic-name")
        ?.text()
        .trim(),
      description:
        $(el)
          .find(".deslide-item-content .desi-description")
          ?.text()
          ?.split("[")
          ?.shift()
          ?.trim() || null,
      poster:
        $(el)
          .find(".deslide-cover .deslide-cover-img .film-poster-img")
          ?.attr("data-src")
          ?.trim() || null,
      jname:
        $(el)
          .find(".deslide-item-content .desi-head-title.dynamic-name")
          ?.attr("data-jname")
          ?.trim() || null,
      episodes: {
        sub:
          Number(
            $(el)
              .find(
                ".deslide-item-content .sc-detail .scd-item .tick-item.tick-sub"
              )
              ?.text()
              ?.trim()
          ) || null,
        dub:
          Number(
            $(el)
              .find(
                ".deslide-item-content .sc-detail .scd-item .tick-item.tick-dub"
              )
              ?.text()
              ?.trim()
          ) || null,
      },
      type: otherInfo?.[0] || null,
      otherInfo,
    });
  });
}

/**
 * Extract trending animes from the page
 */
async function extractTrendingAnimes(
  $: CheerioAPI,
  res: ScrapedHomePage
): Promise<void> {
  const trendingSelector: SelectorType =
    "#trending-home .swiper-wrapper .swiper-slide";

  $(trendingSelector).each((_, el) => {
    res.trendingAnimes.push({
      rank: parseInt(
        $(el).find(".item .number")?.children()?.first()?.text()?.trim()
      ),
      id:
        $(el).find(".item .film-poster")?.attr("href")?.slice(1)?.trim() ||
        null,
      name: $(el)
        .find(".item .number .film-title.dynamic-name")
        ?.text()
        ?.trim(),
      jname:
        $(el)
          .find(".item .number .film-title.dynamic-name")
          ?.attr("data-jname")
          ?.trim() || null,
      poster:
        $(el)
          .find(".item .film-poster .film-poster-img")
          ?.attr("data-src")
          ?.trim() || null,
    });
  });
}

/**
 * Extract all other sections from the page
 */
async function extractOtherSections(
  $: CheerioAPI,
  res: ScrapedHomePage
): Promise<void> {
  // Latest Episodes
  const latestEpisodeSelector: SelectorType =
    "#main-content .block_area_home:nth-of-type(1) .tab-content .film_list-wrap .flw-item";
  res.latestEpisodeAnimes = extractAnimes(
    $,
    latestEpisodeSelector,
    getHomePageData.name
  );

  // Top Upcoming
  const topUpcomingSelector: SelectorType =
    "#main-content .block_area_home:nth-of-type(3) .tab-content .film_list-wrap .flw-item";
  res.topUpcomingAnimes = extractAnimes(
    $,
    topUpcomingSelector,
    getHomePageData.name
  );

  // Genres
  const genreSelector: SelectorType =
    "#main-sidebar .block_area.block_area_sidebar.block_area-genres .sb-genre-list li";
  $(genreSelector).each((_, el) => {
    res.genres.push(`${$(el).text().trim()}`);
  });

  // Most Viewed
  const mostViewedSelector: SelectorType =
    '#main-sidebar .block_area-realtime [id^="top-viewed-"]';
  $(mostViewedSelector).each((_, el) => {
    const period = $(el).attr("id")?.split("-")?.pop()?.trim();

    if (period === "day") {
      res.top10Animes.today = extractTop10Animes(
        $,
        period,
        getHomePageData.name
      );
    } else if (period === "week") {
      res.top10Animes.week = extractTop10Animes(
        $,
        period,
        getHomePageData.name
      );
    } else if (period === "month") {
      res.top10Animes.month = extractTop10Animes(
        $,
        period,
        getHomePageData.name
      );
    }
  });

  // Other Sections
  res.topAiringAnimes = extractMostPopularAnimes(
    $,
    "#anime-featured .row div:nth-of-type(1) .anif-block-ul ul li",
    getHomePageData.name
  );
  res.mostPopularAnimes = extractMostPopularAnimes(
    $,
    "#anime-featured .row div:nth-of-type(2) .anif-block-ul ul li",
    getHomePageData.name
  );
  res.mostFavoriteAnimes = extractMostPopularAnimes(
    $,
    "#anime-featured .row div:nth-of-type(3) .anif-block-ul ul li",
    getHomePageData.name
  );
  res.latestCompletedAnimes = extractMostPopularAnimes(
    $,
    "#anime-featured .row div:nth-of-type(4) .anif-block-ul ul li",
    getHomePageData.name
  );
}
