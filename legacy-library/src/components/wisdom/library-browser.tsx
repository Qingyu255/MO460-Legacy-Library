"use client";

import { useMemo, useState } from "react";
import { panelistsById } from "@/data/panelists";
import { cardSearchIndex } from "@/lib/wisdom";
import { Theme, WisdomCard } from "@/types/wisdom";
import { WisdomCardPreview } from "./wisdom-card-preview";

type LibraryBrowserProps = {
  cards: WisdomCard[];
  themes: Theme[];
};

export function LibraryBrowser({ cards, themes }: LibraryBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedTheme, setSelectedTheme] = useState<string>("All themes");
  const [selectedPanelist, setSelectedPanelist] =
    useState<string>("All panelists");

  const panelistOptions = useMemo(
    () => [
      "All panelists",
      ...Array.from(new Set(cards.map((card) => panelistsById[card.panelist].name))),
    ],
    [cards],
  );

  const filteredCards = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();

    return cards.filter((card) => {
      const themeMatches =
        selectedTheme === "All themes" || card.themes.includes(selectedTheme as Theme);
      const panelistMatches =
        selectedPanelist === "All panelists" ||
        panelistsById[card.panelist].name === selectedPanelist;
      const queryMatches =
        lowerQuery.length === 0 || cardSearchIndex(card).includes(lowerQuery);

      return themeMatches && panelistMatches && queryMatches;
    });
  }, [cards, query, selectedPanelist, selectedTheme]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 text-sm font-medium text-(--color-charcoal)">
            Search
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search lessons, quotes, themes..."
              className="rounded-xl border border-(--line-subtle) bg-(--color-ivory) px-3 py-2.5 text-sm outline-none transition focus:border-(--color-forest)/40 focus:ring-2 focus:ring-(--color-sage)/40"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-(--color-charcoal)">
            Theme
            <select
              value={selectedTheme}
              onChange={(event) => setSelectedTheme(event.target.value)}
              className="rounded-xl border border-(--line-subtle) bg-(--color-ivory) px-3 py-2.5 text-sm outline-none transition focus:border-(--color-forest)/40 focus:ring-2 focus:ring-(--color-sage)/40"
            >
              <option>All themes</option>
              {themes.map((theme) => (
                <option key={theme} value={theme}>
                  {theme}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-(--color-charcoal)">
            Panelist
            <select
              value={selectedPanelist}
              onChange={(event) => setSelectedPanelist(event.target.value)}
              className="rounded-xl border border-(--line-subtle) bg-(--color-ivory) px-3 py-2.5 text-sm outline-none transition focus:border-(--color-forest)/40 focus:ring-2 focus:ring-(--color-sage)/40"
            >
              {panelistOptions.map((panelistName) => (
                <option key={panelistName} value={panelistName}>
                  {panelistName}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section aria-live="polite" className="space-y-4">
        <p className="text-sm text-(--color-charcoal)/80">
          Showing {filteredCards.length} of {cards.length} wisdom cards
        </p>

        {filteredCards.length === 0 ? (
          <div className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-8 text-center">
            <h3 className="font-display text-2xl text-(--color-forest)">
              No cards match your filters
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-(--color-charcoal)/85">
              Try broadening your search or resetting one filter to discover more
              perspectives from the panel.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCards.map((card) => (
              <WisdomCardPreview key={card.slug} card={card} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
