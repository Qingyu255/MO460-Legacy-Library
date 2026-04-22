import { LibraryBrowser } from "@/components/wisdom/library-browser";
import { getAllThemes, getAllWisdomCards } from "@/lib/wisdom";

export default function LibraryPage() {
  const cards = getAllWisdomCards();
  const themes = getAllThemes();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-14">
      <header className="mb-9 space-y-4">
        <p className="text-sm font-semibold tracking-[0.16em] text-(--color-forest)/70 uppercase">
          Legacy Library
        </p>
        <h1 className="font-display text-5xl leading-[1.05] text-(--color-forest) md:text-6xl">
          Browse Wisdom Cards
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-(--color-charcoal)/86">
          Explore lived lessons by theme, panelist, or keyword. Each card is
          grounded in Evergreen and BU faculty panel responses and designed to support
          reflection and practical action.
        </p>
      </header>

      <LibraryBrowser cards={cards} themes={themes} />
    </div>
  );
}
