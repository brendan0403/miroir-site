import { getCollection } from 'astro:content';

/** En production, les contenus en brouillon sont masqués. */
const visible = (brouillon: boolean) => import.meta.env.DEV || !brouillon;

export const expertisesPubliees = async () =>
  (await getCollection('expertises', ({ data }) => visible(data.brouillon))).sort(
    (a, b) => a.data.ordre - b.data.ordre,
  );

export const realisationsPubliees = async () =>
  (await getCollection('realisations', ({ data }) => visible(data.brouillon))).sort(
    (a, b) => a.data.ordre - b.data.ordre,
  );

/** Libellés affichés des trois expertises (catégories des réalisations). */
export const libellesPiliers = {
  ia: 'Intelligence artificielle',
  automatisation: 'Automatisation',
  logiciel: 'Logiciel sur mesure',
} as const;

/** Distingue les réalisations historiques de Miroir Info des projets de l'équipe dirigeante. */
export const libellesOrigine = {
  'miroir-info': 'Réalisation historique de Miroir Info',
  direction: 'Projet issu de l’expérience de l’équipe dirigeante de Miroir',
} as const;
