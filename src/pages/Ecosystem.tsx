import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import * as d3 from 'd3'
import { useData } from '../hooks/useData'
import type { EcosystemData, Actor, Venue } from '../types'
import { SectionHero } from '../components/SectionHero'
import { Drawer } from '../components/Drawer'
import { ChartWrapper } from '../components/ChartWrapper'

type Tab = 'acteurs' | 'sites' | 'financement'

// D3 tree chart using React SVG rendering
function OrgChart({ data, onSelect }: { data: Actor; onSelect: (a: Actor) => void }) {
  const width = 700
  const height = 380

  const root = d3.hierarchy(data)
  const treeLayout = d3.tree<Actor>().size([width - 100, height - 80])
  treeLayout(root as d3.HierarchyNode<Actor>)

  const linkGen = d3.linkVertical<d3.HierarchyLink<Actor>, d3.HierarchyPointNode<Actor>>()
    .x(d => (d as any).x)
    .y(d => (d as any).y)

  const depthColors = ['#0057A8', '#EF3340', '#F4C430', '#10B981']

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[400px]">
        <g transform="translate(50,40)">
          {root.links().map((link, i) => (
            <path
              key={i}
              d={linkGen(link as any) ?? ''}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={2}
            />
          ))}
          {root.descendants().map((node, i) => {
            const n = node as any
            const color = depthColors[node.depth] ?? '#6B7280'
            const r = node.depth === 0 ? 22 : 15
            return (
              <g
                key={i}
                transform={`translate(${n.x},${n.y})`}
                onClick={() => onSelect(node.data)}
                className="cursor-pointer group"
              >
                <circle r={r + 6} fill={color} opacity={0} className="group-hover:opacity-10 transition-opacity" />
                <circle r={r} fill={color} stroke="white" strokeWidth={3} />
                <text
                  textAnchor="middle"
                  dy={r + 18}
                  fontSize={node.depth === 0 ? 12 : 10}
                  fontWeight={node.depth === 0 ? 'bold' : 'normal'}
                  fill="#1A1A2E"
                  fontFamily="serif"
                >
                  {node.data.name}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

// Venue cards grid
function VenueGrid({ venues, onSelect }: { venues: Venue[]; onSelect: (v: Venue) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {venues.map((v, i) => (
        <motion.div
          key={v.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0,87,168,0.15)' }}
          onClick={() => onSelect(v)}
          className="bg-white rounded-xl p-5 shadow cursor-pointer border border-transparent hover:border-olympic-blue/30 transition-all"
        >
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-serif font-bold text-olympic-dark leading-tight">{v.name}</h4>
            <span className="text-xs bg-olympic-blue/10 text-olympic-blue px-2 py-0.5 rounded-full ml-2 flex-shrink-0">{v.city}</span>
          </div>
          <p className="text-xs text-olympic-red font-medium mb-2">{v.sport.join(' · ')}</p>
          <p className="text-xs text-gray-500">{v.capacity.toLocaleString('fr-FR')} places</p>
        </motion.div>
      ))}
    </div>
  )
}

export function Ecosystem() {
  const { data, loading } = useData<EcosystemData>('/data/ecosystem.json')
  const [tab, setTab] = useState<Tab>('acteurs')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerContent, setDrawerContent] = useState<{ title: string; lines: string[] }>({ title: '', lines: [] })

  const openActor = (a: Actor) => {
    setDrawerContent({
      title: a.name,
      lines: [a.role, '', a.description],
    })
    setDrawerOpen(true)
  }

  const openVenue = (v: Venue) => {
    setDrawerContent({
      title: v.name,
      lines: [
        `📍 ${v.city}`,
        `🏟️ ${v.capacity.toLocaleString('fr-FR')} places`,
        `🏋️ ${v.sport.join(', ')}`,
        '',
        v.description,
      ],
    })
    setDrawerOpen(true)
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'acteurs', label: '🌐 Acteurs' },
    { id: 'sites', label: '📍 Sites' },
    { id: 'financement', label: '💰 Financement' },
  ]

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
        title="Écosystème des JO"
        subtitle="206 nations, 35 sites, 9 milliards d'euros — découvrez la mécanique des Jeux"
        gradient="bg-gradient-to-br from-olympic-blue to-olympic-dark"
        icon="🌐"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { v: '206', l: 'Nations participantes', i: '🌍' },
            { v: '10 714', l: 'Athlètes', i: '🏃' },
            { v: '32', l: 'Sports', i: '🏅' },
            { v: '9 Mds€', l: 'Budget global', i: '💰' },
          ].map(({ v, l, i }) => (
            <div key={l} className="bg-white rounded-2xl shadow p-4 md:p-5 text-center">
              <div className="text-2xl mb-1">{i}</div>
              <div className="text-xl md:text-2xl font-serif font-black text-olympic-blue">{v}</div>
              <div className="text-xs text-gray-500 mt-1">{l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                tab === t.id
                  ? 'bg-olympic-blue text-white shadow-md shadow-olympic-blue/20'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'acteurs' && (
          <motion.div key="acteurs" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ChartWrapper title="Organigramme des acteurs — cliquez sur un nœud pour les détails">
              <OrgChart data={data.actors} onSelect={openActor} />
            </ChartWrapper>
            <p className="text-center text-xs text-gray-400 mt-3">Cliquez sur un nœud pour afficher plus de détails</p>
          </motion.div>
        )}

        {tab === 'sites' && (
          <motion.div key="sites" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <ChartWrapper title="Sites de compétition Paris 2024">
              <VenueGrid venues={data.venues} onSelect={openVenue} />
            </ChartWrapper>
          </motion.div>
        )}

        {tab === 'financement' && (
          <motion.div key="financement" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <ChartWrapper title="Budget par poste (en millions €) — Total : 8 800 M€">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={data.budget} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <XAxis dataKey="category" tick={{ fontSize: 11 }} angle={-20} textAnchor="end" height={50} />
                  <YAxis unit=" M€" tick={{ fontSize: 11 }} width={70} />
                  <Tooltip formatter={(v: unknown) => [`${v} M€`, 'Budget']} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {data.budget.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartWrapper>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.budget.map(b => (
                <div key={b.category} className="bg-white rounded-xl p-4 shadow flex items-center gap-3">
                  <div className="w-3 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
                  <div>
                    <div className="text-xs text-gray-500">{b.category}</div>
                    <div className="text-xl font-serif font-bold" style={{ color: b.color }}>{b.amount} M€</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title={drawerContent.title}>
        <div className="space-y-2">
          {drawerContent.lines.map((line, i) => (
            line === ''
              ? <div key={i} className="h-2" />
              : <p key={i} className="text-gray-700 leading-relaxed text-sm">{line}</p>
          ))}
        </div>
      </Drawer>
    </div>
  )
}
