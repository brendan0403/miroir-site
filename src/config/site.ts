/**
 * Informations globales du site.
 * Les valeurs marquées À COMPLÉTER doivent être renseignées avant la mise en ligne.
 */
export const site = {
  marque: 'Miroir',
  raisonSociale: 'Miroir Info',
  url: 'https://miroir.fr',
  promesse:
    "Nous accompagnons les PME dans leur transformation numérique grâce à l'intelligence artificielle, l'automatisation et la conception de logiciels sur mesure.",
  anneeCreation: 1994, // À COMPLÉTER : année de création réelle de Miroir Info
  contact: {
    email: 'contact@miroir.fr', // À COMPLÉTER
    telephone: '', // À COMPLÉTER, ex. '+33 1 23 45 67 89'
    ville: '', // À COMPLÉTER, ex. 'Lyon'
    // Lien de prise de rendez-vous (Cal.com, Calendly...). Laisser vide pour le masquer.
    rendezVous: '',
    // Point de réception du formulaire de contact (Formspree, Web3Forms, Netlify Forms...).
    // Laisser vide : le formulaire ouvre alors la messagerie du visiteur.
    formulaireAction: '',
  },
  linkedin: '', // À COMPLÉTER
};

/** Nombre d'années d'expérience affiché sur le site (« 30+ ans »). */
export const anneesExperience = () => {
  const annees = new Date().getFullYear() - site.anneeCreation;
  return Math.floor(annees / 5) * 5; // arrondi à la tranche de 5 inférieure
};

export const navigation = [
  { libelle: 'Expertises', href: '/#expertises' },
  { libelle: 'Réalisations', href: '/realisations' },
  { libelle: 'À propos', href: '/a-propos' },
  { libelle: 'Contact', href: '/contact' },
] as const;

/** Les trois piliers de l'offre, utilisés par l'accueil et le pied de page. */
export const piliers = [
  {
    id: 'ia',
    titre: 'Intelligence artificielle',
    sousTitre: 'Agents et applications IA',
    texte:
      "Agents métier, assistants internes, analyse de documents et d'images : l'IA appliquée à vos données et à vos processus.",
    icone: 'ia',
    href: '/expertises/agents-ia',
  },
  {
    id: 'automatisation',
    titre: 'Automatisation',
    sousTitre: 'Processus et intégrations',
    texte:
      'Moins de ressaisies, des logiciels qui communiquent entre eux et des tâches administratives qui se font toutes seules.',
    icone: 'automatisation',
    href: '/expertises/automatisation-processus',
  },
  {
    id: 'logiciel',
    titre: 'Logiciel sur mesure',
    sousTitre: 'Applications métier',
    texte:
      'Applications web et mobiles, modernisation de vos logiciels historiques et alternatives aux SaaS mal adaptés.',
    icone: 'logiciel',
    href: '/expertises/developpement-sur-mesure',
  },
] as const;

/** Les quatre niveaux d'engagement. Les tarifs ne sont pas affichés sur le site. */
export const demarche = [
  {
    etape: '01',
    titre: 'Diagnostic offert',
    duree: '30 à 60 minutes',
    texte: 'Un échange avec la direction pour comprendre vos enjeux et repérer les premières opportunités.',
  },
  {
    etape: '02',
    titre: 'Audit et feuille de route',
    duree: '1 à 3 journées',
    texte: 'Analyse de vos processus, entretiens avec les équipes, estimation des gains et plan d’action priorisé.',
  },
  {
    etape: '03',
    titre: 'Réalisation',
    duree: 'Au projet',
    texte: 'Conception, développement, intégration à vos outils, tests, formation des utilisateurs et mise en production.',
  },
  {
    etape: '04',
    titre: 'Accompagnement',
    duree: 'Abonnement mensuel',
    texte: 'Maintenance, supervision, évolutions et conseil pour que la solution continue de produire des résultats.',
  },
] as const;

export const secteurs = [
  { titre: 'Industrie et fabrication', exemples: 'GPAO, contrôle qualité, planification', icone: 'industrie' },
  { titre: 'Import-export et distribution', exemples: 'Commandes, stocks, documents', icone: 'distribution' },
  { titre: 'Négoce et grossistes', exemples: 'Devis, catalogues, saisie de commandes', icone: 'negoce' },
  { titre: 'Construction et BTP', exemples: 'Analyse de documents, chiffrage, suivi', icone: 'btp' },
  { titre: 'Transport et logistique', exemples: 'Planification, documents de transport', icone: 'transport' },
  { titre: 'Cabinets de services', exemples: 'Reporting, tâches administratives', icone: 'services' },
] as const;
