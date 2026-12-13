---
title: Identité et coffre d'accès
publishDate: 2026-12-09 00:00:00
status: Service d'authentification prêt, coffre en développement
img: /assets/cover-identite-acces.jpg
img_alt: "Schéma : l'utilisateur se connecte au service d'authentification, qui délivre un jeton aux outils ; le coffre d'accès fournit les identifiants"
description: |
  Le socle de sécurité de mes outils d'IA. Un service de connexion unique délivre des jetons signés, et un coffre prête des identifiants aux outils, en gardant chaque fois une trace.
ai_label: "Codé avec l'IA"
ai_note: "La plus grande partie du code a été écrite par Claude Code, sur mes indications. 88 % des 905 commits portent sa signature. J'ai défini le besoin et le modèle de menace, tranché les choix de sécurité et validé chaque étape."
tags:
  - Sécurité
  - Python
  - FastAPI
  - Flutter
---

## Une seule porte d'entrée

> Ce qui est le plus exposé se construit en premier.

Mes applications d'IA touchent à des données comptables et à des documents internes. Plutôt que de refaire la connexion dans chacune, j'ai bâti deux services communs.

#### Le service d'authentification

On s'y connecte avec un mot de passe, par l'annuaire de l'entreprise (LDAPS), ou sans rien saisir grâce à Kerberos. Le service délivre des jetons courts et signés (JWT ES256). Chaque application les vérifie avec une clé publique, sans qu'aucun secret ne soit partagé.

Les clés tournent, la clé privée est chiffrée au repos, et un compte se verrouille après plusieurs échecs. Tout est consigné dans un journal d'audit. Le service tourne dans Docker derrière Caddy, avec une image qui n'a pas les droits root et une intégration continue sur GitHub Actions.

#### Le coffre d'accès

Il arrive qu'un outil doive se connecter à une application tierce au nom d'un utilisateur. Il demande alors l'identifiant au coffre, qui le lui prête pour un temps limité, contre une preuve signée. L'emprunt laisse une trace et peut être révoqué.

J'ai écrit le modèle de menace avant de dessiner la moindre interface, puis un SDK Python pour les outils qui s'en servent. Une application Flutter permet à chacun de gérer ses propres accès.

#### Technologies

Python, FastAPI, PostgreSQL, Redis, LDAP, Kerberos, cryptography, Flutter, Docker, Caddy
