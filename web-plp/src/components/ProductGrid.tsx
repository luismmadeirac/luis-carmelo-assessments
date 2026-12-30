import type { ReactNode } from "react";
import type { Product } from "@/types/products";
import { GridSlot, type GridSlotConfig } from "./grid-slots/registry";
import ProductTile from "./ProductTile";

interface ProductGridProps {
  products: Product[];
  /** Full-width components to place between product rows. */
  slots?: GridSlotConfig[];
}

// Enough to cover the first row at the widest (4-column) layout.
const PRELOAD_COUNT = 4;

/** Column count at the widest breakpoint (`xl:grid-cols-4`). */
const MAX_COLUMNS = 4;

/**
 * 1 column on phones, 2 from `sm` (640px), 3 from `lg` (1024px), 4 from `xl` (1280px).
 * Shared with ProductGridSkeleton. If you change these breakpoints, update
 * TILE_IMAGE_SIZES in ProductTile (and MAX_COLUMNS above) to match.
 */
export const GRID_CLASSES =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/**
 * How slots are placed: each slot is pinned to an explicit `grid-row` and spans
 * every column. CSS Grid then auto-places the product tiles around it, skipping
 * the pinned row. So "after row 2" works at any column count without measuring
 * the viewport, and keeps working as infinite scroll appends products.
 */
export default function ProductGrid({ products, slots = [] }: ProductGridProps) {
  const items: ReactNode[] = products.map((product, i) => (
    <li key={product.id} className="flex">
      <ProductTile product={product} preload={i < PRELOAD_COUNT} />
    </li>
  ));

  const placed = [...slots]
    .sort((a, b) => a.afterRow - b.afterRow)
    // Earlier slots occupy a grid row too, so each one shifts the ones after it.
    .map((slot, i) => ({ slot, gridRow: slot.afterRow + i + 1 }));

  // Insert back-to-front so earlier splice indices stay valid. DOM position only
  // affects reading/tab order (grid placement is set by `gridRow`), so we use the
  // widest layout's position as the best guess.
  for (const { slot, gridRow } of [...placed].reverse()) {
    const domIndex = Math.min(slot.afterRow * MAX_COLUMNS, items.length);
    items.splice(
      domIndex,
      0,
      <li key={`slot-${slot.id}`} className="col-span-full" style={{ gridRow }}>
        <GridSlot slot={slot} />
      </li>,
    );
  }

  return <ul className={GRID_CLASSES}>{items}</ul>;
}
