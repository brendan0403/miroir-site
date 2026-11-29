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

## Mise en ligne (Netlify)

Le site est déployé sur **Netlify**. Les réglages sont dans `netlify.toml` (build `npm run build`, dossier publié `dist`, fonctions dans `netlify/functions`). Version de Node : celle de `.nvmrc`.

1. Netlify : Add new project → Import an existing project → connecter le dépôt GitHub `miroir-site`. Netlify lit `netlify.toml`, rien d'autre à régler.
2. Site configuration → Environment variables : ajouter les trois variables du formulaire (voir ci-dessous), `RESEND_API_KEY` en tant que secret.
3. Domain management : ajouter `miroir.fr` (et `www.miroir.fr` en redirection), puis modifier les enregistrements DNS chez le registraire actuel comme indiqué par Netlify. Vérifiez avant que le domaine ne sert pas déjà des e-mails (enregistrements MX à conserver).

## Formulaire de contact

Le formulaire envoie chaque demande à la fonction `netlify/functions/contact.mts` (adresse `/api/contact`), qui la transmet par e-mail via [Resend](https://resend.com). Trois variables d'environnement, jamais écrites dans le code :

| Variable | Rôle |
|---|---|
| `RESEND_API_KEY` | clé API Resend (secret) |
| `CONTACT_DESTINATAIRES` | adresses qui reçoivent les demandes, séparées par des virgules |
| `CONTACT_EXPEDITEUR` | adresse d'envoi, sur un domaine vérifié dans Resend |

**En local** : `npm run dev` n'exécute pas la fonction. Le formulaire ouvre alors la messagerie du visiteur avec la demande pré-remplie. Pour tester un vrai envoi :

```bash
cp .env.example .env   # puis renseigner la clé et les adresses
npx netlify-cli dev    # sert le site et la fonction, généralement sur http://localhost:8888
```

Le fichier `.env` est exclu de git.
