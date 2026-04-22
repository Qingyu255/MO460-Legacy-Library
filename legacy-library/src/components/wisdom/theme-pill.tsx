type ThemePillProps = {
  label: string;
};

export function ThemePill({ label }: ThemePillProps) {
  return (
    <span className="inline-flex rounded-full border border-(--line-subtle) bg-(--color-warm-paper) px-3 py-1 text-xs font-medium tracking-wide text-(--color-forest)">
      {label}
    </span>
  );
}
