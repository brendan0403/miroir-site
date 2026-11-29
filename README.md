# miroir.fr

Site vitrine de Miroir (Miroir Info) : IA, automatisation et logiciel sur mesure pour les PME.

Astro 7, Tailwind CSS 4, TypeScript. Site statique, aucun serveur à maintenir.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # vérifie les types et génère dist/
```

Node 22.23 ou plus récent est requis (voir `.nvmrc`).

Les règles de rédaction, le design system et l'organisation du contenu sont décrits dans [CLAUDE.md](CLAUDE.md). Cursor et Claude Code le lisent automatiquement.

## Pages

| Adresse | Source |
|---|---|
| `/` | `src/pages/index.astro` |
| `/expertises/accompagnement-ia` | `src/content/expertises/accompagnement-ia.md` |
| `/expertises/agents-ia` (page modèle) | `src/content/expertises/agents-ia.md` |
| `/expertises/automatisation-processus` | `src/content/expertises/automatisation-processus.md` |
| `/expertises/developpement-sur-mesure` | `src/content/expertises/developpement-sur-mesure.md` |
| `/expertises/modernisation-logiciels` | `src/content/expertises/modernisation-logiciels.md` |
| `/realisations` | `src/pages/realisations/` + `src/content/realisations/` |
| `/a-propos`, `/contact`, `/mentions-legales` | `src/pages/` |

## Mise en ligne

Le site se déploie sur n'importe quel hébergeur statique, gratuitement pour ce volume. Réglages identiques partout :

- Commande de build : `npm run build`
- Dossier publié : `dist`
- Version de Node : 22

**Cloudflare Pages** (recommandé : gratuit, rapide en France, DNS intégré) : Workers & Pages → Create → Pages → connecter le dépôt GitHub, framework « Astro ».
**Netlify** : Add new site → Import from Git. Netlify Forms peut ensuite recevoir le formulaire de contact.
**Vercel** : Add New → Project → importer le dépôt, Astro est détecté automatiquement.

Ensuite, ajouter le domaine `miroir.fr` (et `www.miroir.fr` en redirection) dans l'hébergeur, puis modifier les enregistrements DNS chez le registraire actuel du domaine comme indiqué par l'hébergeur. Pensez à vérifier avant que le domaine ne sert pas déjà des e-mails (enregistrements MX à conserver).

## Formulaire de contact

Sans configuration, le formulaire ouvre la messagerie du visiteur avec la demande pré-remplie. Pour recevoir les demandes directement, créer un formulaire chez Formspree, Web3Forms ou Netlify Forms et renseigner son adresse dans `contact.formulaireAction` (`src/config/site.ts`).
