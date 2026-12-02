import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";

export default function CarteAjouterEvenement({ className = "" }: { className?: string }) {
  const [isTallyOpen, setIsTallyOpen] = useState(false);

  useEffect(() => {
    if (!isTallyOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsTallyOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isTallyOpen]);

  return (
    <>
      <section
        className={`space-y-3 rounded-2xl bg-brand p-5 text-ink ${className}`}
      >
        <h2 className="text-lg font-bold text-ink">
          Un contest près de chez toi ? Ajoute-le, ça prend 2 minutes.
        </h2>
        <p>
          Faites connaître votre événement à toute la communauté skate en
          France.
        </p>
        <button
          type="button"
          onClick={() => setIsTallyOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-ink motion-reduce:transition-none"
        >
          <Plus size={18} aria-hidden="true" />
          Ajouter un événement
        </button>
        <p className="text-sm text-ink">
          Je vous réponds dès la fin de session 🛹
        </p>
      </section>

      {isTallyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ajouter un événement"
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsTallyOpen(false);
          }}
        >
          <div className="relative h-[min(85vh,720px)] w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setIsTallyOpen(false)}
              aria-label="Fermer le formulaire"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-white text-ink shadow-sm transition-colors hover:bg-page motion-reduce:transition-none"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <iframe
              src="https://tally.so/r/Arvqxl"
              title="Formulaire d'ajout d'un événement Skate Event"
              className="h-full w-full border-0"
              allow="camera; microphone"
            />
          </div>
        </div>
      )}
    </>
  );
}
