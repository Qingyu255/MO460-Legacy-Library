import { panelistsById } from "@/data/panelists";
import { wisdomCards } from "@/data/wisdom-cards";
import { Theme, WisdomCard } from "@/types/wisdom";

export function getAllWisdomCards(): WisdomCard[] {
  return wisdomCards;
}

export function getWisdomCardBySlug(slug: string): WisdomCard | undefined {
  return wisdomCards.find((card) => card.slug === slug);
}

export function getAllThemes(): Theme[] {
  const allThemes = new Set<Theme>();

  wisdomCards.forEach((card) => {
    card.themes.forEach((theme) => allThemes.add(theme));
  });

  return [...allThemes];
}

export function getAllPanelistsForFilter() {
  return Object.values(panelistsById);
}

export function getRelatedCards(card: WisdomCard): WisdomCard[] {
  return card.relatedSlugs
    .map((slug) => getWisdomCardBySlug(slug))
    .filter((item): item is WisdomCard => Boolean(item));
}

export function cardSearchIndex(card: WisdomCard): string {
  const panelist = panelistsById[card.panelist];

  return [
    card.title,
    panelist.name,
    card.lesson,
    card.context,
    card.quotes.join(" "),
    card.themes.join(" "),
  ]
    .join(" ")
    .toLowerCase();
}
