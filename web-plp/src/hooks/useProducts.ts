import { useInfiniteQuery } from "@tanstack/react-query";
import type { ProductPage } from "@/types/products";

export const PRODUCTS_PAGE_SIZE = 8;

export const productsQueryKey = (category: string | null) =>
  ["products", category ?? "all"] as const;

async function fetchProductsPage(
  category: string | null,
  offset: number,
  signal: AbortSignal,
): Promise<ProductPage> {
  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(PRODUCTS_PAGE_SIZE),
  });
  if (category) params.set("category", category);

  const res = await fetch(`/api/products?${params}`, { signal });
  if (!res.ok) {
    throw new Error(`Failed to load products (${res.status})`);
  }
  return res.json();
}

/**
 * Paginated products for a category (null = all), PRODUCTS_PAGE_SIZE at a time.
 * Each category gets its own cache entry, so switching back is instant.
 */
export function useProducts(category: string | null) {
  return useInfiniteQuery({
    queryKey: productsQueryKey(category),
    queryFn: ({ pageParam, signal }) =>
      fetchProductsPage(category, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
    select: (data) => ({
      products: data.pages.flatMap((page) => page.products),
      // Every page reports the same filtered total; read it from the latest one.
      total: data.pages.at(-1)?.total ?? 0,
    }),
  });
}
