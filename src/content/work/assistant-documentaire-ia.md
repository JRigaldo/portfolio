---
title: Assistant documentaire IA
publishDate: 2026-12-08 00:00:00
status: En développement, premier pilote interne
img: /assets/cover-assistant-documentaire.jpg
img_alt: "Maquette d'une réponse de l'assistant qui cite le document et la page utilisés"
description: |
  Un assistant installé chez le client, 100 % local, qui répond à partir des documents de l'organisation, cite sa source exacte et ne montre jamais ce que les droits de l'utilisateur interdisent.
ai_label: "Codé avec l'IA"
ai_note: "La grande majorité du code a été écrite par Claude Code, à partir de mes demandes : 88 % des 1 014 commits sont cosignés par l'IA. Mon rôle : définir le besoin, fixer l'architecture et les règles d'accès, trancher les choix et valider chaque étape."
tags:
  - IA locale
  - RAG
  - FastAPI
  - SvelteKit
  - Qdrant
---

## Une réponse qu'on peut vérifier

> Citer la page, ou dire « je ne sais pas »

Les techniciens perdent du temps à chercher une procédure dans des dossiers partagés ou d'anciens tickets. Cet assistant répond en langage naturel, mais uniquement à partir des données de l'organisation. Chaque réponse cite le document, sa version et l'endroit exact : une page, une section ou un enregistrement. Quand rien de pertinent n'est trouvé, l'assistant le dit au lieu d'inventer.

#### Ce que j'ai conçu

- **Respect des droits** : l'organisation et les groupes de l'utilisateur sont relus à chaque question. Les documents qu'il ne peut pas voir sont exclus avant la recherche, pas après.
- **Recherche hybride** : une recherche sémantique et une recherche plein texte, fusionnées puis reclassées par un second modèle.
- **Confidentialité** : les secrets sont masqués avant l'indexation, tout tourne sur les serveurs du client et chaque accès est tracé.
- **Sources** : dossiers de fichiers et Odoo, lus en lecture seule.
- **Interface** : application web SvelteKit installable sur le poste de travail.

Le projet est né de deux prototypes : une GED, où les documents sont isolés par organisation, et un premier RAG qui cite ses pages. Il est conçu pour être revendu, avec un premier pilote interne auprès de techniciens informatiques.

#### Technologies

Python, FastAPI, SvelteKit, PostgreSQL, Qdrant, vLLM, bge-m3, Caddy, Docker
