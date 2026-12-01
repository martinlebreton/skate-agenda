import { Helmet } from "react-helmet-async";
import { Coffee } from "lucide-react";
import CarteAjouterEvenement from "../components/CarteAjouterEvenement";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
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
        <CarteAjouterEvenement />

        <section className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950 ">
          <div className="flex items-center gap-2">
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
          <p>
            Responsable de la publication : Martin Lebreton -
            martinlebreton@gmail.com
          </p>
        </section>
      </div>
    </div>
  );
}
