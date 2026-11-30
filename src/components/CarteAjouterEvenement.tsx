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
        className={`space-y-3 rounded-xl border border-teal-200 bg-teal-50 p-5 text-teal-950 ${className}`}
      >
        <h2 className="text-lg font-bold text-black">
          Vous souhaitez ajouter un événement skate ?
        </h2>
        <p>Faites connaître votre événement à toute la communauté skate en France.</p>
        <button
          type="button"
          onClick={() => setIsTallyOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          <Plus size={18} aria-hidden="true" />
          Ajouter un événement
        </button>
        <p className="text-sm text-gray-500">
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
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-100 hover:text-black focus-visible:outline-2 focus-visible:outline-teal-700"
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
