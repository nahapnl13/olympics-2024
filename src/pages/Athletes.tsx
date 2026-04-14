import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, CartesianGrid,
} from 'recharts'
import { useData } from '../hooks/useData'
import type { AthletesData, AthleteProfile, MedalCount } from '../types'
import { SectionHero } from '../components/SectionHero'
import { StatCard } from '../components/StatCard'
import { ChartWrapper } from '../components/ChartWrapper'
import { MedalBadge } from '../components/MedalBadge'

type Filter = 'all' | 'gold' | 'silver' | 'bronze'

function MedalTable({ medals, filter }: { medals: MedalCount[]; filter: Filter }) {
  const sorted = useMemo(() => {
    const key = filter === 'all' ? 'total' : filter
    return [...medals].sort((a, b) => b[key] - a[key]).slice(0, 10)
  }, [medals, filter])

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={sorted} layout="vertical" margin={{ left: 90, right: 20 }}>
        <XAxis type="number" tick={{ fontSize: 11 }} />
        <YAxis dataKey="country" type="category" tick={{ fontSize: 10 }} width={90} />
        <Tooltip />
        <Bar dataKey="gold" stackId="a" fill="#F4C430" name="Or" />
        <Bar dataKey="silver" stackId="a" fill="#9CA3AF" name="Argent" />
        <Bar dataKey="bronze" stackId="a" fill="#B45309" name="Bronze" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

function AthleteCard({
  athlete,
  selected,
  onSelect,
}: {
  athlete: AthleteProfile
  selected: boolean
  onSelect: () => void
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onSelect}
      className={`cursor-pointer rounded-2xl p-5 shadow transition-all ${
        selected
          ? 'bg-olympic-blue text-white ring-2 ring-olympic-gold ring-offset-2'
          : 'bg-white hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-serif font-bold flex-shrink-0 ${selected ? 'bg-white/20' : 'bg-olympic-light'}`}>
          {athlete.name[0]}
        </div>
        <div className="min-w-0">
          <div className={`font-serif font-bold truncate ${selected ? 'text-white' : 'text-olympic-dark'}`}>{athlete.name}</div>
          <div className={`text-xs truncate ${selected ? 'text-white/75' : 'text-gray-500'}`}>{athlete.country} · {athlete.discipline}</div>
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

export function Athletes() {
  const { data, loading } = useData<AthletesData & { progressions: Record<string, { year: number; score: number }[]> }>('/data/athletes.json')
  const [medalFilter, setMedalFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState('leon-marchand')

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-olympic-blue text-lg animate-pulse">Chargement…</div>
      </div>
    )
  }

  const athlete = data.athletes.find(a => a.id === selectedId)!
  const progression = data.progressions?.[selectedId] ?? []

  return (
    <div>
      <SectionHero
        title="Performances Athlète"
        subtitle="Records, médailles et statistiques des Jeux Olympiques Paris 2024"
        gradient="bg-gradient-to-br from-yellow-500 via-olympic-gold to-olympic-red"
        icon="🏅"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatCard value="10 714" label="Athlètes participants" icon="🏃" color="blue" />
          <StatCard value="64" label="Médailles France" icon="🇫🇷" color="red" />
          <StatCard value={data.worldRecords} label="Records du monde" icon="🌍" color="gold" />
          <StatCard value={data.olympicRecords} label="Records olympiques" icon="🏅" color="blue" />
        </div>

        {/* Medals table */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl font-serif font-bold text-olympic-dark">Tableau des médailles</h2>
            <div className="flex gap-2 flex-wrap">
              {(['all', 'gold', 'silver', 'bronze'] as Filter[]).map(f => (
                <button
                  key={f}
                  onClick={() => setMedalFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    medalFilter === f
                      ? 'bg-olympic-blue text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {f === 'all' ? 'Total' : f === 'gold' ? '🥇 Or' : f === 'silver' ? '🥈 Argent' : '🥉 Bronze'}
                </button>
              ))}
            </div>
          </div>
          <ChartWrapper title="Top 10 nations">
            <MedalTable medals={data.medals} filter={medalFilter} />
          </ChartWrapper>
        </div>

        {/* Athlete profiles */}
        <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-5">Profils des athlètes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {data.athletes.map(a => (
            <AthleteCard
              key={a.id}
              athlete={a}
              selected={selectedId === a.id}
              onSelect={() => setSelectedId(a.id)}
            />
          ))}
        </div>

        {/* Athlete detail */}
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
        >
          <ChartWrapper title={`Profil radar — ${athlete.name}`}>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={athlete.stats}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="label" tick={{ fontSize: 11, fill: '#4B5563' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="value" stroke="#0057A8" fill="#0057A8" fillOpacity={0.35} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartWrapper>

          <ChartWrapper title={`Progression — ${athlete.discipline}`}>
            {progression.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={progression}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                  <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#F4C430"
                    strokeWidth={3}
                    dot={{ fill: '#EF3340', r: 5, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[280px] flex items-center justify-center text-gray-400">Pas de données de progression</div>
            )}
          </ChartWrapper>

          {/* Bio + records */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-olympic-blue/10 flex items-center justify-center text-3xl font-serif font-black text-olympic-blue flex-shrink-0">
                {athlete.name[0]}
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-olympic-dark">{athlete.name}</h3>
                <p className="text-olympic-blue text-sm font-medium">{athlete.country} · {athlete.discipline}</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">{athlete.bio}</p>
            {athlete.records && (
              <div className="flex flex-wrap gap-2">
                {athlete.records.map((r, i) => (
                  <span key={i} className="bg-olympic-gold/10 border border-olympic-gold/30 text-olympic-dark text-sm px-3 py-1.5 rounded-full font-medium">
                    🏆 {r}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Records table */}
        <h2 className="text-2xl font-serif font-bold text-olympic-dark mb-5">Records battus à Paris 2024</h2>
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead className="bg-olympic-dark text-white text-xs uppercase tracking-wider">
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
                    <td className="px-4 py-3 text-sm font-medium">{r.country}</td>
                    <td className="px-4 py-3 text-sm font-bold text-olympic-blue">{r.value}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        r.type === 'world'
                          ? 'bg-olympic-gold text-white'
                          : 'bg-olympic-blue text-white'
                      }`}>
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
