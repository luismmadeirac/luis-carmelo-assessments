import Link from "next/link";

interface CategoryFilterProps {
  categories: string[];
  /** Currently selected category, or null for "All". */
  active: string | null;
}

const PILL =
  "rounded-full border px-4 py-1.5 text-sm capitalize whitespace-nowrap transition-colors";
const PILL_ACTIVE = "border-black bg-black text-white";
const PILL_IDLE = "border-gray-300 bg-white text-gray-800 hover:border-gray-500";

/** Pill links that filter the product list via the `?category=` URL param. */
export default function CategoryFilter({ categories, active }: CategoryFilterProps) {
  const options: { label: string; value: string | null }[] = [
    { label: "All", value: null },
    ...categories.map((c) => ({ label: c, value: c })),
  ];

  return (
    <nav aria-label="Filter by category">
      <ul className="flex flex-wrap gap-2">
        {options.map(({ label, value }) => {
          const isActive = value === active;
          return (
            <li key={label}>
              <Link
                href={value ? { pathname: "/", query: { category: value } } : "/"}
                aria-current={isActive ? "true" : undefined}
                scroll={false}
                className={`${PILL} ${isActive ? PILL_ACTIVE : PILL_IDLE}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
