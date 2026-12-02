import { useParams, Link } from "react-router-dom";
import { useEvenement } from "../hooks/useEvenements";
import {
  formatDate,
  formatMetaDescription,
  formatPeriode,
  formatTarif,
  formatLocalisation,
  INFOS_LABELS,
} from "../utils/formatters";
import LightboxImage from "../components/LightboxImage";
import BoutonPartagerEvenement from "../components/BoutonPartagerEvenement";

import MiniCarteOrganisateur from "../components/MiniCarteOrganisateur";
import { CircleHelp } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Tag from "../components/Tag";

export default function EvenementDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: evt, isLoading, isError } = useEvenement(slug!);

  if (isLoading)
    return (
      <div className="flex items-center justify-center py-40 text-brand-ink">
        Chargement…
      </div>
    );

  if (isError || !evt)
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-red-500 mb-4">Événement introuvable.</p>
        <Link to="/agenda" className="text-sm underline text-gray-500">
          ← Retour à l'agenda
        </Link>
      </div>
    );

  const metaTitle = [
    evt.title,
    evt.typeEvts.nodes[0]?.name,
    formatDate(evt.infoEvenement.dateDeDebut),
    evt.infoEvenement.ville,
    "- Skate Event",
  ]
    .filter(Boolean)
    .join(" ");

  const metaDescription = formatMetaDescription(
    evt.infoEvenement.description,
    [
      formatPeriode(evt.infoEvenement.dateDeDebut, evt.infoEvenement.dateDeFin),
      formatLocalisation(
        evt.infoEvenement.lieu,
        evt.infoEvenement.ville,
        evt.infoEvenement.departement,
      ),
      evt.infoEvenement.payant?.includes("Gratuit")
        ? "Gratuit"
        : evt.infoEvenement.tarif
          ? `À partir de ${evt.infoEvenement.tarif} €`
          : null,
    ]
      .filter(Boolean)
      .join(" · "),
  );

  const info = evt.infoEvenement;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        {evt.featuredImage && (
          <meta
            property="og:image"
            content={evt.featuredImage.node.sourceUrl}
          />
        )}
      </Helmet>
      {/* Retour */}
      <Link
        to="/agenda"
        className="mb-6 inline-flex min-h-11 items-center gap-1 text-sm text-brand-ink transition-colors hover:text-ink motion-reduce:transition-none"
      >
        ← Retour à l'agenda
      </Link>

      {/* Image + lightbox */}
      {evt.featuredImage && (
        <LightboxImage
          src={evt.featuredImage.node.sourceUrl}
          alt={evt.featuredImage.node.altText || evt.title}
          className="w-full h-64 object-cover rounded-2xl mb-6"
        />
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {evt.typeEvts.nodes.map((t) => (
          <Tag key={t.slug}>{t.name}</Tag>
        ))}
        {evt.disciplines.nodes.map((d) => (
          <Tag key={d.slug} variant="discipline">
            {d.name}
          </Tag>
        ))}
        {evt.regions.nodes.map((r) => (
          <Tag key={r.slug}>{r.name}</Tag>
        ))}
      </div>

      {/* Titre */}
      <div className="mb-6 flex items-start justify-between gap-3">
        <h1 className="min-w-0 flex-1 text-4xl font-bold tracking-tight text-brand-ink">
          {evt.title}
        </h1>
        <BoutonPartagerEvenement
          title={evt.title}
          slug={evt.slug}
          className="mt-1"
        />
      </div>

      {/* Infos clés */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 p-5 bg-white rounded-2xl">
        {/* Dates */}
        <div>
          <p className="mb-1 text-xs font-semibold uppercase text-gray-600">
            Date
          </p>
          <p className="text-sm font-medium">
            {formatPeriode(info.dateDeDebut, info.dateDeFin)}
          </p>
        </div>

        {/* Localisation */}
        {(info.lieu || info.ville) && (
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-gray-600">
              Lieu
            </p>
            <p className="text-sm font-medium">
              {formatLocalisation(info.lieu, info.ville, info.departement)}
            </p>
          </div>
        )}

        {/* Tarif */}
        {info.payant && (
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-gray-600">
              Tarif
            </p>
            <p className="text-sm font-medium">
              {formatTarif(info.payant, info.tarif)}
            </p>
          </div>
        )}

        {/* Infos pratiques */}
        {info.infosPratiques && info.infosPratiques.length > 0 && (
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-gray-600">
              Sur place
            </p>
            <div className="flex flex-wrap gap-1.5">
              {info.infosPratiques.map((cle) => (
                <span
                  key={cle}
                  className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded-full"
                >
                  {INFOS_LABELS[cle] ?? cle}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      {info.description && (
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">À propos</h2>
          <div
            className="prose prose-sm max-w-none text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: info.description }}
          />
        </div>
      )}

      {/* Infos complémentaires */}
      {info.infosComplementaires && (
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">Infos complémentaires</h2>
          <div
            className="prose prose-sm max-w-none text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: info.infosComplementaires }}
          />
        </div>
      )}

      {/* Organisateurs */}
      {info.associationsOrganisatrices?.nodes &&
        info.associationsOrganisatrices.nodes.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold mb-3">Organisé par</h2>
            <div className="flex flex-col gap-3">
              {info.associationsOrganisatrices.nodes.map((org) => (
                <MiniCarteOrganisateur key={org.id} org={org} />
              ))}
            </div>
          </div>
        )}

      <p className="mt-10 flex items-start gap-2 border-t border-gray-200 pt-5 text-xs leading-relaxed text-gray-600">
        <Link
          to="/contact#a-propos"
          className="font-medium text-gray-700 underline underline-offset-2"
        >
          <CircleHelp
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
        </Link>
        <span>Les informations affichées sont données à titre indicatif.</span>
      </p>
    </div>
  );
}
