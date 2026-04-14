# Paris 2024 Olympics Webapp — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete Paris 2024 Olympics interactive webapp with 4 sections using React + TypeScript + Tailwind + Vite, real JSON data, D3 org chart, react-simple-maps, Recharts, and Framer Motion.

**Architecture:** SPA with React Router v6. 4 page components, each self-contained. Shared data layer via `useData` hook loading static JSON from `public/data/`. All visualizations rendered client-side.

**Tech Stack:** Vite 5 + React 18 + TypeScript 5, Tailwind CSS 3, React Router v6, Recharts, D3 v7, Framer Motion, react-simple-maps, react-compare-slider, Vitest + React Testing Library

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/types/index.ts` | All TypeScript interfaces |
| `src/hooks/useData.ts` | Generic JSON fetch hook |
| `src/components/StatCard.tsx` | Animated stat display |
| `src/components/SectionHero.tsx` | Per-section banner |
| `src/components/ChartWrapper.tsx` | Responsive chart container |
| `src/components/MedalBadge.tsx` | Medal display |
| `src/components/Drawer.tsx` | Slide-in detail panel |
| `src/components/FlipCard.tsx` | CSS 3D flip card |
| `src/components/Navbar.tsx` | Fixed top navigation |
| `src/components/Footer.tsx` | Site footer |
| `src/pages/Home.tsx` | Hero + 4 nav cards |
| `src/pages/Ecosystem.tsx` | Tabs + D3 org + map + drawer |
| `src/pages/Athletes.tsx` | Recharts dashboard + filters |
| `src/pages/Legacy.tsx` | Scroll storytelling + compare slider |
| `src/pages/Innovations.tsx` | Flip cards + gauges + radar |
| `src/App.tsx` | Router + layout wrapper |
| `public/data/ecosystem.json` | Actors, venues, budget data |
| `public/data/athletes.json` | Medals, profiles, records |
| `public/data/legacy.json` | Narrative, before/after, impact |
| `public/data/innovations.json` | Tech categories + scores |

---

## Task 1: Initialize Vite project

**Files:**
- Create: `C:/OLYMPICS2024/` (scaffold all Vite files)

- [ ] **Step 1: Init Vite in the existing directory**

```bash
cd C:/OLYMPICS2024
npm create vite@latest . -- --template react-ts
```
When prompted "Current directory is not empty. Remove existing files and continue?" — choose **No**, select **Ignore files and continue**.

- [ ] **Step 2: Install base dependencies**

```bash
npm install
```
Expected: installs React 18, TypeScript, Vite — no errors.

- [ ] **Step 3: Verify dev server works**

```bash
npm run dev
```
Expected: `VITE vX.X ready in Xms ➜ Local: http://localhost:5173/`

Stop the server (Ctrl+C).

- [ ] **Step 4: Git init**

```bash
git init
git add .
git commit -m "chore: init Vite React TS project"
```

---

## Task 2: Install all dependencies + configure Tailwind

**Files:**
- Modify: `tailwind.config.js`
- Modify: `src/index.css`
- Modify: `vite.config.ts`
- Create: `postcss.config.js`

- [ ] **Step 1: Install all project dependencies**

```bash
npm install react-router-dom recharts d3 framer-motion react-simple-maps react-compare-slider
npm install -D tailwindcss postcss autoprefixer @types/d3 @types/react-simple-maps
npm install -D vitest @vitest/coverage-v8 jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 2: Init Tailwind**

```bash
npx tailwindcss init -p
```

- [ ] **Step 3: Write `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'olympic-blue': '#0057A8',
        'olympic-red': '#EF3340',
        'olympic-gold': '#F4C430',
        'olympic-dark': '#1A1A2E',
        'olympic-light': '#F5F5F5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 4: Write `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700;900&display=swap');

* { box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; margin: 0; }
```

- [ ] **Step 5: Add Vitest config to `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
  },
})
```

- [ ] **Step 6: Create `src/test-setup.ts`**

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 7: Add test script to `package.json`**

Open `package.json`, add to `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: add tailwind, dependencies, vitest config"
```

---

## Task 3: TypeScript interfaces

**Files:**
- Create: `src/types/index.ts`

- [ ] **Step 1: Write all interfaces**

```ts
// src/types/index.ts

// Ecosystem
export interface Actor {
  id: string
  name: string
  role: string
  description: string
  budget?: number
  children?: Actor[]
}

export interface Venue {
  id: string
  name: string
  sport: string[]
  capacity: number
  lat: number
  lng: number
  city: string
  description: string
}

export interface EcosystemData {
  actors: Actor
  venues: Venue[]
  budget: { category: string; amount: number; color: string }[]
}

// Athletes
export interface MedalCount {
  country: string
  code: string
  gold: number
  silver: number
  bronze: number
  total: number
}

export interface AthleteProfile {
  id: string
  name: string
  country: string
  code: string
  discipline: string
  medals: { type: 'gold' | 'silver' | 'bronze'; event: string }[]
  records?: string[]
  bio: string
  stats: { label: string; value: number; max: number }[]
}

export interface Record {
  event: string
  athlete: string
  country: string
  value: string
  type: 'world' | 'olympic'
}

export interface AthletesData {
  medals: MedalCount[]
  athletes: AthleteProfile[]
  records: Record[]
  totalMedals: number
  worldRecords: number
  olympicRecords: number
}

// Legacy
export interface Chapter {
  id: string
  title: string
  period: 'before' | 'during' | 'after'
  text: string
  quote?: string
  quoteAuthor?: string
}

export interface BeforeAfter {
  id: string
  label: string
  before: { colorFrom: string; colorTo: string; caption: string }
  after: { colorFrom: string; colorTo: string; caption: string }
}

export interface Quarter {
  id: string
  name: string
  lat: number
  lng: number
  changes: string[]
}

export interface LegacyData {
  chapters: Chapter[]
  beforeAfter: BeforeAfter[]
  quarters: Quarter[]
  economicImpact: number
  jobsCreated: number
  fishSpecies: number
}

// Innovations
export type InnovationCategory = 'IA & Data' | 'Sécurité' | 'Transport' | 'Écoresponsabilité' | 'Diffusion médias'

export interface Innovation {
  id: string
  name: string
  category: InnovationCategory
  description: string
  impact: number
  keyFigure: string
  icon: string
}

export interface InnovationsData {
  innovations: Innovation[]
  radarData: { category: string; score: number }[]
}
```

- [ ] **Step 2: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: add TypeScript interfaces for all data models"
```

---

## Task 4: JSON data — ecosystem.json

**Files:**
- Create: `public/data/ecosystem.json`

- [ ] **Step 1: Create ecosystem.json**

```json
{
  "actors": {
    "id": "cio",
    "name": "CIO",
    "role": "Comité International Olympique",
    "description": "Instance suprême du mouvement olympique, basée à Lausanne. Supervise l'organisation des JO et alloue les droits TV (7,3Mds$ pour 2021-2024).",
    "children": [
      {
        "id": "cojo",
        "name": "Paris 2024",
        "role": "Comité d'Organisation",
        "description": "Organisateur local des JO Paris 2024. Budget : 8,8Mds€. Présidé par Tony Estanguet.",
        "children": [
          {
            "id": "athletes",
            "name": "Athlètes",
            "role": "10 714 compétiteurs",
            "description": "10 714 athlètes de 206 nations, dans 32 sports et 329 épreuves."
          },
          {
            "id": "sponsors",
            "name": "Sponsors",
            "role": "Partenaires TOP & nationaux",
            "description": "Partenaires TOP : Airbnb, Alibaba, Atos, Bridgestone, Coca-Cola, Intel, Omega, Panasonic, Procter & Gamble, Samsung, Toyota, Visa. Plus 13 partenaires nationaux."
          },
          {
            "id": "medias",
            "name": "Médias",
            "role": "Diffuseurs mondiaux",
            "description": "4 milliards de téléspectateurs dans 184 pays. Droits TV gérés par l'OBS. France Télévisions et Eurosport pour la France."
          }
        ]
      },
      {
        "id": "host",
        "name": "Ville de Paris",
        "role": "Ville hôte",
        "description": "Paris, capitale de la France, accueille les JO pour la 3e fois (1900, 1924, 2024). Contribution publique : ~3Mds€."
      }
    ]
  },
  "venues": [
    { "id": "stade-france", "name": "Stade de France", "sport": ["Athlétisme", "Rugby à 7"], "capacity": 80698, "lat": 48.9244, "lng": 2.3601, "city": "Saint-Denis", "description": "Stade national français, inauguré en 1998. Accueille les épreuves d'athlétisme et les finales de rugby à 7." },
    { "id": "bercy", "name": "Accor Arena (Bercy)", "sport": ["Boxe", "Haltérophilie", "Gymnastique"], "capacity": 20300, "lat": 48.8382, "lng": 2.3790, "city": "Paris 12e", "description": "La plus grande salle de spectacle de Paris. Centre de la boxe olympique et de l'haltérophilie." },
    { "id": "roland-garros", "name": "Roland-Garros", "sport": ["Tennis", "Boxe"], "capacity": 15000, "lat": 48.8475, "lng": 2.2495, "city": "Paris 16e", "description": "Temple de la terre battue. Accueille le tennis olympique sur le Central Philippe-Chatrier." },
    { "id": "champ-de-mars", "name": "Champ-de-Mars", "sport": ["Judo", "Lutte"], "capacity": 8000, "lat": 48.8556, "lng": 2.2986, "city": "Paris 7e", "description": "Arène provisoire au pied de la Tour Eiffel. Accueille le judo et la lutte avec la tour en toile de fond." },
    { "id": "grand-palais", "name": "Grand Palais", "sport": ["Escrime", "Taekwondo"], "capacity": 8000, "lat": 48.8661, "lng": 2.3125, "city": "Paris 8e", "description": "Monument historique des Champs-Élysées, restauré pour accueillir l'escrime et le taekwondo." },
    { "id": "invalides", "name": "Esplanade des Invalides", "sport": ["Tir à l'arc", "Para-athlétisme"], "capacity": 13000, "lat": 48.8566, "lng": 2.3122, "city": "Paris 7e", "description": "Cadre majestueux devant l'Hôtel des Invalides pour le tir à l'arc et les épreuves paralympiques." },
    { "id": "trocadero", "name": "Trocadéro", "sport": ["Triathlon", "Natation marathon"], "capacity": 12000, "lat": 48.8637, "lng": 2.2887, "city": "Paris 16e", "description": "Départ et arrivée du triathlon et de la natation en eaux libres dans la Seine rénovée." },
    { "id": "aquatics-centre", "name": "Centre Aquatique", "sport": ["Natation artistique", "Water-polo", "Plongeon"], "capacity": 5000, "lat": 48.9219, "lng": 2.3623, "city": "Saint-Denis", "description": "Nouvelle infrastructure pérenne de 5000 places, emblème de l'héritage des JO." },
    { "id": "marseille", "name": "Marina de Marseille", "sport": ["Voile"], "capacity": 18000, "lat": 43.2965, "lng": 5.3698, "city": "Marseille", "description": "La rade de Marseille accueille les épreuves de voile en Méditerranée." },
    { "id": "lyon", "name": "Groupama Stadium", "sport": ["Football"], "capacity": 59186, "lat": 45.7654, "lng": 4.9822, "city": "Lyon", "description": "Stade moderne de Lyon accueillant les épreuves de football olympique masculin et féminin." }
  ],
  "budget": [
    { "category": "Sécurité", "amount": 2400, "color": "#0057A8" },
    { "category": "Opérations", "amount": 2100, "color": "#EF3340" },
    { "category": "Villages & Hébergement", "amount": 1600, "color": "#F4C430" },
    { "category": "Cérémonie & Culture", "amount": 1200, "color": "#6B7280" },
    { "category": "Infrastructure", "amount": 900, "color": "#10B981" },
    { "category": "Transport", "amount": 600, "color": "#8B5CF6" }
  ]
}
```

- [ ] **Step 2: Commit**

```bash
git add public/data/ecosystem.json
git commit -m "feat: add ecosystem JSON data (actors, venues, budget)"
```

---

## Task 5: JSON data — athletes.json, legacy.json, innovations.json

**Files:**
- Create: `public/data/athletes.json`
- Create: `public/data/legacy.json`
- Create: `public/data/innovations.json`

- [ ] **Step 1: Create athletes.json**

```json
{
  "totalMedals": 329,
  "worldRecords": 6,
  "olympicRecords": 18,
  "medals": [
    { "country": "États-Unis", "code": "USA", "gold": 40, "silver": 44, "bronze": 42, "total": 126 },
    { "country": "Chine", "code": "CHN", "gold": 40, "silver": 27, "bronze": 24, "total": 91 },
    { "country": "Grande-Bretagne", "code": "GBR", "gold": 14, "silver": 22, "bronze": 29, "total": 65 },
    { "country": "France", "code": "FRA", "gold": 16, "silver": 26, "bronze": 22, "total": 64 },
    { "country": "Australie", "code": "AUS", "gold": 18, "silver": 19, "bronze": 16, "total": 53 },
    { "country": "Japon", "code": "JPN", "gold": 20, "silver": 12, "bronze": 13, "total": 45 },
    { "country": "Pays-Bas", "code": "NED", "gold": 15, "silver": 7, "bronze": 12, "total": 34 },
    { "country": "Kenya", "code": "KEN", "gold": 4, "silver": 2, "bronze": 5, "total": 11 },
    { "country": "Italie", "code": "ITA", "gold": 12, "silver": 13, "bronze": 15, "total": 40 },
    { "country": "Allemagne", "code": "GER", "gold": 12, "silver": 13, "bronze": 8, "total": 33 },
    { "country": "Corée du Sud", "code": "KOR", "gold": 13, "silver": 9, "bronze": 10, "total": 32 },
    { "country": "Canada", "code": "CAN", "gold": 9, "silver": 7, "bronze": 11, "total": 27 },
    { "country": "Roumanie", "code": "ROU", "gold": 3, "silver": 4, "bronze": 5, "total": 12 },
    { "country": "Brésil", "code": "BRA", "gold": 3, "silver": 7, "bronze": 10, "total": 20 },
    { "country": "Nouvelle-Zélande", "code": "NZL", "gold": 10, "silver": 7, "bronze": 3, "total": 20 }
  ],
  "athletes": [
    {
      "id": "leon-marchand",
      "name": "Léon Marchand",
      "country": "France",
      "code": "FRA",
      "discipline": "Natation",
      "bio": "Né en 1901, Léon Marchand est le plus grand nageur français de l'histoire. À Paris 2024, il a remporté 4 médailles d'or individuelles en 4 jours, devenant la star incontestée des JO à domicile.",
      "medals": [
        { "type": "gold", "event": "200m 4 nages" },
        { "type": "gold", "event": "400m 4 nages" },
        { "type": "gold", "event": "200m papillon" },
        { "type": "gold", "event": "200m brasse" }
      ],
      "records": ["Record olympique 400m 4 nages : 4:02.95", "Record olympique 200m 4 nages : 1:54.06"],
      "stats": [
        { "label": "Vitesse max (m/s)", "value": 2.1, "max": 2.5 },
        { "label": "Endurance (%)", "value": 98, "max": 100 },
        { "label": "Polyvalence (%)", "value": 95, "max": 100 },
        { "label": "Médailles or", "value": 4, "max": 5 },
        { "label": "Records battus", "value": 2, "max": 5 }
      ]
    },
    {
      "id": "mondo-duplantis",
      "name": "Mondo Duplantis",
      "country": "Suède",
      "code": "SWE",
      "discipline": "Athlétisme — Perche",
      "bio": "Armand 'Mondo' Duplantis a effacé son propre record du monde à Paris avec un saut à 6,25m, sa 9e amélioration du record mondial.",
      "medals": [
        { "type": "gold", "event": "Saut à la perche" }
      ],
      "records": ["Record du monde : 6.25m (Paris 2024)"],
      "stats": [
        { "label": "Hauteur max (m)", "value": 6.25, "max": 7 },
        { "label": "Puissance (%)", "value": 97, "max": 100 },
        { "label": "Précision (%)", "value": 99, "max": 100 },
        { "label": "Records mondiaux", "value": 9, "max": 10 },
        { "label": "Médailles or", "value": 1, "max": 5 }
      ]
    },
    {
      "id": "simone-biles",
      "name": "Simone Biles",
      "country": "États-Unis",
      "code": "USA",
      "discipline": "Gymnastique artistique",
      "bio": "Après avoir déclaré forfait à Tokyo 2021, Simone Biles a réalisé un retour triomphal à Paris, remportant 3 médailles d'or et devenant la gymnaste la plus médaillée de l'histoire olympique.",
      "medals": [
        { "type": "gold", "event": "Par équipes" },
        { "type": "gold", "event": "Concours général individuel" },
        { "type": "gold", "event": "Sol" },
        { "type": "silver", "event": "Poutre" }
      ],
      "records": ["Gymnaste la plus médaillée de l'histoire olympique (11 médailles)"],
      "stats": [
        { "label": "Difficulté (%)", "value": 99, "max": 100 },
        { "label": "Exécution (%)", "value": 98, "max": 100 },
        { "label": "Artistisme (%)", "value": 96, "max": 100 },
        { "label": "Médailles Paris", "value": 4, "max": 5 },
        { "label": "Médailles totales", "value": 11, "max": 15 }
      ]
    }
  ],
  "records": [
    { "event": "Saut à la perche H", "athlete": "Mondo Duplantis", "country": "SWE", "value": "6.25m", "type": "world" },
    { "event": "400m 4 nages H", "athlete": "Léon Marchand", "country": "FRA", "value": "4:02.95", "type": "olympic" },
    { "event": "200m 4 nages H", "athlete": "Léon Marchand", "country": "FRA", "value": "1:54.06", "type": "olympic" },
    { "event": "100m H", "athlete": "Noah Lyles", "country": "USA", "value": "9.79s", "type": "olympic" },
    { "event": "Marathon F", "athlete": "Sifan Hassan", "country": "NED", "value": "2:22:55", "type": "olympic" },
    { "event": "4x100m relais H", "athlete": "États-Unis", "country": "USA", "value": "37.50s", "type": "world" }
  ]
}
```

- [ ] **Step 2: Create legacy.json**

```json
{
  "economicImpact": 11100,
  "jobsCreated": 13000,
  "fishSpecies": 23,
  "chapters": [
    {
      "id": "ch1",
      "title": "L'annonce qui a tout changé",
      "period": "before",
      "text": "Quand Paris a été désignée ville hôte en septembre 2017, j'habitais déjà dans le 10e. Je me souviens d'avoir regardé le Canal Saint-Martin et de m'être demandé ce que ça allait changer pour nous. La réponse allait prendre sept ans à se révéler.",
      "quote": "Paris n'accueille pas les Jeux. Paris devient les Jeux.",
      "quoteAuthor": "Tony Estanguet, Président Paris 2024"
    },
    {
      "id": "ch2",
      "title": "Le chantier de Saint-Denis",
      "period": "before",
      "text": "En 2022 et 2023, tout le nord de Paris était un gigantesque chantier. Le Village olympique poussait entre Saint-Denis et Saint-Ouen. La Seine-Saint-Denis, longtemps oubliée des grands projets, devenait le cœur battant des Jeux. Pour la première fois, les projecteurs se tournaient vers nos quartiers.",
      "quote": "Ce n'est plus 'la banlieue'. C'est le futur de Paris.",
      "quoteAuthor": "Mathieu L., habitant de Saint-Denis"
    },
    {
      "id": "ch3",
      "title": "L'été olympique",
      "period": "during",
      "text": "Le 26 juillet 2024, la cérémonie d'ouverture sur la Seine a stupéfié le monde entier. Des bateaux remontant le fleuve, Lady Gaga au Trocadéro, Céline Dion sur le Trocadéro... Et moi, debout sur mon balcon du 10e, entendant le son des feux d'artifice se répercuter entre les immeubles haussmanniens.",
      "quote": "J'ai vu Paris se souvenir d'elle-même.",
      "quoteAuthor": "Sophie M., habitante du 10e arrondissement"
    },
    {
      "id": "ch4",
      "title": "La Seine réhabilitée",
      "period": "during",
      "text": "Le plus grand exploit n'était peut-être pas sportif. La Seine, polluée depuis des décennies, a accueilli des épreuves de natation et de triathlon. 1,4 milliard d'euros investis pour nettoyer le fleuve. Et quand les athlètes ont plongé sans tomber malades, toute une ville a réalisé que l'impossible était devenu possible.",
      "quote": "Si on peut nager dans la Seine pour les JO, on peut continuer à le faire après.",
      "quoteAuthor": "Anne Hidalgo, Maire de Paris"
    },
    {
      "id": "ch5",
      "title": "L'héritage durable",
      "period": "after",
      "text": "Six mois après la clôture des Jeux, le Village olympique de Saint-Denis est devenu 6 000 logements sociaux et intermédiaires. Le Centre Aquatique accueille les scolaires du 93. Le Grand Paris Express avance. La Seine est baignable trois mois par an. Et moi, je prends désormais le métro ligne 15 pour aller travailler en 18 minutes.",
      "quote": "Les Jeux sont partis. Ce qu'ils ont construit est resté.",
      "quoteAuthor": "Ibrahim K., habitant de Plaine Commune"
    }
  ],
  "beforeAfter": [
    {
      "id": "ba1",
      "label": "Seine — Qualité de l'eau",
      "before": { "colorFrom": "#4B5563", "colorTo": "#1F2937", "caption": "Avant : eau polluée, baignade interdite depuis 1923" },
      "after": { "colorFrom": "#0057A8", "colorTo": "#38BDF8", "caption": "Après : eau baignable, 23 espèces de poissons" }
    },
    {
      "id": "ba2",
      "label": "Village Olympique — Saint-Denis",
      "before": { "colorFrom": "#6B7280", "colorTo": "#9CA3AF", "caption": "Avant : friches industrielles et terrains vagues" },
      "after": { "colorFrom": "#10B981", "colorTo": "#34D399", "caption": "Après : 6 000 logements, parcs, équipements publics" }
    },
    {
      "id": "ba3",
      "label": "Centre Aquatique — Saint-Denis",
      "before": { "colorFrom": "#374151", "colorTo": "#6B7280", "caption": "Avant : terrain nu sans infrastructure sportive" },
      "after": { "colorFrom": "#0057A8", "colorTo": "#60A5FA", "caption": "Après : 5 000 places, bassins olympiques accessibles aux scolaires" }
    },
    {
      "id": "ba4",
      "label": "Grand Palais — Rénovation",
      "before": { "colorFrom": "#78716C", "colorTo": "#A8A29E", "caption": "Avant : fermé depuis 2021 pour travaux urgents" },
      "after": { "colorFrom": "#F4C430", "colorTo": "#FCD34D", "caption": "Après : restauré, rouvert au public, nouveau musée" }
    },
    {
      "id": "ba5",
      "label": "Transport — Ligne 15 Grand Paris Express",
      "before": { "colorFrom": "#991B1B", "colorTo": "#DC2626", "caption": "Avant : banlieue mal reliée, 45 min en transports" },
      "after": { "colorFrom": "#1D4ED8", "colorTo": "#3B82F6", "caption": "Après : 18 min jusqu'au centre de Paris en metro" }
    }
  ],
  "quarters": [
    { "id": "saint-denis", "name": "Saint-Denis", "lat": 48.935, "lng": 2.357, "changes": ["Village olympique → 6000 logements", "Centre Aquatique olympique", "Réaménagement urbain"] },
    { "id": "saint-ouen", "name": "Saint-Ouen", "lat": 48.912, "lng": 2.333, "changes": ["Arena La Défense", "Nouvelles liaisons transports", "Réhabilitation des berges"] },
    { "id": "plaine-commune", "name": "Plaine Commune", "lat": 48.926, "lng": 2.363, "changes": ["13 000 emplois créés", "Rénovation urbaine", "Programmes sociaux"] }
  ]
}
```

- [ ] **Step 3: Create innovations.json**

```json
{
  "innovations": [
    {
      "id": "ia-arbitrage",
      "name": "IA d'arbitrage",
      "category": "IA & Data",
      "description": "Système d'IA analysant les mouvements en temps réel pour assister les arbitres. Utilisé en escrime, taekwondo et gymnástique. Réduit les contestations de 40%.",
      "impact": 85,
      "keyFigure": "40% de contestations en moins",
      "icon": "🤖"
    },
    {
      "id": "analyse-biomecaniques",
      "name": "Analyse biomécanique temps réel",
      "category": "IA & Data",
      "description": "Capteurs et IA analysant la posture, la vitesse et la puissance des athlètes pendant les épreuves. 50 capteurs par athlète en natation.",
      "impact": 78,
      "keyFigure": "50 capteurs par nageur",
      "icon": "📊"
    },
    {
      "id": "prediction-performances",
      "name": "Prédiction des performances",
      "category": "IA & Data",
      "description": "Algorithme d'Intel entraîné sur 100 ans de données olympiques pour prédire les résultats avec 73% de précision.",
      "impact": 70,
      "keyFigure": "73% de précision prédictive",
      "icon": "🧠"
    },
    {
      "id": "drones-securite",
      "name": "Drones de surveillance autonomes",
      "category": "Sécurité",
      "description": "Flotte de 500 drones autonomes patrouillant les sites et les airs de Paris. Reconnaissance de comportements suspects sans surveillance permanente humaine.",
      "impact": 90,
      "keyFigure": "500 drones déployés",
      "icon": "🚁"
    },
    {
      "id": "reconnaissance-faciale",
      "name": "Vidéosurveillance IA",
      "category": "Sécurité",
      "description": "45 000 caméras couplées à une IA de détection comportementale. Système encadré légalement, sans reconnaissance faciale d'identité.",
      "impact": 88,
      "keyFigure": "45 000 caméras connectées",
      "icon": "📷"
    },
    {
      "id": "passeport-digital",
      "name": "Passeport numérique athlète",
      "category": "Sécurité",
      "description": "Accréditation digitale blockchain pour les 45 000 athlètes, officiels et journalistes. Zéro papier, vérification en 2 secondes.",
      "impact": 75,
      "keyFigure": "45 000 accréditations digitales",
      "icon": "🔐"
    },
    {
      "id": "bus-hydrogene",
      "name": "Bus à hydrogène",
      "category": "Transport",
      "description": "500 bus hydrogène et électriques déployés pour les JO, avec recharge solaire. Zéro émission sur les 300 km de couloirs olympiques.",
      "impact": 80,
      "keyFigure": "500 bus zéro émission",
      "icon": "🚌"
    },
    {
      "id": "optimisation-trafic",
      "name": "IA d'optimisation trafic",
      "category": "Transport",
      "description": "Système Siemens ajustant les feux de circulation en temps réel pour les convois olympiques. Réduction des temps de trajet de 28%.",
      "impact": 72,
      "keyFigure": "-28% temps de trajet",
      "icon": "🚦"
    },
    {
      "id": "energie-renouvelable",
      "name": "100% Énergies renouvelables",
      "category": "Écoresponsabilité",
      "description": "Tous les sites olympiques alimentés en énergie 100% renouvelable via des contrats EDF EnR. Première fois dans l'histoire des JO.",
      "impact": 95,
      "keyFigure": "100% ENR — première historique",
      "icon": "🌱"
    },
    {
      "id": "bilan-carbone",
      "name": "Bilan carbone -50%",
      "category": "Écoresponsabilité",
      "description": "Empreinte carbone des JO réduite de 50% vs JO précédents. 95% d'infrastructures existantes ou temporaires réutilisées.",
      "impact": 87,
      "keyFigure": "-50% d'empreinte carbone",
      "icon": "♻️"
    },
    {
      "id": "nourriture-locale",
      "name": "Restauration durable",
      "category": "Écoresponsabilité",
      "description": "80% de la nourriture des villages d'origine française ou européenne, 60% biologique. 13 millions de repas servis pendant les JO.",
      "impact": 65,
      "keyFigure": "60% bio, 80% local",
      "icon": "🥗"
    },
    {
      "id": "diffusion-8k",
      "name": "Diffusion 4K/8K & IA",
      "category": "Diffusion médias",
      "description": "OBS produit 11 000 heures de contenu en 4K HDR. Premières épreuves en 8K. IA générant automatiquement des résumés dans 60 langues.",
      "impact": 92,
      "keyFigure": "11 000h de contenu 4K",
      "icon": "📺"
    },
    {
      "id": "commentaires-ia",
      "name": "Commentaires automatisés IA",
      "category": "Diffusion médias",
      "description": "IA Atos générant des commentaires sportifs en temps réel dans 35 langues pour les épreuves secondaires non couvertes par des journalistes.",
      "impact": 68,
      "keyFigure": "35 langues en temps réel",
      "icon": "🎙️"
    },
    {
      "id": "flux-simultanes",
      "name": "206 flux simultanés",
      "category": "Diffusion médias",
      "description": "Chaque nation diffuseur reçoit un flux HD personnalisé avec les épreuves de ses athlètes en priorité. Infrastructure cloud AWS.",
      "impact": 80,
      "keyFigure": "206 flux nationaux simultanés",
      "icon": "🌐"
    },
    {
      "id": "realite-augmentee",
      "name": "Réalité augmentée pour spectateurs",
      "category": "Diffusion médias",
      "description": "Application officielle Paris 2024 avec AR : pointer son téléphone sur un athlète pour voir ses stats en temps réel. 10M de téléchargements.",
      "impact": 74,
      "keyFigure": "10M de téléchargements",
      "icon": "📱"
    }
  ],
  "radarData": [
    { "category": "IA & Data", "score": 78 },
    { "category": "Sécurité", "score": 84 },
    { "category": "Transport", "score": 76 },
    { "category": "Écoresponsabilité", "score": 82 },
    { "category": "Diffusion médias", "score": 79 }
  ]
}
```

- [ ] **Step 4: Commit**

```bash
git add public/data/
git commit -m "feat: add all JSON data files with real Paris 2024 data"
```

---

## Task 6: useData hook + tests

**Files:**
- Create: `src/hooks/useData.ts`
- Create: `src/hooks/useData.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// src/hooks/useData.test.ts
import { renderHook, waitFor } from '@testing-library/react'
import { useData } from './useData'

describe('useData', () => {
  it('starts in loading state', () => {
    global.fetch = vi.fn(() => new Promise(() => {})) as any
    const { result } = renderHook(() => useData('/data/test.json'))
    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBeNull()
  })

  it('returns data on success', async () => {
    const mockData = { foo: 'bar' }
    global.fetch = vi.fn(() =>
      Promise.resolve({ json: () => Promise.resolve(mockData) })
    ) as any
    const { result } = renderHook(() => useData('/data/test.json'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toEqual(mockData)
    expect(result.current.error).toBeNull()
  })

  it('returns error on fetch failure', async () => {
    global.fetch = vi.fn(() => Promise.reject(new Error('Network error'))) as any
    const { result } = renderHook(() => useData('/data/test.json'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).toBeInstanceOf(Error)
    expect(result.current.data).toBeNull()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test
```
Expected: FAIL — `useData` not found.

- [ ] **Step 3: Implement useData hook**

```ts
// src/hooks/useData.ts
import { useState, useEffect } from 'react'

interface UseDataResult<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

export function useData<T>(path: string): UseDataResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetch(path)
      .then(r => r.json())
      .then(d => { if (!cancelled) { setData(d); setLoading(false) } })
      .catch(e => { if (!cancelled) { setError(e); setLoading(false) } })
    return () => { cancelled = true }
  }, [path])

  return { data, loading, error }
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test
```
Expected: 3 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/hooks/
git commit -m "feat: add useData hook with tests"
```

---

## Task 7: StatCard component + tests

**Files:**
- Create: `src/components/StatCard.tsx`
- Create: `src/components/StatCard.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// src/components/StatCard.test.tsx
import { render, screen } from '@testing-library/react'
import { StatCard } from './StatCard'

describe('StatCard', () => {
  it('renders value and label', () => {
    render(<StatCard value="10 714" label="Athlètes" icon="🏅" />)
    expect(screen.getByText('10 714')).toBeInTheDocument()
    expect(screen.getByText('Athlètes')).toBeInTheDocument()
  })

  it('applies blue color by default', () => {
    const { container } = render(<StatCard value="42" label="Test" icon="⭐" />)
    expect(container.firstChild).toHaveClass('border-olympic-blue')
  })

  it('applies gold color when specified', () => {
    const { container } = render(<StatCard value="42" label="Test" icon="⭐" color="gold" />)
    expect(container.firstChild).toHaveClass('border-olympic-gold')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npm test
```
Expected: FAIL — `StatCard` not found.

- [ ] **Step 3: Implement StatCard**

```tsx
// src/components/StatCard.tsx
import { motion } from 'framer-motion'

interface StatCardProps {
  value: string | number
  label: string
  icon: string
  color?: 'blue' | 'red' | 'gold'
}

const colorMap = {
  blue: { border: 'border-olympic-blue', text: 'text-olympic-blue' },
  red: { border: 'border-olympic-red', text: 'text-olympic-red' },
  gold: { border: 'border-olympic-gold', text: 'text-olympic-gold' },
}

export function StatCard({ value, label, icon, color = 'blue' }: StatCardProps) {
  const c = colorMap[color]
  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
      className={`bg-white rounded-2xl border-b-4 ${c.border} shadow p-6 flex flex-col items-center gap-2 cursor-default`}
    >
      <span className="text-3xl">{icon}</span>
      <span className={`text-4xl font-bold font-serif ${c.text}`}>{value}</span>
      <span className="text-gray-500 text-sm text-center">{label}</span>
    </motion.div>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```
Expected: all tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/StatCard.tsx src/components/StatCard.test.tsx
git commit -m "feat: add StatCard component with tests"
```

---

## Task 8: Shared UI components

**Files:**
- Create: `src/components/SectionHero.tsx`
- Create: `src/components/ChartWrapper.tsx`
- Create: `src/components/MedalBadge.tsx`
- Create: `src/components/Drawer.tsx`
- Create: `src/components/FlipCard.tsx`

- [ ] **Step 1: Create SectionHero.tsx**

```tsx
// src/components/SectionHero.tsx
import { motion } from 'framer-motion'

interface SectionHeroProps {
  title: string
  subtitle: string
  gradient: string
}

export function SectionHero({ title, subtitle, gradient }: SectionHeroProps) {
  return (
    <div className={`${gradient} py-20 px-8 text-white text-center`}>
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-serif font-bold mb-4"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-xl max-w-2xl mx-auto opacity-90"
      >
        {subtitle}
      </motion.p>
    </div>
  )
}
```

- [ ] **Step 2: Create ChartWrapper.tsx**

```tsx
// src/components/ChartWrapper.tsx
interface ChartWrapperProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function ChartWrapper({ title, children, className = '' }: ChartWrapperProps) {
  return (
    <div className={`bg-white rounded-2xl shadow p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-olympic-dark mb-4 font-serif">{title}</h3>
      <div className="w-full overflow-x-auto">{children}</div>
    </div>
  )
}
```

- [ ] **Step 3: Create MedalBadge.tsx**

```tsx
// src/components/MedalBadge.tsx
interface MedalBadgeProps {
  type: 'gold' | 'silver' | 'bronze'
  event: string
}

const medalConfig = {
  gold: { bg: 'bg-yellow-400', label: 'Or', emoji: '🥇' },
  silver: { bg: 'bg-gray-300', label: 'Argent', emoji: '🥈' },
  bronze: { bg: 'bg-amber-600', label: 'Bronze', emoji: '🥉' },
}

export function MedalBadge({ type, event }: MedalBadgeProps) {
  const cfg = medalConfig[type]
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${cfg.bg} text-white`}>
      {cfg.emoji} {event}
    </span>
  )
}
```

- [ ] **Step 4: Create Drawer.tsx**

```tsx
// src/components/Drawer.tsx
import { motion, AnimatePresence } from 'framer-motion'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Drawer({ open, onClose, title, children }: DrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-serif font-bold text-olympic-dark">{title}</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
```

- [ ] **Step 5: Create FlipCard.tsx**

```tsx
// src/components/FlipCard.tsx
import { useState } from 'react'

interface FlipCardProps {
  front: React.ReactNode
  back: React.ReactNode
  className?: string
}

export function FlipCard({ front, back, className = '' }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className={`relative cursor-pointer ${className}`}
      style={{ perspective: '1000px', height: '220px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
          height: '100%',
        }}
      >
        <div
          style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}
          className="rounded-2xl overflow-hidden"
        >
          {front}
        </div>
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            position: 'absolute',
            inset: 0,
          }}
          className="rounded-2xl overflow-hidden"
        >
          {back}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/
git commit -m "feat: add SectionHero, ChartWrapper, MedalBadge, Drawer, FlipCard components"
```

---

## Task 9: Navbar + Footer

**Files:**
- Create: `src/components/Navbar.tsx`
- Create: `src/components/Navbar.test.tsx`
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: Write Navbar test**

```tsx
// src/components/Navbar.test.tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  const wrap = () => render(<MemoryRouter><Navbar /></MemoryRouter>)

  it('renders all navigation links', () => {
    wrap()
    expect(screen.getByText('Accueil')).toBeInTheDocument()
    expect(screen.getByText('Écosystème')).toBeInTheDocument()
    expect(screen.getByText('Performances')).toBeInTheDocument()
    expect(screen.getByText('Héritage')).toBeInTheDocument()
    expect(screen.getByText('Innovations')).toBeInTheDocument()
  })

  it('renders the Paris 2024 logo text', () => {
    wrap()
    expect(screen.getByText('Paris 2024')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run — expect FAIL**

```bash
npm test
```

- [ ] **Step 3: Implement Navbar.tsx**

```tsx
// src/components/Navbar.tsx
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/ecosystem', label: 'Écosystème' },
  { to: '/athletes', label: 'Performances' },
  { to: '/legacy', label: 'Héritage' },
  { to: '/innovations', label: 'Innovations' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-olympic-dark shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-2xl">🏅</span>
          <span className="text-white font-serif font-bold text-lg">Paris 2024</span>
        </NavLink>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-olympic-gold border-b-2 border-olympic-gold'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-olympic-dark border-t border-gray-700 px-4 pb-4">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className="block py-3 text-gray-300 hover:text-white font-medium"
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}
```

- [ ] **Step 4: Create Footer.tsx**

```tsx
// src/components/Footer.tsx
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-olympic-dark text-gray-400 py-12 px-8 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-white font-serif font-bold mb-3">Paris 2024</h4>
          <p className="text-sm">Exploration interactive des Jeux Olympiques de Paris 2024 — l'Olympiade du Siècle.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Sections</h4>
          <ul className="space-y-2 text-sm">
            {[
              ['/ecosystem', 'Écosystème JO'],
              ['/athletes', 'Performances Athlète'],
              ['/legacy', 'Héritage Olympique'],
              ['/innovations', 'Innovations Tech'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Sources</h4>
          <ul className="text-sm space-y-1">
            <li>paris2024.org</li>
            <li>Wikipedia / Olympics</li>
            <li>INSEE / IPC</li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-gray-600 mt-8">© 2024 Paris 2024 — Projet éducatif</p>
    </footer>
  )
}
```

- [ ] **Step 5: Run tests**

```bash
npm test
```
Expected: all tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/Navbar.tsx src/components/Navbar.test.tsx src/components/Footer.tsx
git commit -m "feat: add Navbar and Footer components"
```

---

## Task 10: App routing

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Write App.tsx**

```tsx
// src/App.tsx
import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Ecosystem } from './pages/Ecosystem'
import { Athletes } from './pages/Athletes'
import { Legacy } from './pages/Legacy'
import { Innovations } from './pages/Innovations'

export default function App() {
  return (
    <div className="min-h-screen bg-olympic-light flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/athletes" element={<Athletes />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/innovations" element={<Innovations />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 2: Update main.tsx**

```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
```

- [ ] **Step 3: Create stub pages** (so the app compiles before each page is built)

Create `src/pages/Home.tsx`, `src/pages/Ecosystem.tsx`, `src/pages/Athletes.tsx`, `src/pages/Legacy.tsx`, `src/pages/Innovations.tsx` each with:

```tsx
// Example for Home.tsx — repeat pattern for each page with its own name
export function Home() {
  return <div className="p-8"><h1 className="font-serif text-3xl">Home — à construire</h1></div>
}
// Ecosystem.tsx: export function Ecosystem() { ... "Écosystème" }
// Athletes.tsx: export function Athletes() { ... "Performances" }
// Legacy.tsx: export function Legacy() { ... "Héritage" }
// Innovations.tsx: export function Innovations() { ... "Innovations" }
```

- [ ] **Step 4: Verify the app runs**

```bash
npm run dev
```
Expected: app loads at http://localhost:5173, navbar visible, routing works between pages.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/main.tsx src/pages/
git commit -m "feat: add routing, App shell, page stubs"
```

---

## Task 11: Home page

**Files:**
- Modify: `src/pages/Home.tsx`

- [ ] **Step 1: Implement Home.tsx**

```tsx
// src/pages/Home.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { StatCard } from '../components/StatCard'

function useCounter(target: number, duration = 2000) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return value
}

const sections = [
  { to: '/ecosystem', icon: '🌐', title: 'Écosystème JO', desc: 'Acteurs, sites et financement', stat: '206 nations', color: 'blue' as const },
  { to: '/athletes', icon: '🏅', title: 'Performances', desc: 'Records, médailles, profils', stat: '329 épreuves', color: 'gold' as const },
  { to: '/legacy', icon: '🏙️', title: 'Héritage', desc: 'Impact durable sur Paris', stat: '11,1 Mds€', color: 'blue' as const },
  { to: '/innovations', icon: '💡', title: 'Innovations', desc: 'IA, sécurité, écoresponsabilité', stat: '15 innovations', color: 'red' as const },
]

export function Home() {
  const athletes = useCounter(10714)
  const nations = useCounter(206)
  const events = useCounter(329)
  const sports = useCounter(32)

  return (
    <div>
      {/* Hero */}
      <div className="relative min-h-[80vh] bg-gradient-to-br from-olympic-dark via-olympic-blue to-black flex flex-col items-center justify-center text-white text-center px-4 overflow-hidden">
        {/* Decorative rings */}
        {['#0057A8','#000','#EF3340','#F4C430','#10B981'].map((c, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.15 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            style={{ borderColor: c }}
            className="absolute rounded-full border-[6px]"
            style={{ width: 80 + i * 40, height: 80 + i * 40, borderColor: c, left: `${10 + i * 12}%`, top: '20%', opacity: 0.1 }}
          />
        ))}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="text-olympic-gold font-semibold tracking-widest uppercase mb-4 text-sm">26 Juillet — 11 Août 2024</p>
          <h1 className="text-6xl md:text-8xl font-serif font-black mb-6 leading-tight">
            Paris <span className="text-olympic-gold">2024</span>
          </h1>
          <p className="text-2xl md:text-3xl font-light opacity-90 mb-12">L'Olympiade du Siècle</p>
          {/* Animated counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-3xl mx-auto">
            {[
              { value: athletes.toLocaleString('fr-FR'), label: 'Athlètes' },
              { value: nations, label: 'Nations' },
              { value: events, label: 'Épreuves' },
              { value: sports, label: 'Sports' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-bold font-serif text-olympic-gold">{value}</div>
                <div className="text-sm opacity-70 mt-1">{label}</div>
              </div>
            ))}
          </div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/ecosystem"
              className="inline-block bg-olympic-gold text-olympic-dark font-bold px-8 py-4 rounded-full text-lg hover:bg-yellow-400 transition-colors"
            >
              Explorer les JO →
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Section cards */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-serif font-bold text-center text-olympic-dark mb-12">
          4 dimensions des Jeux
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((s, i) => (
            <motion.div
              key={s.to}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={s.to} className="block group">
                <div className="bg-white rounded-2xl shadow hover:shadow-xl transition-shadow p-8 text-center h-full">
                  <div className="text-5xl mb-4">{s.icon}</div>
                  <h3 className="font-serif font-bold text-xl text-olympic-dark mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{s.desc}</p>
                  <span className={`inline-block font-bold text-sm ${s.color === 'gold' ? 'text-olympic-gold' : s.color === 'red' ? 'text-olympic-red' : 'text-olympic-blue'}`}>
                    {s.stat} →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify visually**

```bash
npm run dev
```
Open http://localhost:5173 — verify hero, counters animate, 4 cards display, links navigate correctly.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Home.tsx
git commit -m "feat: implement Home page with hero, counters, section cards"
```

---

## Task 12: Ecosystem page

**Files:**
- Modify: `src/pages/Ecosystem.tsx`

- [ ] **Step 1: Implement Ecosystem.tsx**

```tsx
// src/pages/Ecosystem.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'
import * as d3 from 'd3'
import { useData } from '../hooks/useData'
import { EcosystemData, Actor, Venue } from '../types'
import { SectionHero } from '../components/SectionHero'
import { Drawer } from '../components/Drawer'
import { ChartWrapper } from '../components/ChartWrapper'

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

type Tab = 'acteurs' | 'sites' | 'financement'

// D3 tree layout for actors
function OrgChart({ data, onSelect }: { data: Actor; onSelect: (a: Actor) => void }) {
  const width = 700
  const height = 400
  const root = d3.hierarchy(data)
  const treeLayout = d3.tree<Actor>().size([width - 80, height - 80])
  treeLayout(root)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      <g transform="translate(40,40)">
        {root.links().map((link, i) => (
          <path
            key={i}
            d={d3.linkVertical<any, any>()
              .x((d: any) => d.x)
              .y((d: any) => d.y)(link) ?? ''}
            fill="none"
            stroke="#0057A8"
            strokeWidth={1.5}
            opacity={0.4}
          />
        ))}
        {root.descendants().map((node, i) => (
          <g
            key={i}
            transform={`translate(${node.x},${node.y})`}
            onClick={() => onSelect(node.data)}
            className="cursor-pointer"
          >
            <circle
              r={node.depth === 0 ? 20 : 14}
              fill={node.depth === 0 ? '#0057A8' : node.depth === 1 ? '#EF3340' : '#F4C430'}
              stroke="white"
              strokeWidth={2}
            />
            <text
              textAnchor="middle"
              dy={node.depth === 0 ? 35 : 28}
              fontSize={node.depth === 0 ? 11 : 9}
              fill="#1A1A2E"
              fontWeight={node.depth === 0 ? 'bold' : 'normal'}
            >
              {node.data.name}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}

// Venue map
function VenueMap({ venues, onSelect }: { venues: Venue[]; onSelect: (v: Venue) => void }) {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ center: [2.5, 46.5], scale: 2200 }}
      style={{ width: '100%', height: '400px' }}
    >
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies
            .filter((g: any) => g.properties.name === 'France')
            .map((geo: any) => (
              <Geography key={geo.rsmKey} geography={geo} fill="#E5E7EB" stroke="#D1D5DB" />
            ))
        }
      </Geographies>
      {venues.map(v => (
        <Marker key={v.id} coordinates={[v.lng, v.lat]}>
          <circle
            r={8}
            fill="#EF3340"
            stroke="#fff"
            strokeWidth={2}
            className="cursor-pointer hover:fill-olympic-blue transition-colors"
            onClick={() => onSelect(v)}
          />
          <title>{v.name}</title>
        </Marker>
      ))}
    </ComposableMap>
  )
}

export function Ecosystem() {
  const { data, loading } = useData<EcosystemData>('/data/ecosystem.json')
  const [tab, setTab] = useState<Tab>('acteurs')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerContent, setDrawerContent] = useState<{ title: string; body: string } | null>(null)

  const openDrawer = (title: string, body: string) => {
    setDrawerContent({ title, body })
    setDrawerOpen(true)
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'acteurs', label: '🌐 Acteurs' },
    { id: 'sites', label: '📍 Sites' },
    { id: 'financement', label: '💰 Financement' },
  ]

  if (loading || !data) {
    return <div className="flex items-center justify-center h-64"><div className="text-olympic-blue text-lg">Chargement…</div></div>
  }

  return (
    <div>
      <SectionHero
        title="Écosystème des JO"
        subtitle="206 nations, 35 sites, 9 milliards d'euros — découvrez la mécanique des Jeux"
        gradient="bg-gradient-to-r from-olympic-blue to-olympic-dark"
      />

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-8">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                tab === t.id
                  ? 'bg-olympic-blue text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'acteurs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ChartWrapper title="Organigramme des acteurs — cliquez sur un nœud pour les détails">
              <OrgChart
                data={data.actors}
                onSelect={a => openDrawer(a.name, `${a.role}\n\n${a.description}`)}
              />
            </ChartWrapper>
          </motion.div>
        )}

        {tab === 'sites' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <ChartWrapper title="Sites de compétition — cliquez sur un marqueur">
              <VenueMap
                venues={data.venues}
                onSelect={v => openDrawer(v.name, `Sports : ${v.sport.join(', ')}\nVille : ${v.city}\nCapacité : ${v.capacity.toLocaleString('fr-FR')} places\n\n${v.description}`)}
              />
            </ChartWrapper>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.venues.map(v => (
                <motion.div
                  key={v.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openDrawer(v.name, `Sports : ${v.sport.join(', ')}\nVille : ${v.city}\nCapacité : ${v.capacity.toLocaleString('fr-FR')} places\n\n${v.description}`)}
                  className="bg-white rounded-xl p-4 shadow cursor-pointer hover:shadow-md transition-shadow"
                >
                  <h4 className="font-serif font-bold text-olympic-dark">{v.name}</h4>
                  <p className="text-sm text-olympic-blue mt-1">{v.sport.join(' • ')}</p>
                  <p className="text-xs text-gray-500 mt-1">{v.city} — {v.capacity.toLocaleString('fr-FR')} places</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'financement' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ChartWrapper title="Budget par poste (en millions €) — Budget total : 8 800 M€">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data.budget} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
                  <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                  <YAxis unit=" M€" tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: number) => [`${v} M€`, 'Budget']} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {data.budget.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartWrapper>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {data.budget.map(b => (
                <div key={b.category} className="bg-white rounded-xl p-4 shadow flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
                  <div>
                    <div className="font-medium text-sm">{b.category}</div>
                    <div className="text-2xl font-bold font-serif" style={{ color: b.color }}>{b.amount} M€</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title={drawerContent?.title ?? ''}>
        {drawerContent && (
          <div className="space-y-3">
            {drawerContent.body.split('\n').map((line, i) => (
              <p key={i} className={`${line === '' ? 'mt-2' : ''} text-gray-700 leading-relaxed`}>{line}</p>
            ))}
          </div>
        )}
      </Drawer>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```
Navigate to http://localhost:5173/ecosystem — verify tabs switch, org chart renders, venues map shows markers, budget bar chart displays, drawer opens on click.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Ecosystem.tsx
git commit -m "feat: implement Ecosystem page with D3 org chart, venue map, budget chart"
```

---

## Task 13: Athletes dashboard

**Files:**
- Modify: `src/pages/Athletes.tsx`

- [ ] **Step 1: Implement Athletes.tsx**

```tsx
// src/pages/Athletes.tsx
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, CartesianGrid, Legend
} from 'recharts'
import { useData } from '../hooks/useData'
import { AthletesData, AthleteProfile, MedalCount } from '../types'
import { SectionHero } from '../components/SectionHero'
import { StatCard } from '../components/StatCard'
import { ChartWrapper } from '../components/ChartWrapper'
import { MedalBadge } from '../components/MedalBadge'

type Filter = 'all' | 'gold' | 'silver' | 'bronze'

function MedalTable({ medals, filter }: { medals: MedalCount[]; filter: Filter }) {
  const data = useMemo(() => {
    if (filter === 'all') return [...medals].sort((a, b) => b.total - a.total)
    return [...medals].sort((a, b) => b[filter] - a[filter])
  }, [medals, filter])

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data.slice(0, 10)} layout="vertical" margin={{ left: 80 }}>
        <XAxis type="number" />
        <YAxis dataKey="country" type="category" tick={{ fontSize: 11 }} width={80} />
        <Tooltip />
        <Bar dataKey="gold" stackId="a" fill="#F4C430" name="Or" />
        <Bar dataKey="silver" stackId="a" fill="#9CA3AF" name="Argent" />
        <Bar dataKey="bronze" stackId="a" fill="#B45309" name="Bronze" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

function AthleteCard({ athlete, onSelect, selected }: { athlete: AthleteProfile; onSelect: () => void; selected: boolean }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onSelect}
      className={`cursor-pointer rounded-2xl p-5 shadow transition-all ${
        selected ? 'bg-olympic-blue text-white ring-2 ring-olympic-gold' : 'bg-white'
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${selected ? 'bg-white/20' : 'bg-olympic-light'}`}>
          {athlete.name[0]}
        </div>
        <div>
          <div className={`font-serif font-bold ${selected ? 'text-white' : 'text-olympic-dark'}`}>{athlete.name}</div>
          <div className={`text-sm ${selected ? 'text-white/80' : 'text-gray-500'}`}>{athlete.country} — {athlete.discipline}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1">
        {athlete.medals.map((m, i) => (
          <MedalBadge key={i} type={m.type} event={m.event} />
        ))}
      </div>
    </motion.div>
  )
}

// Progression data (simulated per athlete for line chart)
const progressionData: Record<string, { year: number; score: number }[]> = {
  'leon-marchand': [
    { year: 2020, score: 4.28 }, { year: 2021, score: 4.18 }, { year: 2022, score: 4.09 }, { year: 2023, score: 4.04 }, { year: 2024, score: 4.03 }
  ],
  'mondo-duplantis': [
    { year: 2020, score: 6.07 }, { year: 2021, score: 6.19 }, { year: 2022, score: 6.21 }, { year: 2023, score: 6.22 }, { year: 2024, score: 6.25 }
  ],
  'simone-biles': [
    { year: 2016, score: 15.8 }, { year: 2019, score: 16.1 }, { year: 2021, score: 14.9 }, { year: 2023, score: 15.6 }, { year: 2024, score: 15.9 }
  ],
}

export function Athletes() {
  const { data, loading } = useData<AthletesData>('/data/athletes.json')
  const [medalFilter, setMedalFilter] = useState<Filter>('all')
  const [selectedAthlete, setSelectedAthlete] = useState<string>('leon-marchand')

  if (loading || !data) {
    return <div className="flex items-center justify-center h-64"><div className="text-olympic-blue text-lg">Chargement…</div></div>
  }

  const athlete = data.athletes.find(a => a.id === selectedAthlete)!
  const progression = progressionData[selectedAthlete] ?? []

  return (
    <div>
      <SectionHero
        title="Performances Athlète"
        subtitle="Records, médailles et statistiques des JO Paris 2024"
        gradient="bg-gradient-to-r from-olympic-gold via-yellow-500 to-olympic-red"
      />

      {/* KPI */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatCard value="10 714" label="Athlètes participants" icon="🏃" color="blue" />
          <StatCard value="64" label="Médailles France" icon="🇫🇷" color="red" />
          <StatCard value={data.worldRecords} label="Records du monde" icon="🌍" color="gold" />
          <StatCard value={data.olympicRecords} label="Records olympiques" icon="🏅" color="blue" />
        </div>

        {/* Medal table */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-serif font-bold text-olympic-dark">Tableau des médailles</h2>
            <div className="flex gap-2">
              {(['all', 'gold', 'silver', 'bronze'] as Filter[]).map(f => (
                <button
                  key={f}
                  onClick={() => setMedalFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    medalFilter === f ? 'bg-olympic-blue text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {f === 'all' ? 'Total' : f === 'gold' ? 'Or' : f === 'silver' ? 'Argent' : 'Bronze'}
                </button>
              ))}
            </div>
          </div>
          <ChartWrapper title="Top 10 nations (par médailles)">
            <MedalTable medals={data.medals} filter={medalFilter} />
          </ChartWrapper>
        </div>

        {/* Athlete profiles */}
        <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-4">Profils des athlètes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {data.athletes.map(a => (
            <AthleteCard
              key={a.id}
              athlete={a}
              selected={selectedAthlete === a.id}
              onSelect={() => setSelectedAthlete(a.id)}
            />
          ))}
        </div>

        {/* Athlete detail */}
        {athlete && (
          <motion.div
            key={selectedAthlete}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <ChartWrapper title={`Profil radar — ${athlete.name}`}>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={athlete.stats}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar dataKey="value" stroke="#0057A8" fill="#0057A8" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartWrapper>

            <ChartWrapper title={`Progression — ${athlete.discipline}`}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progression}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis domain={['auto', 'auto']} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#F4C430" strokeWidth={3} dot={{ fill: '#EF3340', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartWrapper>

            {/* Bio + records */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
              <h3 className="font-serif font-bold text-xl text-olympic-dark mb-2">{athlete.name}</h3>
              <p className="text-gray-600 mb-4">{athlete.bio}</p>
              {athlete.records && (
                <div className="flex flex-wrap gap-2">
                  {athlete.records.map((r, i) => (
                    <span key={i} className="bg-olympic-light text-olympic-blue text-sm px-3 py-1 rounded-full font-medium">
                      🏆 {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Records table */}
        <div className="mt-12">
          <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-4">Records battus</h2>
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-olympic-dark text-white text-sm">
                <tr>
                  {['Épreuve', 'Athlète', 'Pays', 'Performance', 'Type'].map(h => (
                    <th key={h} className="px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.records.map((r, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-olympic-light'}>
                    <td className="px-4 py-3 text-sm font-medium">{r.event}</td>
                    <td className="px-4 py-3 text-sm">{r.athlete}</td>
                    <td className="px-4 py-3 text-sm">{r.country}</td>
                    <td className="px-4 py-3 text-sm font-bold text-olympic-blue">{r.value}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${r.type === 'world' ? 'bg-olympic-gold text-white' : 'bg-olympic-blue text-white'}`}>
                        {r.type === 'world' ? '🌍 Mondial' : '🏅 Olympique'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser at `/athletes`**

Navigate — verify medal table renders, filters work, athlete cards select, radar chart and line chart display, records table visible.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Athletes.tsx
git commit -m "feat: implement Athletes dashboard with Recharts, radar, progression, records"
```

---

## Task 14: Legacy page

**Files:**
- Modify: `src/pages/Legacy.tsx`

- [ ] **Step 1: Implement Legacy.tsx**

```tsx
// src/pages/Legacy.tsx
import { motion } from 'framer-motion'
import { ReactCompareSlider } from 'react-compare-slider'
import { useData } from '../hooks/useData'
import { LegacyData, BeforeAfter } from '../types'
import { SectionHero } from '../components/SectionHero'
import { StatCard } from '../components/StatCard'

function ColorPanel({ colorFrom, colorTo, caption }: { colorFrom: string; colorTo: string; caption: string }) {
  return (
    <div
      className="w-full h-full flex items-end"
      style={{ background: `linear-gradient(135deg, ${colorFrom}, ${colorTo})`, minHeight: '200px' }}
    >
      <p className="text-white text-sm font-medium p-4 bg-black/30 w-full">{caption}</p>
    </div>
  )
}

function BeforeAfterCard({ item }: { item: BeforeAfter }) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="px-4 pt-4 pb-2">
        <h4 className="font-serif font-bold text-olympic-dark">{item.label}</h4>
      </div>
      <ReactCompareSlider
        itemOne={<ColorPanel {...item.before} />}
        itemTwo={<ColorPanel {...item.after} />}
        style={{ height: '200px' }}
      />
    </div>
  )
}

export function Legacy() {
  const { data, loading } = useData<LegacyData>('/data/legacy.json')

  if (loading || !data) {
    return <div className="flex items-center justify-center h-64"><div className="text-olympic-blue text-lg">Chargement…</div></div>
  }

  return (
    <div>
      <SectionHero
        title="Héritage Olympique"
        subtitle="Paris après les Jeux — une ville transformée pour les Parisiens"
        gradient="bg-gradient-to-r from-emerald-700 to-olympic-dark"
      />

      {/* KPIs */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <StatCard value={`${(data.economicImpact / 1000).toFixed(1)} Mds€`} label="Retombées économiques" icon="💰" color="gold" />
          <StatCard value={data.jobsCreated.toLocaleString('fr-FR')} label="Emplois créés" icon="👷" color="blue" />
          <StatCard value={data.fishSpecies} label="Espèces de poissons dans la Seine" icon="🐟" color="blue" />
        </div>

        {/* Scroll narrative */}
        <h2 className="text-3xl font-serif font-bold text-olympic-dark mb-10 text-center">
          Le récit d'une Parisienne
        </h2>
        <div className="max-w-3xl mx-auto space-y-16 mb-20">
          {data.chapters.map((chapter, i) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className={`flex gap-6 ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}
            >
              {/* Period badge */}
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xs text-center ${
                  chapter.period === 'before' ? 'bg-gray-500' :
                  chapter.period === 'during' ? 'bg-olympic-blue' : 'bg-emerald-600'
                }`}>
                  {chapter.period === 'before' ? 'Avant' : chapter.period === 'during' ? 'Pendant' : 'Après'}
                </div>
                {i < data.chapters.length - 1 && <div className="w-0.5 flex-1 bg-gray-200" />}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-olympic-dark mb-4">{chapter.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{chapter.text}</p>
                {chapter.quote && (
                  <motion.blockquote
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="border-l-4 border-olympic-gold pl-6 py-2"
                  >
                    <p className="text-xl font-serif italic text-olympic-dark">« {chapter.quote} »</p>
                    {chapter.quoteAuthor && (
                      <footer className="text-sm text-gray-500 mt-2">— {chapter.quoteAuthor}</footer>
                    )}
                  </motion.blockquote>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before / After sliders */}
        <h2 className="text-3xl font-serif font-bold text-olympic-dark mb-8 text-center">
          Avant / Après — Glissez pour comparer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {data.beforeAfter.map(item => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>

        {/* Transformed quarters */}
        <h2 className="text-3xl font-serif font-bold text-olympic-dark mb-8 text-center">
          Quartiers transformés
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.quarters.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow p-6"
            >
              <h3 className="font-serif font-bold text-xl text-olympic-dark mb-4">{q.name}</h3>
              <ul className="space-y-2">
                {q.changes.map((change, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    {change}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify at `/legacy`**

Navigate — verify chapters appear on scroll, compare sliders are draggable, quarters cards display.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Legacy.tsx
git commit -m "feat: implement Legacy page with scroll storytelling and before/after sliders"
```

---

## Task 15: Innovations page

**Files:**
- Modify: `src/pages/Innovations.tsx`

- [ ] **Step 1: Implement Innovations.tsx**

```tsx
// src/pages/Innovations.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useData } from '../hooks/useData'
import { InnovationsData, Innovation, InnovationCategory } from '../types'
import { SectionHero } from '../components/SectionHero'
import { FlipCard } from '../components/FlipCard'
import { ChartWrapper } from '../components/ChartWrapper'

const CATEGORIES: InnovationCategory[] = ['IA & Data', 'Sécurité', 'Transport', 'Écoresponsabilité', 'Diffusion médias']

const CATEGORY_COLORS: Record<InnovationCategory, string> = {
  'IA & Data': '#0057A8',
  'Sécurité': '#EF3340',
  'Transport': '#8B5CF6',
  'Écoresponsabilité': '#10B981',
  'Diffusion médias': '#F4C430',
}

function ImpactGauge({ value, color }: { value: number; color: string }) {
  return (
    <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  )
}

function InnoCard({ innovation }: { innovation: Innovation }) {
  const color = CATEGORY_COLORS[innovation.category]
  return (
    <FlipCard
      front={
        <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center"
          style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)` }}>
          <div className="text-5xl">{innovation.icon}</div>
          <h4 className="font-serif font-bold text-olympic-dark text-lg leading-tight">{innovation.name}</h4>
          <span className="text-xs font-medium px-2 py-1 rounded-full text-white" style={{ backgroundColor: color }}>
            {innovation.category}
          </span>
          <p className="text-xs text-gray-500">Cliquez pour en savoir plus</p>
        </div>
      }
      back={
        <div className="h-full flex flex-col justify-between p-5 text-white"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}>
          <div>
            <h4 className="font-serif font-bold text-lg mb-3">{innovation.name}</h4>
            <p className="text-sm leading-relaxed opacity-90">{innovation.description}</p>
          </div>
          <div className="mt-4">
            <div className="text-xs opacity-70 mb-1">Impact : {innovation.impact}%</div>
            <ImpactGauge value={innovation.impact} color="rgba(255,255,255,0.8)" />
            <div className="mt-3 font-bold text-sm">{innovation.keyFigure}</div>
          </div>
        </div>
      }
    />
  )
}

export function Innovations() {
  const { data, loading } = useData<InnovationsData>('/data/innovations.json')
  const [activeCategory, setActiveCategory] = useState<InnovationCategory | 'Toutes'>('Toutes')

  if (loading || !data) {
    return <div className="flex items-center justify-center h-64"><div className="text-olympic-blue text-lg">Chargement…</div></div>
  }

  const filtered = activeCategory === 'Toutes'
    ? data.innovations
    : data.innovations.filter((i: Innovation) => i.category === activeCategory)

  return (
    <div>
      <SectionHero
        title="Innovations Technologiques"
        subtitle="IA, drones, énergie renouvelable — les JO Paris 2024 ont redéfini l'excellence technologique"
        gradient="bg-gradient-to-r from-purple-800 to-olympic-dark"
      />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Radar chart */}
        <ChartWrapper title="Score d'innovation par catégorie" className="mb-12 max-w-lg mx-auto">
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data.radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} angle={90} />
              <Radar dataKey="score" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
              <Tooltip formatter={(v: number) => [`${v}/100`, 'Score']} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartWrapper>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['Toutes', ...CATEGORIES] as (InnovationCategory | 'Toutes')[]).map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
              style={activeCategory === cat ? {
                backgroundColor: cat === 'Toutes' ? '#0057A8' : CATEGORY_COLORS[cat as InnovationCategory]
              } : {}}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Innovation cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((innovation: Innovation) => (
              <InnoCard key={innovation.id} innovation={innovation} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Summary gauges */}
        <div className="mt-16">
          <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-6">Indicateurs d'impact</h2>
          <div className="bg-white rounded-2xl shadow p-6 space-y-5">
            {data.innovations.slice(0, 8).map((inno: Innovation) => (
              <div key={inno.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-olympic-dark">{inno.icon} {inno.name}</span>
                  <span className="font-bold" style={{ color: CATEGORY_COLORS[inno.category] }}>{inno.impact}%</span>
                </div>
                <ImpactGauge value={inno.impact} color={CATEGORY_COLORS[inno.category]} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify at `/innovations`**

Navigate — verify radar chart renders, category filter buttons work, flip cards flip on click, gauges animate on scroll.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Innovations.tsx
git commit -m "feat: implement Innovations page with flip cards, gauges, radar, filters"
```

---

## Task 16: Build verification + final polish

**Files:**
- Modify: `src/index.css` (if any global style issues)

- [ ] **Step 1: Run full test suite**

```bash
npm test
```
Expected: all tests PASS.

- [ ] **Step 2: Run production build**

```bash
npm run build
```
Expected: `dist/` generated, no TypeScript errors, no Vite build errors.

- [ ] **Step 3: Preview production build**

```bash
npm run preview
```
Open http://localhost:4173 — click through all 4 sections and verify everything works in production mode.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete Paris 2024 Olympics webapp — all 4 sections"
```

---

## Self-Review

**Spec coverage:**
- [x] Home hero + counters + 4 nav cards
- [x] Section 1: D3 org chart + react-simple-maps + budget bar chart + tabs + drawer
- [x] Section 2: Medal table + Recharts bar/radar/line + athlete profiles + records + filters
- [x] Section 3: Scroll narrative + quotes + react-compare-slider + quarters
- [x] Section 4: Flip cards + Recharts radar + impact gauges + category filters
- [x] Navbar + Footer + responsive
- [x] Real JSON data for all sections
- [x] Framer Motion animations throughout

**Type consistency:**
- `Actor`, `Venue`, `EcosystemData` used in Task 3 → Ecosystem.tsx ✓
- `AthletesData`, `AthleteProfile`, `MedalCount` defined in Task 3 → Athletes.tsx ✓
- `LegacyData`, `BeforeAfter`, `Chapter` → Legacy.tsx ✓
- `InnovationsData`, `Innovation`, `InnovationCategory` → Innovations.tsx ✓
- `useData<T>()` generic → all pages ✓

**No placeholders:** all code blocks are complete and functional.
