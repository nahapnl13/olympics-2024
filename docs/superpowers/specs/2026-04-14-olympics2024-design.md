# Design Spec — Paris 2024 Olympics Webapp
**Date:** 2026-04-14  
**Statut:** Approuvé  
**Contexte:** Projet éducatif, standalone, indépendant de POLYBOT

---

## 1. Vue d'ensemble

Webapp interactive sur les Jeux Olympiques Paris 2024. Frontend impressionnant + données réelles enrichies (JSON statiques). Pas de backend serveur : toutes les données sont dans des fichiers JSON servis statiquement.

**Stack :**
- Vite + React + TypeScript
- Tailwind CSS
- React Router v6
- Recharts (graphiques standards)
- D3.js (organigramme écosystème hiérarchique)
- react-simple-maps (carte des sites de compétition)
- react-compare-slider (comparateur avant/après §3)
- Framer Motion (animations scroll, transitions)

**Emplacement :** `C:/OLYMPICS2024/`

---

## 2. Architecture

```
C:/OLYMPICS2024/
├── public/
│   └── data/
│       ├── ecosystem.json       # Pays, sports, sites, budgets, acteurs
│       ├── athletes.json        # Résultats, médailles, records, profils
│       ├── legacy.json          # Héritage, impact ville, quartiers
│       └── innovations.json     # Catégories tech, descriptions, scores impact
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation fixe + hamburger mobile
│   │   ├── Footer.tsx
│   │   ├── StatCard.tsx         # Chiffre clé + label + icône
│   │   ├── MedalBadge.tsx       # Or/argent/bronze + pays + athlète
│   │   ├── SectionHero.tsx      # Banner animé Framer Motion
│   │   └── ChartWrapper.tsx     # Conteneur responsive Recharts/D3
│   ├── pages/
│   │   ├── Home.tsx             # Hero + 4 cards de navigation
│   │   ├── Ecosystem.tsx        # Section 1 — Infographie interactive
│   │   ├── Athletes.tsx         # Section 2 — Dashboard performances
│   │   ├── Legacy.tsx           # Section 3 — Récit immersif
│   │   └── Innovations.tsx      # Section 4 — Rapport interactif
│   ├── hooks/
│   │   └── useData.ts           # Hook générique pour charger les JSON
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces partagées
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Identité visuelle

### Palette
| Token | Valeur | Usage |
|-------|--------|-------|
| `blue` | `#0057A8` | Navbar, accents primaires |
| `red` | `#EF3340` | CTAs, highlights |
| `gold` | `#F4C430` | Médaille or, titres section, hover glow |
| `white` | `#FFFFFF` | Fond principal |
| `light` | `#F5F5F5` | Fonds de cartes |
| `dark` | `#1A1A2E` | Texte principal, footer |

### Typographie
- **Titres :** Playfair Display (Google Fonts) — élégance parisienne
- **Corps :** Inter (Google Fonts) — lisibilité moderne

### Responsive
- Mobile : nav hamburger, grille 1 colonne
- Tablet : grille 2 colonnes
- Desktop : grille 3-4 colonnes

---

## 4. Page d'accueil (Home)

- **Hero :** gradient bleu → noir, particules dorées CSS/Canvas, titre animé *"Paris 2024 — L'Olympiade du Siècle"*
- **Compteurs animés :** 10 714 athlètes, 206 nations, 329 épreuves, 32 sports
- **4 cards navigables :** chiffre clé + icône + hover glow doré → route vers section
- **Loader :** anneau olympique SVG animé

---

## 5. Section 1 — Écosystème JO (`/ecosystem`)

### Contenu
- **Organigramme interactif (D3.js tree layout) :** CIO → Comité Paris 2024 → Sponsors → Athlètes → Médias → Villes hôtes
- **Carte des sites (react-simple-maps) :** markers géolocalisés sur carte France/monde — Stade de France, Roland Garros, Bercy, Champ de Mars, Grand Palais, Marseille (voile), Lyon (foot)…
- **Blocs thématiques :** Financement, Gouvernance, Partenaires médias

### Interactivité
- **Hover :** info-bulle avec description courte
- **Clic :** panneau latéral (drawer) avec détails complets
- **Onglets de navigation :** Acteurs / Sites / Financement

### Données (`ecosystem.json`)
- Liste des acteurs avec rôle, description, budget alloué
- 35 sites avec coordonnées, capacité, sports accueillis
- Budget total : ~9Mds€, répartition par poste

---

## 6. Section 2 — Dashboard Performances Athlète (`/athletes`)

### Contenu
- **Graphiques Recharts :** barres (médailles par pays), courbes (progression records), radar (profil athlète)
- **Profil athlète :** Léon Marchand (natation, France, 4 or), Mondo Duplantis (perche, Suède, record monde), Simone Biles (gym, USA)
- **Stats clés :** Médailles FR : 64 total (16 or / 26 argent / 22 bronze) — 2e nation européenne, 5e mondial. 6 records mondiaux battus, 18 records olympiques

### Interactivité
- **Graphiques animés** au chargement (Framer Motion + Recharts animation)
- **Filtres :** par épreuve, par pays, par type de médaille (or/argent/bronze)
- **Tooltip** au clic/hover sur graphique : données précises

### Données (`athletes.json`)
- Tableau des médailles top 20 pays
- Profils de 10 athlètes avec palmarès détaillé
- Séries temporelles pour courbes de progression

---

## 7. Section 3 — Héritage Olympique (`/legacy`)

### Contenu
- **Récit scrollable** : narration à la 1ère personne d'un habitant parisien (avant/pendant/après)
- **Blocs Avant/Après :** transports (ligne 15 métro), logements (Village → 6000 appts), espaces publics (Seine baignable)
- **Citations mises en valeur** visuellement (typographie large, guillemets dorés)
- **Carte des quartiers transformés :** Saint-Denis, Saint-Ouen, Plaine Commune

### Interactivité
- **Scroll storytelling :** Framer Motion `whileInView` — fade-in + slide-up progressif
- **Slider avant/après :** comparateur d'images avec drag (react-compare-slider)
- **Citations :** effet d'apparition au scroll (typewriter ou fade)

### Données (`legacy.json`)
- 5 chapitres narratifs
- 8 paires d'images avant/après : images placeholder SVG générées en CSS (dégradés de couleurs représentatifs) — pas d'images externes requises
- Impact économique : 11,1Mds€ retombées, 13 000 emplois créés
- Biodiversité Seine : 23 espèces retrouvées

---

## 8. Section 4 — Innovations Technologiques (`/innovations`)

### Contenu
Catégories :
1. **IA & Data** — Arbitrage automatisé, analyse biomécanique
2. **Sécurité** — Drones autonomes, reconnaissance faciale opt-in
3. **Transport** — Bus hydrogène, vélos électriques, optimisation trafic
4. **Écoresponsabilité** — 100% ENR sur sites, empreinte carbone -50%
5. **Diffusion médias** — 4K/8K, IA commentaires, 206 flux simultanés

### Interactivité
- **Filtres toggle** par catégorie (boutons en haut)
- **Jauges d'impact animées** (0→X% au chargement)
- **Radar chart Recharts** comparant les 5 catégories
- **Cards à effet flip** : recto = titre + icône, verso = description détaillée

### Données (`innovations.json`)
- 15 innovations avec : nom, catégorie, description, score_impact (0-100), chiffre_cle

---

## 9. Composants réutilisables

| Composant | Props clés | Usage |
|-----------|-----------|-------|
| `StatCard` | `value, label, icon, color` | Accueil + toutes sections |
| `MedalBadge` | `type, athlete, country` | Section 2 |
| `SectionHero` | `title, subtitle, bg` | En-tête de chaque section |
| `ChartWrapper` | `title, children` | Conteneur graphiques |
| `Drawer` | `open, onClose, content` | Section 1 panneau latéral |
| `FlipCard` | `front, back` | Section 4 |

---

## 10. Données réelles intégrées

Toutes les données sont réelles (JO Paris 2024 officiels) et stockées en JSON statiques dans `public/data/`. Sources : Paris2024.org, Wikipedia, IPC, INSEE.

---

## 11. Hors périmètre

- Pas de backend serveur
- Pas d'authentification
- Pas de base de données
- Pas de streaming temps réel
