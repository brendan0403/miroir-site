---
# MODÈLE : ce fichier est ignoré (son nom commence par « _ »). Copiez-le sous un nouveau nom,
# par exemple mon-projet.md : la page sera publiée à l'adresse /realisations/mon-projet.
# Règles : client anonyme (activité seulement), aucun témoignage inventé, aucun chiffre non mesuré.
ordre: 99 # ordre d'affichage, les réalisations IA en premier
pilier: ia # ia | automatisation | logiciel
secteur: Négoce et grossistes
origine: miroir-info # miroir-info (réalisation historique) | direction (expérience de l'équipe dirigeante)
illustration: qualite # clubs | qualite | erp | gpao | agent | crm | contrats (voir IllustrationRealisation.astro)
titreCarte: Titre court de la carte
resume: Une phrase courte pour la carte de la page Réalisations (140 caractères au plus).
titreSeo: Titre pour Google, 65 caractères au plus
description: "Description pour Google, entre 110 et 165 caractères : le client anonymisé, le problème traité et la solution, en une phrase claire."
titre: Le titre de la page, formulé autour du bénéfice métier
accroche: Une phrase sous le titre.
chiffres: # facultatif : affiché en production seulement si verifie vaut true
  - valeur: "15 h"
    libelle: de saisie économisées par semaine
    verifie: false
contexte:
  - La situation de l'entreprise avant le projet.
defi:
  - Le problème métier et les objectifs.
solution:
  - Ce qui a été mis en place, décrit par son fonctionnement.
fonctionnalites:
  - Fonctionnalité 1.
  - Fonctionnalité 2.
  - Fonctionnalité 3.
fonctionnalitesAConfirmer: false # true : liste visible uniquement avec npm run dev
approche: [] # facultatif : étapes de la démarche technique
benefices:
  - Bénéfice 1.
  - Bénéfice 2.
  - Bénéfice 3.
conclusion: Une phrase de synthèse.
brouillon: true
---
