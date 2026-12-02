import { useState, useMemo } from "react";
import { useOrganisateurs } from "../hooks/useOrganisateurs";
import CarteOrganisateur from "../components/CarteOrganisateur";
import { Helmet } from "react-helmet-async";
import MobileFilters from "../components/MobileFilters";
import SelectPill from "../components/SelectPill";
import PageHeader from "../components/PageHeader";

export default function Annuaire() {
  const [filtreRegion, setFiltreRegion] = useState("");
  const [filtreStructure, setFiltreStructure] = useState("");
  const [recherche, setRecherche] = useState("");

  const { data: organisateurs, isLoading, isError } = useOrganisateurs();

  // Régions disponibles parmi les organisateurs
  const regionsDisponibles = useMemo(() => {
    if (!organisateurs) return [];
    const map = new Map<string, string>();
    organisateurs.forEach((org) =>
      org.regions.nodes.forEach((r) => map.set(r.slug, r.name)),
    );
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [organisateurs]);

  // Structures disponibles
  const structuresDisponibles = useMemo(() => {
    if (!organisateurs) return [];
    const map = new Map<string, string>();
    organisateurs.forEach((org) =>
      org.structures.nodes.forEach((s) => map.set(s.slug, s.name)),
    );
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [organisateurs]);

  // Filtrage
  const resultats = useMemo(
    () =>
      (organisateurs ?? [])
        .filter((org) => {
          // Uniquement les organisateurs actifs
          if (!org.infosOrganisateur.orgStatut?.includes("active"))
            return false;

          if (
            filtreRegion &&
            !org.regions.nodes.some((r) => r.slug === filtreRegion)
          )
            return false;
          if (
            filtreStructure &&
            !org.structures.nodes.some((s) => s.slug === filtreStructure)
          )
            return false;
          if (
            recherche &&
            !org.title.toLowerCase().includes(recherche.toLowerCase())
          )
            return false;
          return true;
        })
        .sort(
          (a, b) => Number(b.databaseId === 18) - Number(a.databaseId === 18),
        ),
    [organisateurs, filtreRegion, filtreStructure, recherche],
  );

  const actifCount = [filtreRegion, filtreStructure, recherche].filter(
    Boolean,
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <Helmet>
        <title>
          Annuaire des associations organisatrices d'événements skate - Skate
          Event
        </title>
        <meta
          name="description"
          content="Découvrez les associations, fédérations et skateshops qui organisent des événements skate partout en France."
        />
      </Helmet>
      <PageHeader
        title="Skate Event - L'annuaire"
        subtitle="Les organisateurs d'événements skate en France"
      />

      {/* Filtres */}
      <div className="hidden md:flex flex-wrap items-center gap-3 mb-8 p-4 bg-brand rounded-2xl">
        {/* Recherche texte */}
        <input
          type="text"
          aria-label="Rechercher un organisateur"
          placeholder="Rechercher un organisateur…"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="min-h-11 min-w-64 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm text-ink placeholder:text-gray-600"
        />

        <SelectPill
          value={filtreRegion}
          label="Filtrer par région"
          onChange={setFiltreRegion}
        >
          <option value="">Toutes les régions</option>
          {regionsDisponibles.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </SelectPill>

        <SelectPill
          value={filtreStructure}
          label="Filtrer par type de structure"
          onChange={setFiltreStructure}
        >
          <option value="">Tous les types</option>
          {structuresDisponibles.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </SelectPill>

        {actifCount > 0 && (
          <button
            onClick={() => {
              setFiltreRegion("");
              setFiltreStructure("");
              setRecherche("");
            }}
            className="min-h-11 rounded-full border-2 border-ink bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-ink motion-reduce:transition-none"
          >
            Réinitialiser ({actifCount})
          </button>
        )}
      </div>

      {/* Mobile Filters */}
      <div className="md:hidden mb-8">
        <MobileFilters
          sections={[
            {
              id: "region",
              title: "Région",
              value: filtreRegion,
              options: [
                { value: "", label: "Toutes les régions" },
                ...regionsDisponibles.map((r) => ({
                  value: r.slug,
                  label: r.name,
                })),
              ],
              onChange: setFiltreRegion,
            },
            {
              id: "structure",
              title: "Structure",
              value: filtreStructure,
              options: [
                { value: "", label: "Toutes les structures" },
                ...structuresDisponibles.map((s) => ({
                  value: s.slug,
                  label: s.name,
                })),
              ],
              onChange: setFiltreStructure,
            },
          ]}
          search={{
            title: "Rechercher",
            value: recherche,
            placeholder: "Nom d’un organisateur…",
            onChange: setRecherche,
          }}
          activeFilters={[
            ...(filtreRegion
              ? [
                  {
                    key: "region",
                    label:
                      regionsDisponibles.find((r) => r.slug === filtreRegion)
                        ?.name ?? "Région",
                    onRemove: () => setFiltreRegion(""),
                  },
                ]
              : []),
            ...(filtreStructure
              ? [
                  {
                    key: "structure",
                    label:
                      structuresDisponibles.find(
                        (s) => s.slug === filtreStructure,
                      )?.name ?? "Structure",
                    onRemove: () => setFiltreStructure(""),
                  },
                ]
              : []),
            ...(recherche
              ? [
                  {
                    key: "recherche",
                    label: `« ${recherche} »`,
                    onRemove: () => setRecherche(""),
                  },
                ]
              : []),
          ]}
          resultCount={resultats.length}
          onReset={() => {
            setFiltreRegion("");
            setFiltreStructure("");
            setRecherche("");
          }}
        />
      </div>

      {/* États */}
      {isLoading && (
        <div
          role="status"
          className="flex flex-col items-center justify-center gap-3 py-20 text-brand-ink"
        >
          <img
            src="/logo-skateevent.svg"
            alt=""
            aria-hidden="true"
            className="h-12 w-12 animate-spin rounded-xl"
          />
          <span>Chargement des organisateurs…</span>
        </div>
      )}
      {isError && (
        <div className="text-red-500 py-10 text-center">
          Erreur de chargement.
        </div>
      )}

      {/* Résultats */}
      {!isLoading && !isError && (
        <>
          <p className="text-lg text-gray-800 mb-4">
            {resultats.length} organisateur{resultats.length > 1 ? "s" : ""}
          </p>

          {resultats.length === 0 ? (
            <div className="text-center py-20 text-brand-ink">
              Aucun organisateur ne correspond à ces critères.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {resultats.map((org) => (
                <CarteOrganisateur key={org.id} org={org} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
