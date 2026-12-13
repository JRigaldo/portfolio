---
title: Iceroll Délice, gestion et IA
publishDate: 2026-12-06 00:00:00
img: /assets/cover-iceroll-ia.jpg
img_alt: Automatisation de la gestion d'Iceroll Délice avec Odoo, n8n et l'IA
description: |
  Un ERP Odoo relié à des assistants IA, pour alléger l'administratif d'un traiteur. Devis, e-mails, clients et agenda des événements y passent.
ai_label: "Codé avec l'IA"
ai_note: "La mise en place s'est faite avec Claude Code, sur mes indications. Tous les commits du dépôt portent sa signature. J'ai défini les besoins du traiteur, choisi les outils et validé chaque automatisation."
tags:
  - Odoo
  - n8n
  - IA
  - Automatisation
---

## Moins de paperasse, plus d'événements

> L'assistant prépare, l'humain valide.

Iceroll Délice anime des événements avec des glaces roulées. Chaque demande amène son lot d'e-mails, un devis, une date à bloquer, puis une facture. J'ai installé un ERP et des automatisations qui préparent ce travail à l'avance.

#### Ce que j'ai réalisé

L'ERP est un Odoo réglé pour la Suisse, avec les clients, les devis, les factures QR et l'agenda des événements.

Un assistant lit les demandes qui arrivent par e-mail, vérifie les disponibilités et prépare un brouillon de réponse. Rien ne part sans relecture. Un agent conversationnel s'appuie sur les anciens devis (RAG) et en rédige de nouveaux, après confirmation, qu'il laisse à l'état de brouillon. L'agenda pose les dates en option, les confirme avec la commande et envoie les rappels.

Le tout est hébergé sur un VPS, avec Docker et Dokploy.

#### Technologies

Odoo, n8n, PostgreSQL, pgvector, Python, Docker, Dokploy
