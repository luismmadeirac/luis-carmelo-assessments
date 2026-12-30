import ProductGrid from "@/components/ProductGrid";
import { getCatalog, paginateProducts } from "@/lib/catalog";

// Temporary: renders the first page server-side so the grid can be checked.
// Will be replaced by the infinite-scroll list backed by /api/products.
export default async function Home() {
  const catalog = await getCatalog();
  const { products } = paginateProducts(catalog, { offset: 0, limit: 8 });

  return (
    <main className="mx-auto w-full max-w-7xl p-4">
      <ProductGrid products={products} />
    </main>
  );
}
