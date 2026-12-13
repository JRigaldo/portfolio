---
title: Helpdesk sur mesure avec Odoo
publishDate: 2026-11-26 00:00:00
status: En production
img: /assets/cover-helpdesk-odoo.jpg
img_alt: "Schéma : un ticket Odoo avec son temps facturable, exporté vers le logiciel de suivi du temps, entouré des modules développés"
description: |
  Une dizaine de modules Odoo 18 pour une entreprise de support informatique. Ils suivent une demande du ticket jusqu'à la facture, avec la documentation technique et les alertes automatiques.
ai_label: "Assisté par l'IA"
ai_note: "Développé avec l'aide de Cursor et de Claude Code. Seuls 28 des 534 commits portent la signature de l'IA, mais le journal du projet montre qu'elle a servi dans bien des sessions. J'ai analysé les besoins de l'entreprise, conçu les modules et suivi leur mise en production."
tags:
  - Odoo 18
  - Python
  - n8n
  - Docker
---

## Du ticket à la facture

> Saisir une fois, retrouver partout.

Une entreprise de support informatique reçoit ses demandes dans le Helpdesk d'Odoo, mais facture son temps dans un autre logiciel. Entre les deux, on ressaisissait. J'ai écrit les modules qui les relient.

#### Les modules

Une API de tickets accueille les demandes venues du site web et d'autres outils. Une file d'attente veille à ce qu'aucune ne se perde.

Sur chaque ticket, le technicien note son temps et ses frais. Ils partent ensuite vers le logiciel de suivi du temps, avec le numéro du ticket. Un autre module importe depuis Excel ou CSV les groupes, les activités et l'historique. Un autre encore compare chaque jour la présence et le temps saisi, et montre l'écart.

Les particuliers ont leur propre base, séparée, avec des droits d'accès à part. La documentation technique, procédures et infrastructures, est rangée par client, pour qu'on la retrouve en pleine intervention. Enfin, un flux n8n transforme les alertes de sauvegarde et de supervision en tickets.

J'ai aussi monté l'environnement Docker de développement et une préproduction. Chaque évolution y est essayée sur de vraies données avant d'aller en production.

#### Technologies

Odoo 18, Python, PostgreSQL, n8n, Docker, Dokploy
