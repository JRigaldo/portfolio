---
title: Plateforme multi-boutiques
publishDate: 2026-12-10 00:00:00
img: /assets/cover-plateforme.jpg
img_alt: Plateforme e-commerce et blog multi-boutiques
description: |
  Une seule API Symfony pour plusieurs boutiques : site public, back-office React et application mobile React Native. Conçue d'abord pour un antiquaire, elle est en préproduction, avec un deuxième site en cours d'intégration.
ai_label: "Codé avec l'IA"
ai_note: "Une grande partie du code a été écrite par Claude Code, à partir de mes demandes : 55 % des 459 commits sont cosignés par l'IA. J'ai conçu le produit, l'interface et l'architecture, et j'ai validé chaque fonctionnalité."
tags:
  - Symfony
  - API Platform
  - React
  - React Native
  - Astro
---

## Une API, plusieurs boutiques

> Publier un objet une seule fois, le diffuser partout

J'ai conçu cette plateforme pour permettre à un commerce de gérer ses produits, ses articles et ses commandes depuis un seul endroit. Chaque boutique a son nom de domaine, ses données isolées et ses propres accès aux services externes. La plateforme est actuellement en préproduction.

#### Ce que j'ai réalisé

- **API** avec Symfony et API Platform : isolation des données par boutique, secrets chiffrés, double authentification, paiement Stripe.
- **Site public** avec Astro, en français, anglais, allemand et italien, pensé pour les moteurs de recherche et les assistants IA.
- **Back-office** avec React et React-admin : création guidée d'articles et de fiches produits, traductions, commandes.
- **Application mobile** avec React Native et Expo : photographier un objet, le décrire à la voix et laisser l'IA préparer la fiche.
- **Diffusion** vers Instagram et Facebook, et connecteurs pour Ricardo et WordPress.
- **Mise en ligne** sur VPS avec Docker, Traefik et Dokploy, sauvegardes automatiques comprises.

L'API est couverte par plus de 100 fichiers de tests automatisés.

#### Technologies

PHP 8.4, Symfony 7.4, API Platform 4, PostgreSQL, Redis, React 19, React Native, Expo, Astro 5, Docker, Stripe, OpenAI
