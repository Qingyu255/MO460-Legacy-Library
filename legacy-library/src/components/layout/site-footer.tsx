export function SiteFooter() {
  return (
    <footer className="border-t border-(--line-subtle) bg-(--color-warm-paper)">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 md:grid-cols-2 md:px-10">
        <div>
          <p className="font-display text-2xl text-(--color-forest)">
            Intergenerational Connect Legacy Library
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-(--color-charcoal)/85">
            A reflective archive of lived wisdom from Evergreen and BU faculty panelists to BU
            undergraduates — preserving experience, perspective, and practical
            guidance for the life ahead.
          </p>
        </div>
        <div className="md:justify-self-end">
          <p className="text-sm font-semibold tracking-[0.15em] text-(--color-charcoal)/70 uppercase">
            Project Purpose
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-(--color-charcoal)/85">
            To create meaningful intergenerational dialogue through stories,
            lessons, and actions students can carry forward.
          </p>
        </div>
      </div>
    </footer>
  );
}
