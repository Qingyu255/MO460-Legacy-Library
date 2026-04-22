export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 md:px-10 md:py-14">
      <header className="space-y-4">
        <p className="text-sm font-semibold tracking-[0.16em] text-(--color-forest)/70 uppercase">
          About Intergenerational Connect
        </p>
        <h1 className="font-display text-5xl leading-[1.05] text-(--color-forest) md:text-6xl">
          Building intergenerational dialogue with intention
        </h1>
      </header>

      <section className="mt-8 space-y-5 rounded-2xl border border-(--line-subtle) bg-(--color-warm-paper) p-8 text-[1.04rem] leading-relaxed text-(--color-charcoal)/90">
        <p>
          Intergenerational Connect brings together Evergreen participants, BU faculty and BU
          undergraduates in conversations about leadership, work, identity,
          and adulthood.
        </p>
        <p>
          The Legacy Library is a durable handoff from those conversations: a
          curated archive of wisdom cards grounded in panelist experiences,
          translated into practical reflection and action for students.
        </p>
        <p>
          This project is designed to preserve voice, context, and humanity —
          so guidance feels lived, specific, and useful in real life.
        </p>
      </section>
    </div>
  );
}
