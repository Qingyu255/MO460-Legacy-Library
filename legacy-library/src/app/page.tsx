import Link from "next/link";
import { PanelistAvatar } from "@/components/wisdom/panelist-avatar";
import { ThemePill } from "@/components/wisdom/theme-pill";
import { WisdomCardPreview } from "@/components/wisdom/wisdom-card-preview";
import { panelists } from "@/data/panelists";
import { getAllThemes, getAllWisdomCards } from "@/lib/wisdom";

export default function Home() {
  const cards = getAllWisdomCards();
  const featuredCards = cards.slice(0, 4);
  const themes = getAllThemes();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <section className="paper-panel texture-soft rounded-3xl px-8 py-14 md:px-12 md:py-18">
        <p className="text-sm font-semibold tracking-[0.18em] text-(--color-forest)/75 uppercase">
          Intergenerational Connect · Legacy Library
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.05] text-(--color-forest) md:text-7xl">
          Advice for the life you&apos;re building, from people who have lived
          through change.
        </h1>
        <p className="prose-wisdom mt-6 max-w-3xl text-lg text-(--color-charcoal)/88 md:text-xl">
          The Intergenerational Legacy Library preserves lived reflections from Evergreen and BU faculty
          panelists for BU undergraduates — practical wisdom on work,
          relationships, confidence, leadership, and becoming the person you
          want to be.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/library"
            className="rounded-full bg-(--color-forest) px-6 py-3 text-sm font-semibold text-(--color-ivory) transition hover:bg-(--color-forest)/90"
          >
            Explore the Legacy Library
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-(--line-subtle) bg-(--color-ivory) px-6 py-3 text-sm font-semibold text-(--color-forest) transition hover:bg-(--color-sage)/35"
          >
            About the Project
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-8 md:grid-cols-[1.35fr_1fr]">
        <article className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-8">
          <h2 className="font-display text-4xl text-(--color-forest)">
            Why this exists
          </h2>
          <p className="prose-wisdom mt-4 text-(--color-charcoal)/88">
            College can feel like pressure to know everything now. The Legacy
            Library offers another perspective: adulthood is iterative. Careers
            evolve, confidence is built, and purpose becomes clearer through
            action.
          </p>
          <p className="prose-wisdom mt-4 text-(--color-charcoal)/88">
            These cards are designed for reflection and practice — not abstract
            inspiration. Each one includes context, a core lesson, a reflection
            prompt, and concrete next steps.
          </p>
        </article>

        <aside className="rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-8">
          <h2 className="font-display text-3xl text-(--color-forest)">
            Voices in this archive
          </h2>
          <ul className="mt-5 space-y-4">
            {panelists.map((panelist) => (
              <li key={panelist.id} className="flex items-start gap-3">
                <PanelistAvatar
                  src={panelist.photoUrl}
                  name={panelist.name}
                  sizeClassName="h-9 w-9"
                />
                <div>
                  <p className="font-semibold text-(--color-charcoal)">
                    {panelist.name}
                  </p>
                  <p className="text-sm text-(--color-charcoal)/78">
                    {panelist.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl text-(--color-forest) md:text-5xl">
            Featured Wisdom Cards
          </h2>
          <Link
            href="/library"
            className="text-sm font-semibold text-(--color-forest) underline decoration-(--color-brass) decoration-2 underline-offset-4"
          >
            View all cards
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featuredCards.map((card) => (
            <WisdomCardPreview key={card.slug} card={card} />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-8">
        <h2 className="font-display text-4xl text-(--color-forest)">
          Browse by theme
        </h2>
        <p className="mt-3 max-w-3xl text-(--color-charcoal)/85">
          Start with what you are navigating right now — confidence, burnout,
          career choices, leadership, or community.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {themes.map((theme) => (
            <ThemePill key={theme} label={theme} />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-(--line-subtle) bg-(--color-faded-blue)/30 px-8 py-12 text-center">
        <p className="font-display text-4xl leading-tight text-(--color-forest) md:text-5xl">
          Read slowly. Reflect honestly. Carry one lesson forward.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-(--color-charcoal)/85">
          This library is meant to be revisited across semesters and life
          stages. Choose one card, answer its reflection question, and try one
          action this week.
        </p>
        <Link
          href="/library"
          className="mt-8 inline-flex rounded-full bg-(--color-forest) px-6 py-3 text-sm font-semibold text-(--color-ivory) transition hover:bg-(--color-forest)/90"
        >
          Start exploring
        </Link>
      </section>
    </div>
  );
}
