import { Suspense } from "react";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import ProductList from "@/components/ProductList";
import { productGridSlots } from "@/config/grid-slots";
import { PRODUCTS_PAGE_SIZE } from "@/hooks/useProducts";
import { getCatalog, getCategories } from "@/lib/catalog";

type SearchParams = PageProps<"/">["searchParams"];

async function Catalog({ searchParams }: { searchParams: SearchParams }) {
  const [catalog, params] = await Promise.all([getCatalog(), searchParams]);
  const categories = getCategories(catalog);

  // Ignore repeated (?category=a&category=b) or unknown values and fall back to "All".
  const requested = typeof params.category === "string" ? params.category : null;
  const active = requested && categories.includes(requested) ? requested : null;

  // Pills are <Link>s: a soft navigation changes `category`, which swaps the
  // query key and loads that category's first page — no full page reload.
  return (
    <ProductList categories={categories} category={active} slots={productGridSlots} />
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4">
      <Suspense fallback={<ProductGridSkeleton count={PRODUCTS_PAGE_SIZE} />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
