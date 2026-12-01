import { useState, useMemo } from "react";
import { useOrganisateurs } from "../hooks/useOrganisateurs";
import CarteOrganisateur from "../components/CarteOrganisateur";
import { Helmet } from "react-helmet-async";
import MobileFilters from "../components/MobileFilters";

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

  const selectClass =
    "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black cursor-pointer";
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
      {/* En-tête */}
      <div className="mb-5 md:mb-8">
        <p className="mb-2 text-gray-500 md:mt-1">
          Les organisateurs d'événements skate en France
        </p>
        <div className="flex items-center gap-3">
          <img
            src="/logo-skateevent.svg"
            alt=""
            className="h-12 w-12 shrink-0 rounded-xl"
          />
          <h1 className="text-2xl font-bold tracking-tight text-teal-600 sm:text-3xl">
            Skate Event - L'annuaire
          </h1>
        </div>
      </div>

      {/* Filtres */}
      <div className="hidden md:flex flex-wrap items-center gap-3 mb-8 p-4 bg-teal-600 rounded-xl">
        {/* Recherche texte */}
        <input
          type="text"
          placeholder="Rechercher un organisateur…"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black min-w-52"
        />

        <select
          value={filtreRegion}
          onChange={(e) => setFiltreRegion(e.target.value)}
          className={selectClass}
        >
          <option value="">Toutes les régions</option>
          {regionsDisponibles.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </select>

        <select
          value={filtreStructure}
          onChange={(e) => setFiltreStructure(e.target.value)}
          className={selectClass}
        >
          <option value="">Tous les types</option>
          {structuresDisponibles.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>

        {actifCount > 0 && (
          <button
            onClick={() => {
              setFiltreRegion("");
              setFiltreStructure("");
              setRecherche("");
            }}
            className="text-sm px-3 py-2 rounded-lg border bg-black text-white hover:bg-teal-800 transition-colors"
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
          className="flex flex-col items-center justify-center gap-3 py-20 text-gray-400"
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
            <div className="text-center py-20 text-gray-400">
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
