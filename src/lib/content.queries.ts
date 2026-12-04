import { queryOptions } from "@tanstack/react-query";
import { getAdminContent, getPublicContent } from "./content.functions";

export const publicContentQueryOptions = queryOptions({
  queryKey: ["public-content"],
  queryFn: () => getPublicContent(),
  staleTime: 30_000,
});

export const adminContentQueryOptions = queryOptions({
  queryKey: ["admin-content"],
  queryFn: () => getAdminContent(),
  staleTime: 0,
});
