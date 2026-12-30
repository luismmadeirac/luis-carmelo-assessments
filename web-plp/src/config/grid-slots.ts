import type { GridSlotConfig } from "@/components/grid-slots/registry";

/**
 * Full-width content placed inside the product grid. Move a slot by changing
 * `afterRow`; add more by appending entries. Rows are counted in products, so
 * "after row 2" holds at every breakpoint (1–4 columns), with any filter, and
 * as infinite scroll appends more products.
 *
 * Plain data on purpose: this could later come from a CMS or feature flags.
 */
export const productGridSlots: GridSlotConfig[] = [
  {
    id: "free-shipping-promo",
    type: "promo-banner",
    afterRow: 1,
    props: {
      eyebrow: "This week only",
      title: "Free shipping on orders over $50",
      description: "No code needed. Applied automatically at checkout.",
      cta: { label: "Shop electronics", href: "/?category=electronics" },
    },
  },
];
