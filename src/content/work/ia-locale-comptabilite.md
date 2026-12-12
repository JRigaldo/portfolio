---
title: Automatisation comptable par IA locale
publishDate: 2026-12-10 00:00:00
status: En développement, données de test
img: /assets/cover-ia-locale.jpg
img_alt: "Schéma de la chaîne : capturer, concevoir, simuler, puis appliquer après validation humaine"
description: |
  Trois applications qui transforment un processus comptable répétitif en pipeline d'IA, sans qu'aucune donnée ne quitte l'entreprise. Rien n'est écrit dans la comptabilité sans validation humaine.
ai_label: "Codé avec l'IA"
ai_note: "La grande majorité du code a été écrite par Claude Code, à partir de mes demandes : 81 % des 1 739 commits des trois applications sont cosignés par l'IA. Mon rôle : définir le besoin, fixer l'architecture et les règles de sécurité, trancher les choix et valider chaque étape."
tags:
  - IA locale
  - Python
  - FastAPI
  - Flutter
  - Architecture
---

## Automatiser sans perdre la main

> L'IA prépare, l'humain décide

Dans une PME, une bonne partie du travail comptable se répète d'un mois à l'autre. Je conçois une chaîne d'outils qui observe ces tâches, les décrit sous forme de pipeline puis les rejoue dans le logiciel de comptabilité WinBiz. Tout tourne sur les machines du client, avec des modèles d'IA locaux.

#### Trois applications, un rôle chacune

- **Process Capture**, application de bureau en Flutter pour Windows et macOS : elle enregistre les écrans d'un processus métier, seulement pendant une session que l'utilisateur démarre et arrête lui-même. Les données restent sur l'ordinateur et peuvent être chiffrées.
- **Pipeline Designer**, application de bureau en Python et PySide6 : elle propose un pipeline sous forme de graphe, permet de le corriger graphiquement, le valide, puis exporte un contrat d'exécution. Elle n'exécute jamais rien elle-même.
- **Le moteur d'exécution**, en FastAPI et LangGraph : il lit la comptabilité, rejoue le pipeline à blanc, montre chaque écriture prévue et n'applique rien sans validation. Il génère aussi des documents et alimente un corpus que l'on peut interroger.

#### Ma façon de travailler

Le principe qui guide le projet : aucune partie n'affirme plus que ce qu'elle a mesuré. Chaque étape est validée par des tests, dont des tests qui cherchent volontairement à contourner les protections. Les décisions d'architecture sont consignées au fur et à mesure.

La lecture de vraies données comptables est la prochaine étape. Jusqu'ici, tout a été vérifié sur des données de test.

#### Technologies

Python, FastAPI, LangGraph, Ollama, PostgreSQL, PySide6, Flutter, Dart, Docker, GitHub Actions
