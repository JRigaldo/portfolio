---
title: Workflows ELO et Protopack
publishDate: 2026-12-11 00:00:00
status: Réalisé chez Protocol SA
img: /assets/cover-elo.jpg
img_alt: "Schéma d'un circuit de validation de factures dans ELO, avec les extensions Protopack de clôture de dossiers et de classement des séances"
description: |
  Des workflows et des scripts pour la gestion documentaire ELO : un circuit de validation de factures et des extensions pour Protopack, la solution de Protocol SA destinée aux entreprises et aux communes suisses.
tags:
  - ELO
  - ELO Automation Services
  - Workflows
  - Analyse de processus
---

## Automatiser le chemin des documents

> Le bon document, au bon endroit, chez la bonne personne

Protocol SA installe la gestion documentaire ELO chez des entreprises et des communes. Avec Protopack, elle l'adapte à leur façon de travailler. En tant qu'analyste développeur ELO, je déployais chez les clients les modules de Protocol intégrés à ELO, et je transformais leurs pratiques en workflows et en scripts.

#### Un circuit de validation de factures

Chaque facture doit passer par les bons approbateurs. Selon le cas, les validations se font l'une après l'autre ou en parallèle.

- **Scripts serveur** avec ELO Automation Services : ils choisissent les utilisateurs ou les groupes qui valident, puis envoient la facture à l'étape suivante.
- **Paramétrage du workflow** dans l'administration d'ELO.
- **Diagnostic** : j'analysais les transitions entre les étapes pour trouver où un document reste bloqué.

#### Des extensions pour Protopack

- **Clôture de dossiers** : une extension déplace un dossier et toute son arborescence vers l'espace des dossiers clos.
- **Séances municipales** : un script construit automatiquement le chemin de classement des documents de chaque séance.

#### Analyse et documentation

J'ai aussi analysé les échanges entre ELO et le logiciel de comptabilité WinBiz, et rédigé des notes techniques qui listent ce qui existe, ce qui reste à vérifier et ce qui est à développer.

#### Technologies

ELO, ELO Automation Services, JavaScript, WinBiz
