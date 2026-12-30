import type { NextRequest } from "next/server";
import { getCatalog, paginateProducts } from "@/lib/catalog";

const DEFAULT_LIMIT = 6;
const MAX_LIMIT = 20;

function parseNonNegativeInt(value: string | null, fallback: number) {
  if (value === null || value === "") return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : null;
}

// GET /api/products?category=electronics&offset=0&limit=6
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const category = params.get("category");
  const offset = parseNonNegativeInt(params.get("offset"), 0);
  const limit = parseNonNegativeInt(params.get("limit"), DEFAULT_LIMIT);

  if (offset === null || limit === null || limit === 0) {
    return Response.json(
      { error: "offset must be >= 0 and limit must be a positive integer" },
      { status: 400 },
    );
  }

  try {
    const catalog = await getCatalog();
    const page = paginateProducts(catalog, {
      category,
      offset,
      limit: Math.min(limit, MAX_LIMIT),
    });
    return Response.json(page);
  } catch (error) {
    console.error("[api/products]", error);
    return Response.json(
      { error: "Unable to load products" },
      { status: 502 },
    );
  }
}
