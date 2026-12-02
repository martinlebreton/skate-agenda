import { Helmet } from "react-helmet-async";
import { Coffee } from "lucide-react";
import CarteAjouterEvenement from "../components/CarteAjouterEvenement";
import PageHeader from "../components/PageHeader";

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

      <PageHeader
        title="Contact"
        subtitle="Skate Event - L'app des événements skate en France"
      />

      <div className="space-y-8 text-gray-700">
        <CarteAjouterEvenement />

        <section className="space-y-3 rounded-xl border border-brand-ink/25 bg-white p-5 text-ink">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">Soutenir le projet</h2>
          </div>
          <p className="text-brand-ink">
            Vous pouvez soutenir le développement et l'hébergement de Skate
            Event en offrant un café :{" "}
          </p>
          <p>
            <a
              href="https://buymeacoffee.com/martinlebreton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2 font-semibold text-white no-underline transition-colors hover:bg-brand-ink motion-reduce:transition-none"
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
          <h2 className="text-lg font-bold text-ink">À propos</h2>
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
