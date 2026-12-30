import type { ComponentProps, ComponentType } from "react";
import PromoBanner from "./PromoBanner";
import SectionHeader from "./SectionHeader";

/**
 * Every full-width component that can be placed inside the product grid.
 *
 * To add a new type: build the component, then add one line here. Its config
 * type (and prop checking in the config file) is derived automatically.
 */
const slotComponents = {
  "promo-banner": PromoBanner,
  "section-header": SectionHeader,
} satisfies Record<string, ComponentType<never>>;

type SlotComponents = typeof slotComponents;

export type GridSlotType = keyof SlotComponents;

export type GridSlotConfig = {
  [T in GridSlotType]: {
    id: string;
    type: T;
    /** Show the slot after this many product rows (0 = before the first row). */
    afterRow: number;
    props: ComponentProps<SlotComponents[T]>;
  };
}[GridSlotType];

/** Renders the component registered for `slot.type` with its configured props. */
export function GridSlot({ slot }: { slot: GridSlotConfig }) {
  const Component = slotComponents[slot.type] as ComponentType<typeof slot.props>;
  return <Component {...slot.props} />;
}
