---
title: Helpdesk sur mesure avec Odoo
publishDate: 2026-11-26 00:00:00
status: En production
img: /assets/cover-helpdesk-odoo.jpg
img_alt: "Schéma : un ticket Odoo avec son temps facturable, exporté vers le logiciel de suivi du temps, entouré des modules développés"
description: |
  Une dizaine de modules Odoo 18 pour une entreprise de support informatique : du ticket à la facturation, avec la documentation technique et les alertes automatiques.
ai_label: "Assisté par l'IA"
ai_note: "Développé avec l'aide de Cursor et de Claude Code. Seuls 28 des 534 commits sont cosignés par l'IA, mais le journal du projet montre que l'IA a servi dans de nombreuses sessions. J'ai analysé les besoins de l'entreprise, conçu les modules et suivi leur mise en production."
tags:
  - Odoo 18
  - Python
  - n8n
  - Docker
---

## Du ticket à la facturation

> Saisir une fois, retrouver partout

Une entreprise de support informatique reçoit ses demandes dans le Helpdesk d'Odoo, mais facture son temps dans un autre logiciel. J'ai développé les modules qui relient les deux et qui suppriment la ressaisie.

#### Les modules que j'ai développés

- **API de tickets** : création de tickets depuis le site web et d'autres outils, avec une file d'attente pour ne rien perdre.
- **Activités et frais facturables** : saisie du temps et des frais sur chaque ticket, puis export vers le logiciel de suivi du temps avec le numéro du ticket.
- **Import** des groupes, activités et historiques depuis Excel ou CSV.
- **Contrôle des heures** : écart quotidien entre la présence et le temps saisi.
- **Clients privés** : une base séparée pour les particuliers, avec des droits d'accès dédiés.
- **Documentation technique** : procédures et infrastructures rangées par client, retrouvables lors d'une intervention.
- **Alertes automatiques** : les alertes de sauvegarde et de supervision deviennent des tickets grâce à un flux n8n.

J'ai aussi mis en place l'environnement Docker de développement et une préproduction, pour tester chaque évolution avec de vraies données avant la mise en production.

#### Technologies

Odoo 18, Python, PostgreSQL, n8n, Docker, Dokploy
