import { z } from "zod";

const stringQueryParam = z.string().optional();

export const AnimeSearchQueryParamsSchema = z.object({
  q: stringQueryParam,
  page: stringQueryParam,
  type: stringQueryParam,
  status: stringQueryParam,
  rated: stringQueryParam,
  score: stringQueryParam,
  season: stringQueryParam,
  language: stringQueryParam,
  start_date: stringQueryParam,
  end_date: stringQueryParam,
  sort: stringQueryParam,
  genres: stringQueryParam,
});

export const SearchFiltersSchema = AnimeSearchQueryParamsSchema.omit({
  q: true,
  page: true,
});

export const FilterKeysSchema = z
  .enum([
    "type",
    "status",
    "rated",
    "score",
    "season",
    "language",
    "sort",
    "genres",
  ])
  .optional();

export type AnimeSearchQueryParams = z.infer<
  typeof AnimeSearchQueryParamsSchema
>;
export type SearchFilters = z.infer<typeof SearchFiltersSchema>;

export type FilterKeys = z.infer<typeof FilterKeysSchema>;
