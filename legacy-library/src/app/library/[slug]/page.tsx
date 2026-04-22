import Link from "next/link";
import { notFound } from "next/navigation";
import { PanelistAvatar } from "@/components/wisdom/panelist-avatar";
import { QuoteBlock } from "@/components/wisdom/quote-block";
import { ThemePill } from "@/components/wisdom/theme-pill";
import { WisdomCardPreview } from "@/components/wisdom/wisdom-card-preview";
import { panelistsById } from "@/data/panelists";
import {
  getAllWisdomCards,
  getRelatedCards,
  getWisdomCardBySlug,
} from "@/lib/wisdom";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllWisdomCards().map((card) => ({
    slug: card.slug,
  }));
}

export default async function WisdomCardDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const card = getWisdomCardBySlug(slug);

  if (!card) {
    notFound();
  }

  const panelist = panelistsById[card.panelist];
  const relatedCards = getRelatedCards(card);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <div className="mb-8">
        <Link
          href="/library"
          className="text-sm font-semibold text-(--color-forest)/85 underline decoration-(--color-brass) decoration-2 underline-offset-4"
        >
          ← Back to Legacy Library
        </Link>
      </div>

      <article className="grid gap-8 lg:grid-cols-[1.35fr_0.75fr] lg:items-start">
        <section className="space-y-7 rounded-3xl border border-(--line-subtle) bg-(--color-warm-paper) p-7 md:p-10">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {card.themes.map((theme) => (
                <ThemePill key={theme} label={theme} />
              ))}
            </div>
            <h1 className="font-display text-4xl leading-tight text-(--color-forest) md:text-6xl">
              {card.title}
            </h1>
            <div className="flex items-center gap-3 text-(--color-charcoal)/85">
              <PanelistAvatar
                src={panelist.photoUrl}
                name={panelist.name}
                sizeClassName="h-8 w-8"
              />
              <p>
                {panelist.name} · {card.panelistRole}
              </p>
            </div>
          </div>

          <section>
            <h2 className="font-display text-3xl text-(--color-forest)">
              Context
            </h2>
            <p className="prose-wisdom mt-3 text-(--color-charcoal)/90">
              {card.context}
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl text-(--color-forest)">
              Core Lesson
            </h2>
            <p className="prose-wisdom mt-3 text-lg text-(--color-charcoal)/92">
              {card.lesson}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl text-(--color-forest)">
              Voices from the Panel
            </h2>
            {card.quotes.map((quote) => (
              <QuoteBlock key={quote} quote={quote} />
            ))}
          </section>

          <section className="rounded-2xl border border-(--line-subtle) bg-(--color-ivory) p-6">
            <h2 className="font-display text-3xl text-(--color-forest)">
              Reflection Question
            </h2>
            <p className="mt-3 text-lg italic text-(--color-charcoal)/90">
              {card.reflectionQuestion}
            </p>
          </section>
        </section>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <section className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-6">
            <h2 className="font-display text-3xl text-(--color-forest)">
              Try this in the next 7 days
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-(--color-charcoal)/90">
              {card.actions7Days.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-6">
            <h2 className="font-display text-3xl text-(--color-forest)">
              Try this in the next month
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-(--color-charcoal)/90">
              {card.actions30Days.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-(--line-subtle) bg-(--color-faded-blue)/28 p-6">
            <h2 className="font-display text-3xl text-(--color-forest)">
              Panelist
            </h2>
            <div className="mt-3 flex items-center gap-3">
              <PanelistAvatar
                src={panelist.photoUrl}
                name={panelist.name}
                sizeClassName="h-10 w-10"
              />
              <p className="font-semibold text-(--color-charcoal)">
                {panelist.name}
              </p>
            </div>
            <p className="mt-1 text-sm text-(--color-charcoal)/80">
              {panelist.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-(--color-charcoal)/86">
              {panelist.bio}
            </p>
          </section>
        </aside>
      </article>

      {relatedCards.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-4xl text-(--color-forest)">
            Related Wisdom Cards
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {relatedCards.map((relatedCard) => (
              <WisdomCardPreview key={relatedCard.slug} card={relatedCard} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
