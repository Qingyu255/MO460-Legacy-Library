type QuoteBlockProps = {
  quote: string;
};

export function QuoteBlock({ quote }: QuoteBlockProps) {
  return (
    <blockquote className="rounded-2xl border-l-4 border-(--color-brass) bg-(--color-warm-paper) px-5 py-4 text-[1.03rem] leading-relaxed text-(--color-charcoal)">
      <p className="font-display text-[1.25rem] leading-snug text-(--color-forest)">
        “{quote}”
      </p>
    </blockquote>
  );
}
