---
title: Iceroll Délice, gestion et IA
publishDate: 2026-12-06 00:00:00
img: /assets/cover-iceroll-ia.jpg
img_alt: Automatisation de la gestion d'Iceroll Délice avec Odoo, n8n et l'IA
description: |
  Un ERP Odoo relié à des assistants IA pour alléger l'administratif : devis, e-mails, clients et agenda des événements.
ai_label: "Codé avec l'IA"
ai_note: "La mise en place a été faite avec Claude Code, à partir de mes demandes : tous les commits du dépôt sont cosignés par l'IA. J'ai défini les besoins du traiteur, choisi les outils et validé chaque automatisation."
tags:
  - Odoo
  - n8n
  - IA
  - Automatisation
---

## Moins d'administratif, plus d'événements

> L'assistant prépare, l'humain valide

Iceroll Délice anime des événements avec des glaces roulées. Chaque demande entraîne des e-mails, un devis, une date à réserver et une facture. J'ai mis en place un ERP et des automatisations qui préparent ce travail.

#### Ce que j'ai réalisé

- **ERP Odoo** configuré pour la Suisse : clients, devis, factures avec QR, agenda des événements.
- **Assistant de messagerie** qui lit les demandes, vérifie les disponibilités et prépare un brouillon de réponse. Rien ne part sans relecture.
- **Agent conversationnel** qui s'appuie sur les anciens devis (RAG) et crée des devis à l'état de brouillon, après confirmation.
- **Agenda** qui pose les dates en option, les confirme avec la commande et envoie des rappels.
- **Hébergement** sur VPS avec Docker et Dokploy.

#### Technologies

Odoo, n8n, PostgreSQL, pgvector, Python, Docker, Dokploy
