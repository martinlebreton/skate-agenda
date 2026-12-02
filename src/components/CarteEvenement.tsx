import { Link } from "react-router-dom";
import type { Evenement } from "../types";
import BoutonPartagerEvenement from "./BoutonPartagerEvenement";
import { formatTarif, formatLocalisation } from "../utils/formatters";
import Bolts from "./Bolts";
import DateBadge from "./DateBadge";
import Tag from "./Tag";

export default function CarteEvenement({ evt }: { evt: Evenement }) {
  const info = evt.infoEvenement;
  const localisation = formatLocalisation(
    info.lieu,
    info.ville,
    info.departement,
  ).split(" — ");
  const [lieu, ville] = localisation;
  const altImage =
    evt.featuredImage?.node.altText ||
    [evt.title, localisation.join(", ")].filter(Boolean).join(" — ");

  return (
    <article className="group overflow-hidden rounded-xl border border-ink/15 bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md focus-within:-translate-y-0.5 focus-within:shadow-md active:scale-[0.99] motion-reduce:hover:translate-none motion-reduce:focus-within:translate-none motion-reduce:active:scale-100 motion-reduce:transition-none">
      {/* Image */}
      <Link
        to={`/agenda/${evt.slug}`}
        className="relative block h-56 overflow-hidden"
      >
        {evt.featuredImage ? (
          <img
            src={evt.featuredImage.node.sourceUrl}
            alt={altImage}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] group-focus-within:scale-[1.03] motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100 motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-page">
            <img
              src="/logo-skateevent.svg"
              alt=""
              className="h-24 w-24 object-contain saturate-0"
            />
          </div>
        )}
        <DateBadge date={info.dateDeDebut} />
      </Link>

      <div className="p-4 flex flex-col gap-2">
        {/* Tags taxonomies */}
        <div className="flex flex-wrap gap-1.5">
          {evt.typeEvts.nodes.map((t) => (
            <Tag key={t.slug}>{t.name}</Tag>
          ))}
          {evt.disciplines.nodes.map((d) => (
            <Tag key={d.slug} variant="discipline">
              {d.name}
            </Tag>
          ))}
        </div>

        {/* Titre */}
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/agenda/${evt.slug}`}
            className="min-w-0 text-inherit no-underline"
          >
            <h2 className="text-base font-bold leading-snug group-hover:underline">
              {evt.title}
            </h2>
          </Link>
          <BoutonPartagerEvenement title={evt.title} slug={evt.slug} />
        </div>

        {/* Localisation */}
        <Link
          to={`/agenda/${evt.slug}`}
          className="flex flex-col gap-2 text-inherit no-underline"
        >
          {localisation.length > 1 || localisation[0] ? (
            <p className="flex flex-wrap items-center gap-1.5 text-sm text-brand-ink">
              {lieu}
              {lieu && ville && <Bolts className="h-2 w-5 shrink-0" />}
              {ville}
            </p>
          ) : null}

          {/* Tarif */}
          {info.payant && (
            <p className="text-sm font-semibold text-ink">
              {formatTarif(info.payant, info.tarif)}
            </p>
          )}
        </Link>
      </div>
    </article>
  );
}
