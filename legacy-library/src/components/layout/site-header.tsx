import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Legacy Library" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--line-subtle) bg-(--color-ivory)/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="group inline-flex flex-col">
          <span className="font-display text-2xl leading-none text-(--color-forest)">
            Intergenerational Connect
          </span>
          <span className="text-xs tracking-[0.18em] text-(--color-charcoal)/70 uppercase transition group-hover:text-(--color-forest)">
            Legacy Library
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2 md:gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-(--color-charcoal) transition hover:bg-(--color-sage)/35 hover:text-(--color-forest) md:px-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
