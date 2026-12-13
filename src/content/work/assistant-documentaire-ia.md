---
title: Assistant documentaire IA
publishDate: 2026-12-08 00:00:00
status: En développement, premier pilote interne
img: /assets/cover-assistant-documentaire.jpg
img_alt: "Maquette d'une réponse de l'assistant qui cite le document et la page utilisés"
description: |
  Un assistant installé chez le client, qui fonctionne entièrement en local. Il répond à partir des documents de l'organisation, donne sa source exacte et ne montre jamais ce que les droits de l'utilisateur lui interdisent.
ai_label: "Codé avec l'IA"
ai_note: "La plus grande partie du code a été écrite par Claude Code, sur mes indications. 88 % des 1 014 commits portent sa signature. J'ai défini le besoin, fixé l'architecture et les règles d'accès, tranché les choix et validé chaque étape."
tags:
  - IA locale
  - RAG
  - FastAPI
  - SvelteKit
  - Qdrant
---

## Une réponse qu'on peut vérifier

> Citer la page, ou avouer qu'il ne sait pas.

Un technicien peut passer de longues minutes à chercher une procédure dans des dossiers partagés ou dans de vieux tickets. Cet assistant lui répond en langage courant, mais seulement à partir des données de l'organisation. Chaque réponse indique le document, sa version et l'endroit précis, une page, une section ou un enregistrement. S'il ne trouve rien de pertinent, il le dit plutôt que d'inventer.

#### Ce que j'ai conçu

Les droits d'abord. À chaque question, l'assistant relit l'organisation et les groupes de l'utilisateur, et il écarte les documents interdits avant de chercher, pas après.

La recherche mêle deux méthodes, l'une sémantique, l'autre plein texte. Leurs résultats sont fusionnés, puis un second modèle les reclasse.

Rien ne sort de la maison. Les secrets sont masqués avant l'indexation, tout tourne sur les serveurs du client et chaque accès laisse une trace. Les sources, des dossiers de fichiers et Odoo, ne sont ouvertes qu'en lecture seule. On s'en sert depuis une application web en SvelteKit, qu'on peut installer sur son poste.

Le projet est né de deux prototypes, une GED qui isole les documents par organisation et un premier RAG qui citait déjà ses pages. Il est pensé pour être revendu. Un premier pilote se fait en interne, avec des techniciens informatiques.

#### Technologies

Python, FastAPI, SvelteKit, PostgreSQL, Qdrant, vLLM, bge-m3, Caddy, Docker
