/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { RouteParams } from "@/services/api.class";
import { EntityType, Format, QueryType } from "@/services/types";
import { IFindConfigProps, POPULATE_BY_TYPE, THook } from "@/types/base.types";
import { UseInfiniteQueryOptions } from "@/types/tanstack.types";

import { useEntityApiClient } from "../useApiClient";
import { toPageQueryPayload } from "../usePagination";

import { useNormalizeAndCache } from "./helpers";
import { useGetFromCache } from "./useGet";
import { useTanstackInfiniteQuery } from "./useTanstack";

const PAGE_SIZE = 20;

export const useNormalizedInfiniteQuery = <
  T extends THook["params"],
  TBasic extends THook<T>["basic"],
  P = THook<T>["populate"],
>(
  { entity, format }: THook<T>["params"],
  config?: IFindConfigProps<THook<T>["entity"]>,
  options?: Omit<
    UseInfiniteQueryOptions<
      string[],
      Error,
      string[],
      [QueryType, EntityType, string]
    >,
    "queryFn" | "queryKey" | "onSuccess"
  > & { routeParams?: RouteParams; onSuccess?: (result: TBasic[]) => void },
) => {
  const initialPaginationState = config?.initialPaginationState || {
    page: 0,
    pageSize: PAGE_SIZE,
  };
  const initialSortState = config?.initialSortState || [
    {
      field: "createdAt",
      sort: "asc",
    },
  ];
  const { onSuccess, routeParams, ...otherOptions } = options || {};
  const api = useEntityApiClient(entity);
  const normalizeAndCache = useNormalizeAndCache<string[]>(entity);
  const getFromCache = useGetFromCache(entity);
  const initialPageParams = toPageQueryPayload(
    initialPaginationState,
    initialSortState,
  );
  const { data: infiniteData, ...infiniteQuery } = useTanstackInfiniteQuery({
    queryKey: [QueryType.infinite, entity, JSON.stringify(config?.params)],
    initialPageParam: {
      limit: PAGE_SIZE,
      skip: 0,
    },
    queryFn: async ({
      pageParam = {
        limit: PAGE_SIZE,
        skip: 0,
      },
    }) => {
      const data = await api.find(
        {
          ...(config?.params || {}),
          ...initialPageParams,
          ...pageParam,
        },
        format === Format.FULL && (POPULATE_BY_TYPE[entity] as P),
        routeParams,
      );
      const { entities, result } = normalizeAndCache(data);

      if (onSuccess) {
        onSuccess(Object.values(entities[entity] as Record<string, TBasic>));
      }

      return result;
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < PAGE_SIZE) {
        return undefined;
      }

      return {
        limit: PAGE_SIZE,
        skip: allPages.length * PAGE_SIZE,
      };
    },
    ...(otherOptions || {}),
  });

  return {
    ...infiniteQuery,
    data: infiniteData
      ? {
          ...infiniteData,
          pages: (infiniteData?.pages || []).map((page) =>
            page.map((id) => getFromCache(id) as TBasic),
          ),
        }
      : undefined,
  };
};
