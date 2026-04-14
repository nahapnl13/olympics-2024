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
