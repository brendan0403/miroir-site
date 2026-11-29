# Site miroir.fr : règles du projet

Site vitrine de **Miroir** (raison sociale : Miroir Info), entreprise informatique au service des PME depuis plus de 30 ans, qui élargit ses expertises à l'IA, à l'automatisation et au logiciel sur mesure. Astro + Tailwind CSS 4 + TypeScript, site 100 % statique.

## Commandes

- `npm run dev` : serveur local sur http://localhost:4321
- `npm run build` : vérification TypeScript (`astro check`) puis génération de `dist/`
- `npm run preview` : sert `dist/` en local

## Cible

PME françaises de 20 à 250 salariés (3 à 100 M€ de CA), processus métier complexes, peu de compétences informatiques en interne. Priorité : **industrie et fabrication, import-export et distribution, négoce et grossistes**. Ensuite BTP, transport et logistique, cabinets de services. Le lecteur type est un dirigeant ou un directeur administratif et financier, pas un informaticien.

## Ton éditorial

- **Vouvoiement**, toujours. Phrases courtes, verbes d'action.
- **Orienté résultat** : on vend du temps gagné, des erreurs évitées, des processus fiables. Chaque bloc répond à « qu'est-ce que le client y gagne ? ».
- **Pas de jargon** : pas de « LLM », « RAG », « no-code », « stack », « disruptif », « révolutionner ». On écrit « agent IA », « assistant connecté à vos documents », « relier vos logiciels ».
- **Ne jamais mettre en avant le fait que Miroir développe avec l'IA.** C'est un avantage interne. Le client achète un résultat, pas une méthode.
- Exemples concrets tirés du quotidien d'une PME (commandes reçues par e-mail, fichiers Excel partagés, application Access, ERP historique).
- L'historique de Miroir Info est un atout : « entreprise informatique historique, nouvelle génération d'expertises ». Jamais « start-up » ni « agence IA créée en 2026 ».
- Pas de tarifs sur le site. Les quatre niveaux (diagnostic offert, audit, réalisation, accompagnement) sont présentés sans prix. Seul le diagnostic est dit « offert ».
- Typographie française : espace avant `: ; ? !`, guillemets « », apostrophe typographique bienvenue. Pas de tiret cadratin dans les textes.

## Design system

Tous les jetons sont dans `src/styles/global.css` (bloc `@theme`). **N'utilisez jamais de couleur Tailwind brute** (`blue-600`, `gray-500`...) : uniquement les jetons.

| Jeton | Usage |
|---|---|
| `encre` | texte principal, fonds sombres (bandeau 30+ ans, CTA, pied de page) |
| `ardoise` | texte courant secondaire |
| `brume` | mentions, métadonnées |
| `ligne` | bordures |
| `nuage` | fonds de section alternés |
| `reflet` / `reflet-fonce` / `reflet-doux` | accent : boutons, liens, fonds d'icônes |
| `cuivre` | accent secondaire, rare (bordure des blocs « problèmes ») |

Polices : Manrope (`font-display`, titres) et Inter (`font-sans`, texte), auto-hébergées via Fontsource (pas d'appel à Google Fonts, plus simple pour le RGPD).

Utilitaires maison : `conteneur` (largeur max + marges), `surtitre` (petites capitales bleues au-dessus des titres), `prose-miroir` (rendu du Markdown).

Rythme des pages : alterner les fonds `blanc` → `nuage` → `encre` avec le composant `Section`, terminer par le `CTA`.

## Composants (src/components)

- `Hero` : en-tête des pages d'accueil et expertise (surtitre, H1, texte, deux boutons).
- `EnTetePage` : en-tête sobre des pages secondaires.
- `CarteExpertise` : carte avec icône, titre, texte, lien facultatif.
- `BlocCas` : carte réalisation ou cas d'usage, avec résultat chiffré.
- `CTA` : bloc d'appel à l'action final (diagnostic offert).
- `Demarche`, `Secteurs`, `FAQ` : blocs alimentés par `src/config/site.ts` ou le frontmatter.
- `ui/Section`, `ui/EnTeteSection`, `ui/Bouton`, `ui/Icone`.

Icônes : uniquement via `ui/Icone.astro` (Lucide). Pour une nouvelle icône, l'ajouter à la table `icones` de ce composant (et à `nomsIcones` dans `src/content.config.ts` si elle sert dans le Markdown).

## Contenu

- **Expertises** : `src/content/expertises/*.md`, une page par fichier, adresse `/expertises/<nom-du-fichier>`. `agents-ia.md` est la **page modèle** : copiez-la. Le schéma (`src/content.config.ts`) impose la structure : 3 problèmes, 3 à 6 solutions, 3 à 5 bénéfices, FAQ facultative, corps Markdown facultatif. Le gabarit est `src/layouts/PageExpertise.astro`.
- **Structure d'une page expertise** : Hero (titre = bénéfice client) → « Vous vous reconnaissez peut-être » (3 problèmes vécus) → « Ce que nous mettons en place » (solutions concrètes) → Bénéfices → texte libre → Démarche → Réalisations liées → FAQ → Autres expertises → CTA.
- **Réalisations** : `src/content/realisations/*.md`. `brouillon: true` masque un contenu en production (visible avec `npm run dev`). Ne publier un cas qu'avec l'accord écrit du client, ou anonymisé (« Grossiste en fournitures industrielles, 60 salariés »).
- **Infos globales** (contact, année de création, navigation, piliers, démarche, secteurs) : `src/config/site.ts`.

## SEO

- `titreSeo` ≤ 65 caractères, `description` entre 110 et 165 caractères (vérifié au build).
- Un seul H1 par page. Titres de pages formulés comme les recherches des clients (« Agents IA pour PME », « Refonte application Access »).
- Sitemap généré automatiquement, données structurées Organization et FAQPage en place.

## À compléter avant la mise en ligne

Rechercher `À COMPLÉTER` dans le code : ville, lien LinkedIn, histoire de Miroir Info, logo définitif, chiffres et fonctionnalités des réalisations à valider. Hébergement : Netlify (`netlify.toml`) ; formulaire de contact : fonction Netlify + Resend (voir README).
