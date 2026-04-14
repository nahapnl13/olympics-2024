import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts'
import { useData } from '../hooks/useData'
import type { InnovationsData, Innovation, InnovationCategory } from '../types'
import { SectionHero } from '../components/SectionHero'
import { FlipCard } from '../components/FlipCard'
import { ChartWrapper } from '../components/ChartWrapper'

const CATEGORIES: InnovationCategory[] = [
  'IA & Data', 'Sécurité', 'Transport', 'Écoresponsabilité', 'Diffusion médias',
]

const CATEGORY_COLORS: Record<InnovationCategory, string> = {
  'IA & Data': '#0057A8',
  'Sécurité': '#EF3340',
  'Transport': '#8B5CF6',
  'Écoresponsabilité': '#10B981',
  'Diffusion médias': '#F4C430',
}

function ImpactGauge({ value, color }: { value: number; color: string }) {
  return (
    <div className="relative h-2 bg-white/30 rounded-full overflow-hidden">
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
        <div
          className="h-full w-full flex flex-col items-center justify-center gap-3 p-6 text-center"
          style={{ background: `linear-gradient(135deg, ${color}18, ${color}35)` }}
        >
          <div className="text-5xl">{innovation.icon}</div>
          <h4 className="font-serif font-bold text-olympic-dark text-base leading-tight">{innovation.name}</h4>
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: color }}
          >
            {innovation.category}
          </span>
          <p className="text-xs text-gray-400 mt-1">Cliquer pour plus de détails</p>
        </div>
      }
      back={
        <div
          className="h-full w-full flex flex-col justify-between p-5 text-white"
          style={{ background: `linear-gradient(135deg, ${color}ee, ${color})` }}
        >
          <div>
            <h4 className="font-serif font-bold text-base mb-3 leading-tight">{innovation.name}</h4>
            <p className="text-xs leading-relaxed opacity-90">{innovation.description}</p>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs opacity-75 mb-1.5">
              <span>Impact</span>
              <span className="font-bold">{innovation.impact}%</span>
            </div>
            <ImpactGauge value={innovation.impact} color="rgba(255,255,255,0.9)" />
            <div className="mt-3 font-bold text-sm border-t border-white/20 pt-3">
              {innovation.keyFigure}
            </div>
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
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-olympic-blue text-lg animate-pulse">Chargement…</div>
      </div>
    )
  }

  const filtered = activeCategory === 'Toutes'
    ? data.innovations
    : data.innovations.filter((i: Innovation) => i.category === activeCategory)

  return (
    <div>
      <SectionHero
        title="Innovations Technologiques"
        subtitle="IA, drones, énergie renouvelable — Paris 2024 a redéfini l'excellence technologique"
        gradient="bg-gradient-to-br from-purple-800 via-purple-900 to-olympic-dark"
        icon="💡"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* KPI band */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { v: '15', l: 'Innovations majeures', i: '🚀' },
            { v: '500', l: 'Drones déployés', i: '🚁' },
            { v: '100%', l: 'Énergie renouvelable', i: '🌱' },
            { v: '-50%', l: 'Empreinte carbone', i: '♻️' },
          ].map(({ v, l, i }) => (
            <div key={l} className="bg-white rounded-2xl shadow p-4 md:p-5 text-center">
              <div className="text-2xl mb-1">{i}</div>
              <div className="text-xl md:text-2xl font-serif font-black text-purple-700">{v}</div>
              <div className="text-xs text-gray-500 mt-1">{l}</div>
            </div>
          ))}
        </div>

        {/* Radar chart */}
        <div className="mb-12 max-w-lg mx-auto">
          <ChartWrapper title="Score d'innovation par catégorie">
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={data.radarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: '#4B5563' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="score" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.35} strokeWidth={2} />
                <Tooltip formatter={(v: unknown) => [`${v}/100`, 'Score']} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['Toutes', ...CATEGORIES] as (InnovationCategory | 'Toutes')[]).map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
              style={
                activeCategory === cat
                  ? { backgroundColor: cat === 'Toutes' ? '#8B5CF6' : CATEGORY_COLORS[cat as InnovationCategory] }
                  : {}
              }
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Innovation flip cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12"
          >
            {filtered.map((innovation: Innovation, i: number) => (
              <motion.div
                key={innovation.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <InnoCard innovation={innovation} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Impact gauges */}
        <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-5">Indicateurs d'impact</h2>
        <div className="bg-white rounded-2xl shadow p-6 space-y-5">
          {data.innovations.slice(0, 10).map((inno: Innovation) => {
            const color = CATEGORY_COLORS[inno.category]
            return (
              <div key={inno.id}>
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="font-medium text-olympic-dark">{inno.icon} {inno.name}</span>
                  <span className="font-bold text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>
                    {inno.impact}%
                  </span>
                </div>
                <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${inno.impact}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
