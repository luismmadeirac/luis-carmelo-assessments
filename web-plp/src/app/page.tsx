import { Suspense } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getCatalog, getCategories, paginateProducts } from "@/lib/catalog";

const PAGE_SIZE = 8;

type SearchParams = PageProps<"/">["searchParams"];

// Temporary: renders the first page server-side so the grid can be checked.
// Will be replaced by the infinite-scroll list backed by /api/products.
async function Catalog({ searchParams }: { searchParams: SearchParams }) {
  const [catalog, params] = await Promise.all([getCatalog(), searchParams]);
  const categories = getCategories(catalog);

  // Ignore repeated (?category=a&category=b) or unknown values and fall back to "All".
  const requested = typeof params.category === "string" ? params.category : null;
  const active = requested && categories.includes(requested) ? requested : null;

  const { products } = paginateProducts(catalog, {
    category: active,
    offset: 0,
    limit: PAGE_SIZE,
  });

  return (
    <>
      <CategoryFilter categories={categories} active={active} />
      <ProductGrid products={products} />
    </>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4">
      <Suspense fallback={<ProductGridSkeleton count={PAGE_SIZE} />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
