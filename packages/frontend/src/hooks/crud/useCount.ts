/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { EntityType, QueryType } from "@/services/types";
import { THook } from "@/types/base.types";
import { UseQueryOptions } from "@/types/tanstack.types";

import { useEntityApiClient } from "../useApiClient";

import { useTanstackQuery } from "./useTanstack";

export const useCount = <TE extends THook["entity"]>(
  entity: TE,
  params?: THook<{ entity: TE }>["filters"],
  options?: Omit<
    UseQueryOptions<
      { count: number },
      Error,
      { count: number },
      [QueryType, EntityType, string]
    >,
    "queryFn" | "queryKey"
  >,
) => {
  const api = useEntityApiClient(entity);
  const { routeParams, ...otherOptions } = options ?? {};

  return useTanstackQuery({
    ...otherOptions,
    queryFn: () => api.count({ where: params }, routeParams),
    queryKey: [
      QueryType.count,
      entity,
      JSON.stringify({ params, routeParams }),
    ],
  });
};
