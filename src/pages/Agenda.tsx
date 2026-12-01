import { useState, useMemo } from "react";
import { useEvenements } from "../hooks/useEvenements";
import CarteEvenement from "../components/CarteEvenement";
import CarteAjouterEvenement from "../components/CarteAjouterEvenement";
import { getMoisCourant, isWeekend, isMoisCourant } from "../utils/formatters";
import { Helmet } from "react-helmet-async";
import MobileFilters from "../components/MobileFilters";
import CarteOrganisateur from "../components/CarteOrganisateur";
import { useOrganisateurs } from "../hooks/useOrganisateurs";
import type { Organisateur } from "../types";

type FiltreRapide = "" | "weekend" | "mois";

function choisirAuHasard<T>(elements: T[]): T | undefined {
  return elements[Math.floor(Math.random() * elements.length)];
}

function possedeStructure(org: Organisateur, structureRecherchee: string) {
  return org.structures.nodes.some(({ name, slug }) =>
    `${name}${slug}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .includes(structureRecherchee),
  );
}

export default function Agenda() {
  const [filtreRegion, setFiltreRegion] = useState("");
  const [filtreDiscipline, setFiltreDiscipline] = useState("");
  const [filtreType, setFiltreType] = useState("");
  const [filtreRapide, setFiltreRapide] = useState<FiltreRapide>("");

  const { data, isLoading, isError } = useEvenements();
  const {
    data: organisateurs,
    isLoading: organisateursLoading,
    isError: organisateursError,
  } = useOrganisateurs();

  const decouvertes = useMemo(() => {
    const organisateursActifs = (organisateurs ?? []).filter((org) =>
      org.infosOrganisateur.orgStatut?.includes("active"),
    );
    const selectionner = (structure: string) =>
      choisirAuHasard(
        organisateursActifs.filter((org) => possedeStructure(org, structure)),
      );

    return [
      {
        titre: "Une association",
        organisateur: selectionner("association"),
        message: "Aucune association à découvrir pour le moment.",
      },
      {
        titre: "Un skateshop",
        organisateur: selectionner("skateshop"),
        message: "Aucun skateshop à découvrir pour le moment.",
      },
      {
        titre: "Un skatepark",
        organisateur: selectionner("skatepark"),
        message: "Aucun skatepark à découvrir pour le moment.",
      },
    ];
  }, [organisateurs]);

  const moisLabel = getMoisCourant();

  const aujourdhui = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // Événements à venir uniquement, triés par date
  const evenementsAVenir = useMemo(
    () =>
      (data?.nodes ?? [])
        .filter((evt) => {
          const dateFin =
            evt.infoEvenement.dateDeFin || evt.infoEvenement.dateDeDebut;
          return new Date(dateFin) >= aujourdhui;
        })
        .sort(
          (a, b) =>
            new Date(a.infoEvenement.dateDeDebut).getTime() -
            new Date(b.infoEvenement.dateDeDebut).getTime(),
        ),
    [data, aujourdhui],
  );

  // Régions disponibles
  const regionsDisponibles = useMemo(() => {
    const map = new Map<string, string>();
    evenementsAVenir.forEach((evt) =>
      evt.regions.nodes.forEach((r) => map.set(r.slug, r.name)),
    );
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [evenementsAVenir]);

  // Disciplines disponibles
  const disciplinesDisponibles = useMemo(() => {
    const map = new Map<string, string>();
    evenementsAVenir.forEach((evt) =>
      evt.disciplines.nodes.forEach((d) => map.set(d.slug, d.name)),
    );
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [evenementsAVenir]);

  // Types disponibles
  const typesDisponibles = useMemo(() => {
    const map = new Map<string, string>();
    evenementsAVenir.forEach((evt) =>
      evt.typeEvts.nodes.forEach((t) => map.set(t.slug, t.name)),
    );
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [evenementsAVenir]);

  // Filtrage final
  const evenements = useMemo(
    () =>
      evenementsAVenir.filter((evt) => {
        const info = evt.infoEvenement;

        // Filtre rapide
        if (
          filtreRapide === "weekend" &&
          !isWeekend(info.dateDeDebut, info.dateDeFin)
        )
          return false;
        if (
          filtreRapide === "mois" &&
          !isMoisCourant(info.dateDeDebut, info.dateDeFin)
        )
          return false;

        // Filtres taxonomie
        if (
          filtreRegion &&
          !evt.regions.nodes.some((r) => r.slug === filtreRegion)
        )
          return false;
        if (
          filtreDiscipline &&
          !evt.disciplines.nodes.some((d) => d.slug === filtreDiscipline)
        )
          return false;
        if (
          filtreType &&
          !evt.typeEvts.nodes.some((t) => t.slug === filtreType)
        )
          return false;

        return true;
      }),
    [
      evenementsAVenir,
      filtreRapide,
      filtreRegion,
      filtreDiscipline,
      filtreType,
    ],
  );

  const selectClass =
    "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black cursor-pointer";
  const actifCount = [
    filtreRegion,
    filtreDiscipline,
    filtreType,
    filtreRapide,
  ].filter(Boolean).length;

  const btnRapide = (valeur: FiltreRapide, label: string) => (
    <button
      onClick={() => setFiltreRapide((v) => (v === valeur ? "" : valeur))}
      className={`text-sm px-3 py-2 rounded-lg border transition-colors ${
        filtreRapide === valeur
          ? "bg-black text-white border-black"
          : "border text-teal-100 bg-teal-600 hover:bg-teal-800"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <Helmet>
        <title>Agenda des événements skate en France - Skate Event</title>
        <meta
          name="description"
          content="Retrouvez tous les événements skate à venir en France : contests, battles, sessions, initiations. Filtrez par région et discipline."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* En-tête */}
        <div className="mb-5">
          <p className="mb-2 text-gray-500 md:mt-1">
            Les événements skate à venir partout en France
          </p>
          <div className="flex items-center gap-3">
            <img
              src="/logo-skateevent.svg"
              alt=""
              className="h-12 w-12 shrink-0 rounded-xl"
            />
            <h1 className="text-2xl font-bold tracking-tight text-teal-600 sm:text-3xl">
              Skate Event - L'agenda
            </h1>
          </div>
        </div>

        {/* Filtres */}
        <div className="hidden md:flex flex-wrap items-center gap-3 mb-8 p-4 bg-teal-600 rounded-xl">
          {/* Filtres rapides */}
          {btnRapide("weekend", "Ce week-end")}
          {btnRapide("mois", `En ${moisLabel}`)}

          <div className="w-px h-6 bg-gray-200 mx-1" />

          {/* Filtres taxonomie */}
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
            value={filtreDiscipline}
            onChange={(e) => setFiltreDiscipline(e.target.value)}
            className={selectClass}
          >
            <option value="">Toutes les disciplines</option>
            {disciplinesDisponibles.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>

          <select
            value={filtreType}
            onChange={(e) => setFiltreType(e.target.value)}
            className={selectClass}
          >
            <option value="">Tous les types</option>
            {typesDisponibles.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>

          {actifCount > 0 && (
            <button
              onClick={() => {
                setFiltreRegion("");
                setFiltreDiscipline("");
                setFiltreType("");
                setFiltreRapide("");
              }}
              className="text-sm px-3 py-2 rounded-lg border bg-teal-900 text-white hover:bg-teal-800 transition-colors"
            >
              Effacer ({actifCount})
            </button>
          )}
        </div>

        {/* Filtres mobiles */}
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
                id: "discipline",
                title: "Discipline",
                value: filtreDiscipline,
                options: [
                  { value: "", label: "Toutes les disciplines" },
                  ...disciplinesDisponibles.map((d) => ({
                    value: d.slug,
                    label: d.name,
                  })),
                ],
                onChange: setFiltreDiscipline,
              },
              {
                id: "type",
                title: "Type d'événement",
                value: filtreType,
                options: [
                  { value: "", label: "Tous les types" },
                  ...typesDisponibles.map((t) => ({
                    value: t.slug,
                    label: t.name,
                  })),
                ],
                onChange: setFiltreType,
              },
            ]}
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
              ...(filtreDiscipline
                ? [
                    {
                      key: "discipline",
                      label:
                        disciplinesDisponibles.find(
                          (d) => d.slug === filtreDiscipline,
                        )?.name ?? "Discipline",
                      onRemove: () => setFiltreDiscipline(""),
                    },
                  ]
                : []),
              ...(filtreType
                ? [
                    {
                      key: "type",
                      label:
                        typesDisponibles.find((t) => t.slug === filtreType)
                          ?.name ?? "Type",
                      onRemove: () => setFiltreType(""),
                    },
                  ]
                : []),
            ]}
            resultCount={evenements.length}
            onReset={() => {
              setFiltreRegion("");
              setFiltreDiscipline("");
              setFiltreType("");
              setFiltreRapide("");
            }}
            quickPills={
              <>
                <button
                  type="button"
                  aria-pressed={filtreRapide === "weekend"}
                  onClick={() =>
                    setFiltreRapide((value) =>
                      value === "weekend" ? "" : "weekend",
                    )
                  }
                  className={`flex h-10 shrink-0 items-center rounded-full border px-3 text-sm font-semibold ${
                    filtreRapide === "weekend"
                      ? "border-teal-400 bg-teal-400 text-gray-950"
                      : "border-gray-200 bg-white text-gray-700"
                  }`}
                >
                  Ce week-end
                </button>
                <button
                  type="button"
                  aria-pressed={filtreRapide === "mois"}
                  onClick={() =>
                    setFiltreRapide((value) => (value === "mois" ? "" : "mois"))
                  }
                  className={`flex h-10 shrink-0 items-center rounded-full border px-3 text-sm font-semibold ${
                    filtreRapide === "mois"
                      ? "border-teal-400 bg-teal-400 text-gray-950"
                      : "border-gray-200 bg-white text-gray-700"
                  }`}
                >
                  {moisLabel}
                </button>
              </>
            }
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
            <span>Chargement des événements…</span>
          </div>
        )}
        {isError && (
          <div className="text-red-500 py-10 text-center">
            Erreur de chargement des événements.
          </div>
        )}

        {/* Résultats */}
        {!isLoading && !isError && (
          <>
            <p className="text-lg text-gray-800 mb-4">
              {evenements.length} événement{evenements.length > 1 ? "s" : ""}
            </p>

            {evenements.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                Aucun événement à venir ne correspond à ces filtres.
              </div>
            ) : (
              <div
                role="region"
                aria-label="Événements à venir"
                tabIndex={0}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-2 focus-visible:outline-teal-700 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:snap-none md:pb-0 lg:grid-cols-3"
              >
                {evenements.map((evt) => (
                  <div
                    key={evt.id}
                    className="w-[82%] shrink-0 snap-start md:w-auto md:shrink"
                  >
                    <CarteEvenement evt={evt} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-10 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-6">
          {decouvertes.map(({ titre, organisateur, message }) => (
            <section key={titre} className="space-y-3">
              <h2 className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Découvrez
                </span>
                <span className="text-xl font-bold text-rose-400">{titre}</span>
              </h2>
              {organisateursLoading ? (
                <p className="text-sm text-gray-400">
                  Chargement des recommandations…
                </p>
              ) : organisateursError ? (
                <p className="text-sm text-red-500">
                  Erreur de chargement des organisateurs.
                </p>
              ) : organisateur ? (
                <CarteOrganisateur org={organisateur} />
              ) : (
                <p className="text-sm text-gray-400">{message}</p>
              )}
            </section>
          ))}
        </div>

        <CarteAjouterEvenement className="mt-8" />

        <section className="space-y-4 border-t border-gray-200 pt-6 mt-10">
          <h2 className="text-xl font-bold text-black">
            Liste des contests et événements skate en France
          </h2>
          <p>
            Depuis plusieurs années, la scène skate française connaît une
            dynamique exceptionnelle. Des contests locaux organisés par des
            associations passionnées aux championnats régionaux rassemblant les
            meilleurs riders, les événements skate se multiplient partout en
            France. Street, bowl, rampe, park ou best trick : chaque discipline
            possède sa propre énergie, son public et ses acteurs engagés.
            Pourtant, il restait difficile de retrouver facilement l’ensemble
            des compétitions et rassemblements dans un seul espace dédié à la
            culture skate.
          </p>
          <p>
            Lancée début 2026, SkateEvent est une application pensée pour
            centraliser et promouvoir tous les événements skate en France. Mon
            objectif est simple : permettre aux riders, clubs, associations,
            bénévoles et passionnés de découvrir rapidement les contests et
            compétitions organisés près de chez eux ou partout sur le
            territoire. Grâce à une plateforme claire, une web app de skate,
            SkateEvent facilite l’accès aux informations essentielles : dates,
            lieux, formats, catégories, inscriptions, résultats et
            organisateurs. Tu as dans la poche un véritable agenda national du
            skateboard, constamment mis à jour et accessible à tous.
          </p>
          <p>
            Que vous soyez amateur de skate street, adepte du bowl, passionné de
            mini-rampe ou compétiteur confirmé, SkateEvent met en avant une
            grande diversité d’événements. La plateforme valorise autant les
            petites compétitions locales qui font vivre les skateparks que les
            grands rendez-vous régionaux et nationaux. Derrière chaque
            événement, il y a des bénévoles, des collectifs, des associations de
            skate et des structures qui travaillent toute l’année pour faire
            évoluer la scène skate française. SkateEvent souhaite leur offrir
            une visibilité durable et contribuer au développement d’une
            communauté plus connectée.
          </p>
          <p>
            Autre ambition à long terme : devenir la référence des événements
            skate en France. En centralisant les contests, démonstrations, jams,
            compétitions officielles et rassemblements associatifs, nous voulons
            créer un véritable agenda national du skateboard. Riders débutants
            ou expérimentés pourront ainsi découvrir de nouveaux spots,
            rencontrer d’autres pratiquants et participer plus facilement aux
            événements qui animent la culture skate et savoir où rouler ce
            week-end.
          </p>
          <p>
            SkateEvent s’adresse également aux organisateurs. Vous organisez une
            compétition street, un contest bowl, une jam session ou un
            championnat régional ? La plateforme vous permet de diffuser votre
            événement auprès d’une communauté engagée et passionnée. Je crois
            que chaque événement mérite d’être vu, partagé et soutenu, quelle
            que soit sa taille.
          </p>

          <h3 className="pt-2 text-lg font-bold text-black">
            Vision pour la scène skate en France
          </h3>
          <p>
            La scène skate française évolue grâce à celles et ceux qui
            organisent, construisent, jugent, roulent et transmettent cette
            culture au quotidien. Compétition, Skateapark, Skateshop, salle de
            spectacle,... les acteurs sont nombreux. Avec SkateEvent, je
            souhaite créer un outil moderne capable de rassembler tous ces
            acteurs autour d’une même passion : la planche à roulettes.
          </p>
        </section>
      </div>
    </>
  );
}
