---
title: Site web de Protocol SA
publishDate: 2026-05-26 00:00:00
status: En ligne
img: /assets/cover-site-protocol.jpg
img_alt: "Page d'accueil du site de Protocol SA, prestataire informatique de proximité"
description: |
  Le site d'un prestataire informatique vaudois. L'équipe écrit dans WordPress, et Next.js se charge d'afficher les pages.
tags:
  - Next.js
  - React
  - WordPress
  - GraphQL
---

## Rapide pour le visiteur, simple pour l'équipe

> L'équipe écrit dans WordPress, le visiteur voit un site Next.js.

Protocol SA accompagne les PME vaudoises dans leur informatique depuis 1988. Il lui fallait un site que l'équipe puisse mettre à jour sans aide, et qui reste rapide et bien référencé.

#### Ce que j'ai réalisé

WordPress sert de coulisses. Il n'a pas d'interface publique, et l'équipe y gère les pages, les solutions et les actualités. Devant, un front-end en Next.js et React va chercher ces contenus par GraphQL, avec Apollo, et les met en forme avec Tailwind CSS.

Le formulaire de demande de support est protégé par reCAPTCHA. Il crée directement un ticket dans le [helpdesk Odoo](/projets/helpdesk-odoo-sur-mesure/), en passant par une file d'attente WordPress.

Le site n'a jamais cessé d'évoluer. Entre novembre 2024 et mai 2026, il a reçu 251 commits.

[Voir le site de Protocol SA](https://protocol.ch/)

#### Technologies

Next.js, React, WordPress, GraphQL, Apollo Client, Tailwind CSS
