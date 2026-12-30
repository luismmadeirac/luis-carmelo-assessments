import type { Product } from "@/types/products";
import ProductTile from "./ProductTile";

interface ProductGridProps {
  products: Product[];
}

// Enough to cover the first row at the widest (4-column) layout.
const PRELOAD_COUNT = 4;

/**
 * 1 column on phones, 2 from `sm` (640px), 3 from `lg` (1024px), 4 from `xl` (1280px).
 * Shared with ProductGridSkeleton. If you change these breakpoints, update
 * TILE_IMAGE_SIZES in ProductTile to match.
 */
export const GRID_CLASSES =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className={GRID_CLASSES}>
      {products.map((product, i) => (
        <li key={product.id} className="flex">
          <ProductTile
            product={product}
            preload={i < PRELOAD_COUNT}
          />
        </li>
      ))}
    </ul>
  );
}
