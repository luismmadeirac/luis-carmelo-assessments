import { getCatalog, getCategories } from "@/lib/catalog";

// GET /api/categories -> ["electronics", "jewelery", ...]
export async function GET() {
  try {
    const catalog = await getCatalog();
    return Response.json(getCategories(catalog));
  } catch (error) {
    console.error("[api/categories]", error);
    return Response.json(
      { error: "Unable to load categories" },
      { status: 502 },
    );
  }
}
