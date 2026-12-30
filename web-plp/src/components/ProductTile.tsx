import Image from "next/image";
import type { Product } from "@/types/products";
import StarRating from "./StarRating";

interface ProductTileProps {
  product: Product;
  /** Set on the first few tiles so above-the-fold images load eagerly. */
  preload?: boolean;
}

// Mirrors the ProductGrid columns (1 → 2 → 3 → 4) so the browser picks the
// right image size for each layout.
const TILE_IMAGE_SIZES =
  "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductTile({
  product,
  preload = false,
}: ProductTileProps) {
  return (
    <article className="flex w-full flex-col gap-2 border border-gray-200 rounded p-4">
      <div className="relative aspect-square w-full">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes={TILE_IMAGE_SIZES}
          className="object-contain"
          preload={preload}
        />
      </div>

      <p className="text-xs uppercase text-gray-500">{product.category}</p>
      <h2 className="font-medium line-clamp-2">{product.title}</h2>
      <StarRating rate={product.rating.rate} count={product.rating.count} />
      <p className="font-semibold">{price.format(product.price)}</p>

      <button
        type="button"
        className="mt-auto rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
      >
        Add to cart
      </button>
    </article>
  );
}
