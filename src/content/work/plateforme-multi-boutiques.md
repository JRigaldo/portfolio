---
title: Plateforme multi-boutiques
publishDate: 2026-12-10 00:00:00
img: /assets/cover-plateforme.jpg
img_alt: Plateforme e-commerce et blog multi-boutiques
description: |
  Une seule API Symfony pour plusieurs boutiques, avec un site public, un back-office React et une application mobile React Native. Pensée d'abord pour un antiquaire, elle est en préproduction, et un deuxième site est en cours d'intégration.
ai_label: "Codé avec l'IA"
ai_note: "Une bonne partie du code a été écrite par Claude Code, sur mes indications. 55 % des 459 commits portent sa signature. J'ai conçu le produit, l'interface et l'architecture, et j'ai validé chaque fonctionnalité."
tags:
  - Symfony
  - API Platform
  - React
  - React Native
  - Astro
---

## Une API, plusieurs boutiques

> Publier un objet une fois, le voir partout.

J'ai conçu cette plateforme pour qu'un commerçant gère ses produits, ses articles et ses commandes depuis un seul endroit. Chaque boutique garde son nom de domaine, ses données à elle et ses propres accès aux services extérieurs. La plateforme est en préproduction.

#### Ce que j'ai construit

Au centre, une API en Symfony et API Platform. Elle isole les données de chaque boutique, chiffre les secrets, demande une double authentification et encaisse les paiements par Stripe.

Autour, trois façons d'y entrer. Un site public en Astro, en français, anglais, allemand et italien, écrit pour être bien lu par les moteurs de recherche comme par les assistants IA. Un back-office en React et React-admin, qui guide la création des articles et des fiches produits, et gère les traductions et les commandes. Enfin une application mobile en React Native et Expo. On y photographie un objet, on le décrit à voix haute, et l'IA prépare la fiche.

Les objets partent ensuite vers Instagram et Facebook, et des connecteurs les relient à Ricardo et à WordPress. Le tout tourne sur un VPS avec Docker, Traefik et Dokploy, sauvegardes automatiques comprises. L'API est couverte par plus de cent fichiers de tests automatisés.

#### Technologies

PHP 8.4, Symfony 7.4, API Platform 4, PostgreSQL, Redis, React 19, React Native, Expo, Astro 5, Docker, Stripe, OpenAI
