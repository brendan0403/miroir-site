import { getCollection } from 'astro:content';

/** En production, les contenus en brouillon sont masqués. */
const visible = (brouillon: boolean) => import.meta.env.DEV || !brouillon;

export const expertisesPubliees = async () =>
  (await getCollection('expertises', ({ data }) => visible(data.brouillon))).sort(
    (a, b) => a.data.ordre - b.data.ordre,
  );

export const realisationsPubliees = async () =>
  (await getCollection('realisations', ({ data }) => visible(data.brouillon))).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
