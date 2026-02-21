# ADR-001: Architecture MVP Site Factory

**Status**: Accepted
**Date**: 2026-02-21

## Context

Site Factory est une activité de création de sites vitrines bon marché (~100 CHF) pour des PME suisses romandes ayant des sites obsolètes. L'objectif est de générer automatiquement des propositions de sites et de les vendre clé en main.

## Decision

### Stack technique
- **Framework**: Astro + Tailwind CSS (sites statiques, SEO-friendly, rapides)
- **Hébergement**: Vercel (preview gratuit, custom domains, déploiement automatique)
- **Prospection**: Scraping local.ch + Google pour identifier les PME avec sites obsolètes
- **Cible initiale**: Genève, tous secteurs

### Architecture monorepo

```
SITE-FACTORY/
├── packages/
│   ├── prospector/        # Scripts de scraping et scoring des prospects
│   ├── templates/         # Librairie de templates Astro + Tailwind
│   ├── generator/         # Moteur de génération: prospect + template → site
│   └── preview/           # App Astro de preview avec dropdown 3 propositions
├── data/
│   ├── prospects/         # Base de données prospects (JSON)
│   └── generated/         # Sites générés par prospect
└── docs/
```

### Workflow par prospect
1. **Prospection** → Score et sélection automatique
2. **Génération** → 3 propositions (3 templates/variantes différents)
3. **Preview** → Site déployé sur Vercel avec dropdown pour basculer entre les 3
4. **Outreach** → Contact prospect avec lien preview
5. **Ajustements** → 2 rounds de feedback client
6. **Livraison** → Déploiement final sur domaine client

## Alternatives considérées

1. **Multi-repo par client** — Plus d'isolation mais gestion complexe et lente
2. **Next.js** — Plus flexible mais overkill pour sites vitrines statiques
3. **HTML/CSS pur** — Simple mais pas de composants réutilisables, maintenance difficile

## Consequences

- Sites ultra-rapides (statique) = bon argument de vente vs sites obsolètes
- Templates réutilisables = scalable quand on passe à d'autres villes
- Vercel permet des previews gratuites illimitées
- Limité aux sites vitrines (phase 1), évolutif vers e-commerce (phase 2)
