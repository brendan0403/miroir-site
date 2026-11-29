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
 * Réalisations : une page par fichier Markdown dans src/content/realisations,
 * rendue par src/layouts/PageRealisation.astro. Les fichiers commençant par « _ » sont ignorés
 * (voir _modele.md).
 *
 * Confidentialité et exactitude :
 * - clients toujours anonymes (activité, jamais de nom ni de logo) ;
 * - un chiffre ne s'affiche en production que si `verifie: true` ;
 * - des fonctionnalités `fonctionnalitesAConfirmer: true` ne s'affichent qu'en développement ;
 * - `origine` distingue les réalisations historiques de Miroir Info des projets
 *   issus de l'expérience de l'équipe dirigeante.
 */
const realisations = defineCollection({
  loader: glob({ pattern: '**/[!_]*.md', base: './src/content/realisations' }),
  schema: z.object({
    ordre: z.number(), // ordre d'affichage : les réalisations IA en premier
    pilier: z.enum(['ia', 'automatisation', 'logiciel']),
    secteur: z.string(),
    origine: z.enum(['miroir-info', 'direction']),
    illustration: z.enum(['clubs', 'qualite', 'erp', 'gpao', 'agent', 'crm', 'contrats']),
    titreCarte: z.string(), // titre court de la carte sur /realisations
    resume: z.string().max(140), // texte court de la carte
    titreSeo: z.string().max(65),
    description: z.string().min(110).max(165),
    titre: z.string(), // H1
    accroche: z.string(),
    chiffres: z
      .array(z.object({ valeur: z.string(), libelle: z.string(), verifie: z.boolean().default(false) }))
      .default([]),
    contexte: z.array(z.string()).min(1),
    defi: z.array(z.string()).min(1),
    solution: z.array(z.string()).min(1),
    fonctionnalites: z.array(z.string()).min(3),
    fonctionnalitesAConfirmer: z.boolean().default(false),
    approche: z.array(z.string()).default([]),
    benefices: z.array(z.string()).min(3),
    conclusion: z.string(),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { expertises, realisations };
