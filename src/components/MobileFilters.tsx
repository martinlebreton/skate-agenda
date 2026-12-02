import { Filter, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import FilterPill from "./FilterPill";

export type MobileFilterOption = {
  value: string;
  label: string;
};

export type MobileFilterSection = {
  id: string;
  title: string;
  value: string;
  options: MobileFilterOption[];
  onChange: (value: string) => void;
};

export type MobileActiveFilter = {
  key: string;
  label: string;
  onRemove: () => void;
};

type Props = {
  sections: MobileFilterSection[];
  activeFilters: MobileActiveFilter[];
  resultCount: number;
  onReset: () => void;
  search?: {
    title: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
  };
  quickPills?: ReactNode;
};

export default function MobileFilters({
  sections,
  activeFilters,
  resultCount,
  onReset,
  search,
  quickPills,
}: Props) {
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.querySelector<HTMLElement>("button")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !sheetRef.current) return;
      const focusable = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const closeSheet = () => setOpen(false);

  return (
    <div className="md:hidden">
      <div className="sticky top-0 z-30 -mx-4 border-b border-ink/15 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="flex items-center gap-2">
          {!search && (
            <div className="flex h-11 min-w-0 flex-1 items-center gap-2 overflow-x-auto scrollbar-none">
              {quickPills}
            </div>
          )}
          {search && (
            <input
              type="search"
              aria-label={search.title}
              value={search.value}
              onChange={(event) => search.onChange(event.target.value)}
              placeholder={search.placeholder}
              className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-ink bg-white px-3 py-2 text-sm text-ink placeholder:text-gray-600"
            />
          )}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            className="relative flex h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 text-sm font-semibold text-ink hover:bg-page motion-reduce:transition-none"
          >
            <Filter size={16} aria-hidden="true" />
            Filtres
            {activeFilters.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-white">
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="mb-4 mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {activeFilters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={filter.onRemove}
              className="flex min-h-11 shrink-0 items-center gap-1 rounded-full border-2 border-ink bg-brand px-3 py-1.5 text-xs font-medium text-ink"
            >
              {filter.label}
              <X size={12} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-100 flex items-end bg-black/50"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSheet();
          }}
        >
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filtres"
            className="flex max-h-[85vh] w-full flex-col rounded-t-2xl bg-white text-ink shadow-2xl"
            onTouchStart={(event) => {
              touchStartY.current = event.touches[0].clientY;
            }}
            onTouchEnd={(event) => {
              if (touchStartY.current === null) return;
              const distance =
                event.changedTouches[0].clientY - touchStartY.current;
              if (distance > 90) closeSheet();
              touchStartY.current = null;
            }}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-ink/15 px-4">
              <h2 className="font-bold text-ink">Filtres</h2>
              <button
                type="button"
                onClick={closeSheet}
                aria-label="Fermer les filtres"
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-page"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5">
              {sections.map((section) => (
                <section key={section.id} className="mb-6 last:mb-0">
                  <h3 className="mb-3 text-sm font-bold text-ink">
                    {section.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {section.options.map((option) => (
                      <FilterPill
                        key={option.value || "all"}
                        label={option.label}
                        active={section.value === option.value}
                        onClick={() => section.onChange(option.value)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="flex shrink-0 gap-3 border-t border-ink/15 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
              <button
                type="button"
                onClick={onReset}
                className="min-h-11 flex-1 rounded-full border-2 border-ink bg-white px-4 py-3 text-sm font-semibold text-ink hover:bg-page"
              >
                Réinitialiser
              </button>
              <button
                type="button"
                onClick={closeSheet}
                className="min-h-11 flex-[1.5] rounded-full border-2 border-ink bg-brand px-4 py-3 text-sm font-bold text-ink"
              >
                Voir {resultCount} résultat{resultCount > 1 ? "s" : ""}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
