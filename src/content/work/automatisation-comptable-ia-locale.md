---
title: Automatisation comptable par IA locale
publishDate: 2026-12-10 00:00:00
status: En développement, données de test
img: /assets/cover-ia-locale.jpg
img_alt: "Schéma de la chaîne : capturer, concevoir, simuler, puis appliquer après validation humaine"
description: |
  Trois applications qui apprennent un processus comptable en le regardant faire, puis le rejouent. Aucune donnée ne quitte l'entreprise, et rien n'entre dans la comptabilité sans qu'un humain l'ait validé.
ai_label: "Codé avec l'IA"
ai_note: "La plus grande partie du code a été écrite par Claude Code, sur mes indications. Sur les 1 739 commits des trois applications, 81 % portent sa signature. J'ai défini le besoin, fixé l'architecture et les règles de sécurité, tranché les choix et validé chaque étape."
tags:
  - IA locale
  - Python
  - FastAPI
  - Flutter
  - Architecture
---

## Automatiser sans lâcher la main

> L'IA prépare. L'humain décide.

Dans une PME, le travail comptable revient chaque mois avec les mêmes gestes. Je construis une chaîne d'outils qui observe ces gestes, les met à plat sous forme de pipeline, puis les rejoue dans WinBiz, le logiciel de comptabilité. Tout se passe sur les machines du client, avec des modèles d'IA qui ne sortent pas de ses murs.

#### Trois applications, trois métiers

La première s'appelle **Process Capture**. C'est une application de bureau en Flutter, pour Windows et macOS, qui enregistre les écrans d'un processus métier. Elle ne tourne que pendant une session que l'utilisateur ouvre et ferme lui-même. Les enregistrements restent sur son ordinateur et peuvent être chiffrés.

La deuxième, **Pipeline Designer**, est écrite en Python avec PySide6. Elle propose un pipeline sous forme de graphe, qu'on corrige à la souris, qu'on valide, puis qu'on exporte comme un contrat d'exécution. Elle-même n'exécute jamais rien.

La troisième est le **moteur d'exécution**, en FastAPI et LangGraph. Il lit la comptabilité, rejoue le pipeline à blanc et montre chaque écriture qu'il compte passer. Il n'applique rien sans validation. Il sait aussi produire des documents et nourrir un corpus qu'on peut interroger.

#### Ma façon de travailler

Une règle tient le projet debout. Aucune pièce n'affirme plus que ce qu'elle a mesuré. Chaque étape passe par des tests, dont certains cherchent exprès à forcer les protections, et chaque décision d'architecture est notée au moment où elle se prend.

La prochaine étape sera de lire de vraies données comptables. Jusqu'ici, tout a été vérifié sur des données de test.

#### Technologies

Python, FastAPI, LangGraph, Ollama, PostgreSQL, PySide6, Flutter, Dart, Docker, GitHub Actions
