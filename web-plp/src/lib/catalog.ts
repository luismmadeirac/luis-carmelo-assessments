import { cacheLife } from "next/cache";
import type { Product, ProductPage } from "@/types/products";

export class CatalogError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "CatalogError";
  }
}

function apiUrl(path: string): URL {
  const base = process.env.FAKE_STORE_API;
  if (!base) throw new CatalogError("FAKE_STORE_API is not set");
  return new URL(path, base.endsWith("/") ? base : `${base}/`);
}

/**
 * Fetches the full catalog. The upstream API only has 20 products and no
 * offset support, so we grab everything once (cached) and paginate locally.
 * Throws CatalogError if the products can't be retrieved.
 */
export async function getCatalog(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  let res: Response;
  try {
    res = await fetch(apiUrl("products"));
  } catch (cause) {
    throw new CatalogError("Failed to reach the products API", { cause });
  }

  if (!res.ok) {
    throw new CatalogError(`Products API responded with ${res.status}`);
  }

  const data: unknown = await res.json();
  if (!Array.isArray(data)) {
    throw new CatalogError("Products API returned an unexpected payload");
  }
  return data as Product[];
}

export interface PaginateOptions {
  category?: string | null;
  offset: number;
  limit: number;
}

/** Filters by category (if given) and returns one page of products. */
export function paginateProducts(
  catalog: Product[],
  { category, offset, limit }: PaginateOptions,
): ProductPage {
  const filtered = category
    ? catalog.filter((p) => p.category === category)
    : catalog;

  const products = filtered.slice(offset, offset + limit);
  const end = offset + products.length;

  return {
    products,
    total: filtered.length,
    nextOffset: end < filtered.length ? end : null,
  };
}

/** Unique categories present in the catalog, sorted alphabetically. */
export function getCategories(catalog: Product[]): string[] {
  return [...new Set(catalog.map((p) => p.category))].sort();
}
