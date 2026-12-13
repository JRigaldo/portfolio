---
title: Workflows ELO et Protopack
publishDate: 2026-12-11 00:00:00
status: Réalisé chez Protocol SA
img: /assets/cover-elo.jpg
img_alt: "Schéma d'un circuit de validation de factures dans ELO, avec les extensions Protopack de clôture de dossiers et de classement des séances"
description: |
  Des workflows et des scripts pour la gestion documentaire ELO. Un circuit de validation de factures, et des extensions pour Protopack, la solution de Protocol SA destinée aux entreprises et aux communes suisses.
tags:
  - ELO
  - ELO Automation Services
  - Workflows
  - Analyse de processus
---

## Le chemin des documents

> Le bon document, au bon endroit, chez la bonne personne.

Protocol SA installe la gestion documentaire ELO chez des entreprises et des communes, et l'adapte à leurs habitudes avec Protopack. J'y étais analyste développeur ELO. Je déployais chez les clients les modules de Protocol intégrés à ELO, et je traduisais leurs façons de faire en workflows et en scripts.

#### Un circuit de validation de factures

Une facture doit passer entre les mains des bons approbateurs, tantôt l'un après l'autre, tantôt en même temps. Des scripts serveur, écrits avec ELO Automation Services, choisissent les utilisateurs ou les groupes qui valident, puis poussent la facture vers l'étape suivante. Le workflow lui-même se règle dans l'administration d'ELO. Quand un document restait coincé, j'analysais les transitions d'une étape à l'autre pour trouver où.

#### Des extensions pour Protopack

L'une clôt un dossier en le déplaçant, avec toute son arborescence, vers l'espace des dossiers clos. L'autre construit toute seule le chemin de classement des documents de chaque séance municipale.

#### Analyse et documentation

J'ai aussi étudié les échanges entre ELO et le logiciel de comptabilité WinBiz. Mes notes techniques disent ce qui existe, ce qui reste à vérifier et ce qui reste à développer.

#### Technologies

ELO, ELO Automation Services, JavaScript, WinBiz
