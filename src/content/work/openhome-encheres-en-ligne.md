---
title: "OpenHome, enchères en ligne"
publishDate: 2026-09-20 00:00:00
status: MVP en développement
img: /assets/cover-openhome.jpg
img_alt: "Schéma du parcours : visite vidéo, lots, enchères, puis facture au gagnant"
description: |
  Une plateforme d'enchères en ligne pour vendre ce que contient un logement à vider, après une succession, un déménagement ou un départ en EMS.
ai_label: "Codé avec l'IA"
ai_note: "Une bonne partie du code a été écrite par Claude Code, sur mes indications. 161 des 266 commits portent sa signature. J'ai défini l'architecture et les règles métier, et j'ai validé chaque étape."
tags:
  - Astro
  - Symfony
  - API Platform
  - PostgreSQL
---

## Vendre un logement, pièce par pièce

> Voir l'objet chez lui avant d'enchérir.

Chaque vente est un logement. On le visite en vidéo, puis on parcourt la liste des lots. Tout le monde peut regarder, mais il faut un compte vérifié pour enchérir. À la clôture, chaque gagnant reçoit une seule facture pour tous ses lots.

#### Mon travail

J'ai posé l'architecture. Un seul dépôt réunit un site public en Astro, une API Symfony avec API Platform, un back-office EasyAdmin et des tâches de fond.

J'ai écrit les règles des enchères. Le palier de mise suit le prix courant et peut être ajusté pour chaque vente. Quand une offre tombe dans les dernières minutes, la vente se prolonge d'elle-même.

J'ai construit le parcours de l'acheteur, depuis l'inscription, avec vérification de l'e-mail et du téléphone, jusqu'à la facture, payable par QR-facture suisse ou par TWINT, en passant par le suivi de ses mises.

Le MVP est en cours de validation.

#### Technologies

Astro, Symfony 7.4, API Platform 4, PostgreSQL, FrankenPHP, Docker
