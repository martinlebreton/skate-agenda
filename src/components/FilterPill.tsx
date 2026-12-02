type Props = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export default function FilterPill({ label, active, onClick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center rounded-full border-2 px-4 text-sm font-medium transition-colors motion-reduce:transition-none ${
        active
          ? "border-ink bg-brand text-ink"
          : "border-ink bg-white text-ink hover:bg-page"
      }`}
    >
      {label}
    </button>
  );
}
