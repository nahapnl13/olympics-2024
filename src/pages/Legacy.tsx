import { motion } from 'framer-motion'
import { ReactCompareSlider } from 'react-compare-slider'
import { useData } from '../hooks/useData'
import type { LegacyData, BeforeAfter } from '../types'
import { SectionHero } from '../components/SectionHero'
import { StatCard } from '../components/StatCard'

function ColorPanel({ colorFrom, colorTo, caption }: { colorFrom: string; colorTo: string; caption: string }) {
  return (
    <div
      className="w-full h-full flex items-end"
      style={{ background: `linear-gradient(135deg, ${colorFrom}, ${colorTo})`, minHeight: '220px' }}
    >
      <div className="w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
        <p className="text-white text-sm font-medium leading-snug">{caption}</p>
      </div>
    </div>
  )
}

function BeforeAfterCard({ item }: { item: BeforeAfter }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow overflow-hidden"
    >
      <div className="px-5 py-3 border-b border-gray-100">
        <h4 className="font-serif font-bold text-olympic-dark text-sm">{item.label}</h4>
        <p className="text-xs text-gray-400 mt-0.5">⟵ Glissez pour comparer ⟶</p>
      </div>
      <ReactCompareSlider
        itemOne={<ColorPanel {...item.before} />}
        itemTwo={<ColorPanel {...item.after} />}
        style={{ height: '220px' }}
      />
    </motion.div>
  )
}

const periodConfig = {
  before: { label: 'Avant', bg: 'bg-gray-500', line: 'bg-gray-200' },
  during: { label: 'Pendant', bg: 'bg-olympic-blue', line: 'bg-blue-200' },
  after: { label: 'Après', bg: 'bg-emerald-600', line: 'bg-emerald-200' },
}

export function Legacy() {
  const { data, loading } = useData<LegacyData>('/data/legacy.json')

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-olympic-blue text-lg animate-pulse">Chargement…</div>
      </div>
    )
  }

  return (
    <div>
      <SectionHero
        title="Héritage Olympique"
        subtitle="Paris après les Jeux — une ville transformée pour les générations futures"
        gradient="bg-gradient-to-br from-emerald-700 via-emerald-800 to-olympic-dark"
        icon="🏙️"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <StatCard
            value={`${(data.economicImpact / 1000).toFixed(1)} Mds€`}
            label="Retombées économiques estimées"
            icon="💰"
            color="gold"
          />
          <StatCard
            value={data.jobsCreated.toLocaleString('fr-FR')}
            label="Emplois créés pendant les JO"
            icon="👷"
            color="blue"
          />
          <StatCard
            value={`${data.fishSpecies} espèces`}
            label="De poissons retrouvés dans la Seine"
            icon="🐟"
            color="blue"
          />
        </div>

        {/* Narrative */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-olympic-dark mb-2">
              Le récit d'une Parisienne
            </h2>
            <p className="text-gray-500">Raconté du point de vue d'une habitante du 10e arrondissement</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {data.chapters.map((chapter, i) => {
              const cfg = periodConfig[chapter.period]
              const isLast = i === data.chapters.length - 1
              return (
                <div key={chapter.id} className="flex gap-6 mb-0">
                  {/* Timeline */}
                  <div className="flex flex-col items-center flex-shrink-0 w-12">
                    <div className={`w-10 h-10 rounded-full ${cfg.bg} flex items-center justify-center text-white text-xs font-bold text-center leading-tight flex-shrink-0`}>
                      {cfg.label}
                    </div>
                    {!isLast && <div className={`w-0.5 flex-1 ${cfg.line} my-2`} style={{ minHeight: '40px' }} />}
                  </div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5 }}
                    className={`flex-1 pb-12 ${isLast ? 'pb-0' : ''}`}
                  >
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-olympic-dark mb-3">
                      {chapter.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5">{chapter.text}</p>
                    {chapter.quote && (
                      <motion.blockquote
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="border-l-4 border-olympic-gold pl-5 py-2 bg-yellow-50 rounded-r-xl"
                      >
                        <p className="text-lg font-serif italic text-olympic-dark leading-snug">
                          « {chapter.quote} »
                        </p>
                        {chapter.quoteAuthor && (
                          <footer className="text-xs text-gray-500 mt-2 font-medium">
                            — {chapter.quoteAuthor}
                          </footer>
                        )}
                      </motion.blockquote>
                    )}
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Before / After */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-olympic-dark mb-3 text-center"
          >
            Avant / Après
          </motion.h2>
          <p className="text-center text-gray-500 mb-8">Glissez le curseur pour comparer</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.beforeAfter.map(item => (
              <BeforeAfterCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Transformed quarters */}
        <div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-olympic-dark mb-8 text-center"
          >
            Quartiers transformés
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.quarters.map((q, i) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow p-6 border-t-4 border-emerald-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-xl">📍</div>
                  <h3 className="font-serif font-bold text-xl text-olympic-dark">{q.name}</h3>
                </div>
                <ul className="space-y-2">
                  {q.changes.map((change, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-emerald-500 mt-0.5 flex-shrink-0 font-bold">✓</span>
                      {change}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
