import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Coffee, Plus, X } from "lucide-react";

export default function Contact() {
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
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Helmet>
        <title>Contact - Skate Event</title>
        <meta
          name="description"
          content="Contactez Skate Event pour ajouter votre événement skate à l'agenda ou soutenir le projet."
        />
      </Helmet>

      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-teal-600">
          Contact
        </h1>
        <p className="text-gray-500 mt-1">
          Skate Event - L'app des événements skate en France
        </p>
      </header>

      <div className="space-y-8 text-gray-700">
        <section className="space-y-3 rounded-xl border border-teal-200 bg-teal-50 p-5 text-teal-950 ">
          <h2 className="text-lg font-bold text-black">
            Vous souhaitez ajouter un événement skate ?
          </h2>
          <p>
            Faites connaître votre événement à toute la communauté skate en
            France.
          </p>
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

        <section className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950 ">
          <div className="flex items-center gap-2">
            <Coffee size={20} className="text-amber-700" aria-hidden="true" />
            <h2 className="text-lg font-bold">Soutenir le projet</h2>
          </div>
          <p className="text-amber-900">
            Vous pouvez soutenir le développement et l'hébergement de Skate
            Event en offrant un café :{" "}
          </p>
          <p>
            <a
              href="https://buymeacoffee.com/martinlebreton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-4 py-2 font-semibold text-amber-900 no-underline transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-amber-700"
            >
              <Coffee size={18} aria-hidden="true" />
              M'offrir un café
            </a>
          </p>
        </section>

        <section
          className="space-y-3 border-t border-gray-200 pt-6"
          id="a-propos"
        >
          <h2 className="text-lg font-bold text-black">À propos</h2>
          <p>Skate Event est développé par pur plaisir du skate.</p>
          <p>
            Les informations des événements et des fiches organisateurs sont
            publiées à titre indicatif. Skate Event ne peut être tenu
            responsable des erreurs ou inexactitudes dans ces contenus.
          </p>
        </section>
      </div>

      {isTallyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ajouter un événement"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsTallyOpen(false);
          }}
        >
          <div className="relative h-[min(85vh,720px)] w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setIsTallyOpen(false)}
              aria-label="Fermer le formulaire"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-teal-700"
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
    </div>
  );
}
