---
title: OpenHome
publishDate: 2026-09-20 00:00:00
status: MVP en développement
img: /assets/cover-openhome.jpg
img_alt: "Schéma du parcours : visite vidéo, lots, enchères, puis facture au gagnant"
description: |
  Une plateforme d'enchères en ligne pour vendre le contenu d'un logement à vider : succession, déménagement ou départ en EMS.
ai_label: "Codé avec l'IA"
ai_note: "Une grande partie du code a été écrite par Claude Code, à partir de mes demandes : 161 des 266 commits sont cosignés par l'IA. J'ai défini l'architecture et les règles métier, et j'ai validé chaque étape."
tags:
  - Astro
  - Symfony
  - API Platform
  - PostgreSQL
---

## Vendre un logement, pièce par pièce

> Voir l'objet dans son contexte avant d'enchérir

Chaque vente correspond à un logement, présenté avec une vidéo de visite et une liste de lots. Les acheteurs consultent librement, puis enchérissent avec un compte vérifié. À la clôture, chaque gagnant reçoit une seule facture pour tous ses lots.

#### Mon travail

- **Architecture** : un dépôt unique avec un site public en Astro et une API Symfony avec API Platform, un back-office EasyAdmin et des tâches de fond.
- **Règles d'enchères** : paliers de mise selon le prix courant, personnalisables par vente, et prolongation automatique quand une offre arrive dans les dernières minutes.
- **Parcours acheteur** : inscription avec vérification de l'e-mail et du téléphone, suivi des mises et facture avec QR-facture suisse ou TWINT.

Le MVP est en cours de validation.

#### Technologies

Astro, Symfony 7.4, API Platform 4, PostgreSQL, FrankenPHP, Docker
