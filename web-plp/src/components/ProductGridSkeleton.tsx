import { GRID_CLASSES } from "./ProductGrid";
import ProductTileSkeleton from "./ProductTileSkeleton";

interface ProductGridSkeletonProps {
  count?: number;
}

export default function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading products…</span>
      <ul className={GRID_CLASSES}>
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex">
            <ProductTileSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}
