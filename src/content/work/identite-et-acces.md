---
title: Identité et coffre d'accès
publishDate: 2026-12-09 00:00:00
status: Service d'authentification prêt, coffre en développement
img: /assets/cover-identite-acces.jpg
img_alt: "Schéma : l'utilisateur se connecte au service d'authentification, qui délivre un jeton aux outils ; le coffre d'accès fournit les identifiants"
description: |
  Le socle de sécurité commun à mes outils d'IA : un service de connexion unique qui délivre des jetons signés, et un coffre qui prête des identifiants aux outils, avec une trace à chaque fois.
ai_label: "Codé avec l'IA"
ai_note: "La grande majorité du code a été écrite par Claude Code, à partir de mes demandes : 88 % des 905 commits sont cosignés par l'IA. Mon rôle : définir le besoin et le modèle de menace, trancher les choix de sécurité et valider chaque étape."
tags:
  - Sécurité
  - Python
  - FastAPI
  - Flutter
---

## Une seule porte d'entrée

> Le maillon le plus exposé se conçoit en premier

Mes applications d'IA manipulent des données comptables et des documents internes. Plutôt que de gérer la connexion dans chacune, j'ai construit deux services communs.

#### Le service d'authentification

- Connexion par mot de passe, par l'annuaire de l'entreprise (LDAPS) ou sans saisie grâce à Kerberos.
- Jetons courts signés (JWT ES256) que chaque application vérifie avec une clé publique, sans secret partagé.
- Rotation des clés, clé privée chiffrée au repos, verrouillage après plusieurs échecs, journal d'audit.
- Déploiement Docker derrière Caddy, image non root et intégration continue sur GitHub Actions.

#### Le coffre d'accès

Quand un outil doit se connecter à une application tierce au nom d'un utilisateur, il demande l'identifiant au coffre. Il l'obtient pour une durée limitée, avec une preuve signée, une trace, et l'accès reste révocable. J'ai écrit le modèle de menace avant la moindre interface, puis un SDK Python pour les outils qui l'utilisent. Une application Flutter permet à chacun de gérer ses accès.

#### Technologies

Python, FastAPI, PostgreSQL, Redis, LDAP, Kerberos, cryptography, Flutter, Docker, Caddy
