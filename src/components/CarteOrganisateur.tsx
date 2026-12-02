import { Link } from "react-router-dom";
import type { Organisateur } from "../types";
import Tag from "./Tag";

export default function CarteOrganisateur({ org }: { org: Organisateur }) {
  const infos = org.infosOrganisateur;

  return (
    <Link
      to={`/organisateurs/${org.slug}`}
      className="group block overflow-hidden rounded-xl border border-ink/15 bg-white text-inherit no-underline transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none"
    >
      {/* Image */}
      {org.featuredImage ? (
        <div className="aspect-square bg-white p-4">
          <img
            src={org.featuredImage.node.sourceUrl}
            alt={org.featuredImage.node.altText || org.title}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex aspect-square items-center justify-center bg-white p-4">
          <img
            src="/logo-skateevent.svg"
            alt=""
            className="h-full w-full object-contain saturate-0"
          />
        </div>
      )}

      <div className="p-4 flex flex-col gap-2">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {org.structures.nodes.map((s) => (
            <Tag key={s.slug}>
              {s.name}
            </Tag>
          ))}
        </div>

        {/* Nom */}
        <h2 className="text-base font-bold leading-snug group-hover:underline">
          {org.title}
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Ville */}
          {infos.orgVille && (
            <p className="text-sm text-brand-ink">{infos.orgVille}</p>
          )}
          {org.regions.nodes.map((r) => (
            <Tag key={r.slug} variant="region">
              {r.name}
            </Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
