import Link from "next/link";
import { panelistsById } from "@/data/panelists";
import { WisdomCard } from "@/types/wisdom";
import { PanelistAvatar } from "./panelist-avatar";
import { ThemePill } from "./theme-pill";

type WisdomCardPreviewProps = {
  card: WisdomCard;
};

export function WisdomCardPreview({ card }: WisdomCardPreviewProps) {
  const panelist = panelistsById[card.panelist];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-6 shadow-[0_8px_26px_rgba(23,31,28,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(23,31,28,0.08)]">
      <div className="mb-4 flex flex-wrap gap-2">
        {card.themes.slice(0, 2).map((theme) => (
          <ThemePill key={theme} label={theme} />
        ))}
      </div>

      <h3 className="font-display text-2xl leading-tight text-(--color-forest)">
        {card.title}
      </h3>

      <div className="mt-3 flex items-center gap-2.5 text-sm text-(--color-charcoal)/75">
        <PanelistAvatar src={panelist.photoUrl} name={panelist.name} sizeClassName="h-7 w-7" />
        <p>
          {panelist.name} · {card.panelistRole}
        </p>
      </div>

      <p className="mt-4 flex-1 leading-relaxed text-(--color-charcoal)/92">
        {card.lesson}
      </p>

      <p className="mt-5 rounded-xl border border-(--line-subtle) bg-(--color-ivory) px-4 py-3 text-sm italic text-(--color-charcoal)/82">
        “{card.quotes[0]}”
      </p>

      <div className="mt-6">
        <Link
          href={`/library/${card.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-(--color-forest)/20 px-4 py-2 text-sm font-semibold text-(--color-forest) transition hover:border-(--color-forest) hover:bg-(--color-sage)/25"
        >
          Read Wisdom Card
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
