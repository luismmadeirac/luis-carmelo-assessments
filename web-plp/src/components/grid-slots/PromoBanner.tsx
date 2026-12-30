import Link from "next/link";

export interface PromoBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
}

export default function PromoBanner({ eyebrow, title, description, cta }: PromoBannerProps) {
  return (
    <section className="flex flex-col rounded-lg items-start gap-3 bg-black p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex flex-col gap-1">
        {eyebrow && <p className="text-xs uppercase tracking-wide text-gray-300">{eyebrow}</p>}
        <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
        {description && <p className="text-sm text-gray-300">{description}</p>}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="shrink-0 rounded bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-200"
        >
          {cta.label}
        </Link>
      )}
    </section>
  );
}
