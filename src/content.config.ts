import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const nomsIcones = z.enum([
  'ia', 'automatisation', 'logiciel', 'documents', 'conversation', 'donnees', 'photo',
  'integration', 'synchronisation', 'tableur', 'securite', 'couches', 'strategie',
  'maintenance', 'performance', 'equipe', 'relation', 'fichier', 'check',
]);

/**
 * Pages expertise : une page par fichier Markdown dans src/content/expertises.
 * Le nom du fichier devient l'adresse : agents-ia.md -> /expertises/agents-ia
 * Toutes les pages suivent la même structure, rendue par src/layouts/PageExpertise.astro.
 */
const expertises = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/expertises' }),
  schema: z.object({
    ordre: z.number(),
    pilier: z.enum(['ia', 'automatisation', 'logiciel']),
    titreCourt: z.string(), // menu et pied de page
    titreSeo: z.string().max(65), // balise <title>
    description: z.string().min(110).max(165), // meta description
    surtitre: z.string(),
    titre: z.string(), // H1, formulé en bénéfice client
    accroche: z.string(),
    problemes: z
      .array(z.object({ titre: z.string(), texte: z.string() }))
      .length(3),
    solutions: z
      .array(z.object({ titre: z.string(), texte: z.string(), icone: nomsIcones }))
      .min(3)
      .max(6),
    benefices: z.array(z.string()).min(3).max(5),
    faq: z.array(z.object({ question: z.string(), reponse: z.string() })).default([]),
    realisations: z.array(reference('realisations')).default([]),
    brouillon: z.boolean().default(false),
  }),
});

/**
 * Réalisations et cas clients. Un cas en brouillon n'apparaît qu'en développement.
 * Ne publiez un cas qu'avec l'accord écrit du client, ou anonymisé.
 */
const realisations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/realisations' }),
  schema: z.object({
    titre: z.string(),
    description: z.string().max(165),
    client: z.string(), // nom ou description anonymisée : « Grossiste en matériel électrique, 80 salariés »
    secteur: z.string(),
    pilier: z.enum(['ia', 'automatisation', 'logiciel']),
    resultat: z.string(), // le chiffre clé, ex. « 12 h gagnées par semaine »
    date: z.coerce.date(),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { expertises, realisations };
