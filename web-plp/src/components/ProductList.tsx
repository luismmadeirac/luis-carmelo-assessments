"use client";

import { useEffect, useRef } from "react";
import { PRODUCTS_PAGE_SIZE, useProducts } from "@/hooks/useProducts";
import CategoryFilter from "./CategoryFilter";
import ProductGrid from "./ProductGrid";
import ProductGridSkeleton from "./ProductGridSkeleton";
import type { GridSlotConfig } from "./grid-slots/registry";

interface ProductListProps {
  categories: string[];
  category: string | null;
  /** Full-width components placed between product rows (see config/grid-slots). */
  slots?: GridSlotConfig[];
}

/**
 * Sticky filter/count bar plus a product grid that loads the next page as the
 * user scrolls near the bottom.
 */
export default function ProductList({ categories, category, slots }: ProductListProps) {
  const {
    data,
    isPending,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useProducts(category);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage || isFetchingNextPage || isFetchNextPageError) {
      return;
    }
    // Re-created after every page load, so if the sentinel is still on screen
    // (short page / tall viewport) the observer fires again and keeps filling.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: "400px" }, // start loading a bit before the user hits the bottom
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  return (
    <div className="flex flex-col gap-4">
      <header className="sticky top-0 z-10 -mx-4 flex flex-col gap-2 border-b border-gray-200 bg-white px-4 py-3">
        <CategoryFilter categories={categories} active={category} />
        <p aria-live="polite" className="min-h-5 text-sm text-gray-600">
          {data && data.total > 0 &&
            `Showing ${data.products.length} of ${data.total} products`}
        </p>
      </header>

      {renderBody()}
    </div>
  );

  function renderBody() {
    if (isPending) {
      return <ProductGridSkeleton count={PRODUCTS_PAGE_SIZE} />;
    }

    // No data at all means the first page failed. (If a *later* page fails,
    // TanStack keeps the loaded pages in `data`, so we keep showing them below.)
    if (!data) {
      return (
        <div role="alert" className="flex flex-col items-start gap-2">
          <p>Couldn&apos;t load products.</p>
          <button type="button" onClick={() => refetch()} className="underline">
            Try again
          </button>
        </div>
      );
    }

    if (data.products.length === 0) {
      return <p>No products found.</p>;
    }

    return (
      <>
        <ProductGrid products={data.products} slots={slots} />

        {isFetchingNextPage && <ProductGridSkeleton count={4} />}

        {isFetchNextPageError && (
          <div role="alert" className="flex items-center gap-2">
            <p>Couldn&apos;t load more products.</p>
            <button type="button" onClick={() => fetchNextPage()} className="underline">
              Try again
            </button>
          </div>
        )}

        {!hasNextPage && (
          <p className="text-center text-sm text-gray-500">
            You&apos;ve reached the end.
          </p>
        )}

        <div ref={sentinelRef} aria-hidden="true" />
      </>
    );
  }
}
