import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function useCounter(target: number, duration = 2000) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(ease * target))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return value
}

const sections = [
  {
    to: '/ecosystem',
    icon: '🌐',
    title: 'Écosystème JO',
    desc: 'Acteurs, sites et financement des Jeux',
    stat: '206 nations',
    color: 'blue' as const,
    gradient: 'from-blue-50 to-blue-100',
    border: 'border-olympic-blue',
  },
  {
    to: '/athletes',
    icon: '🏅',
    title: 'Performances',
    desc: 'Records, médailles et profils d\'athlètes',
    stat: '329 épreuves',
    color: 'gold' as const,
    gradient: 'from-yellow-50 to-yellow-100',
    border: 'border-olympic-gold',
  },
  {
    to: '/legacy',
    icon: '🏙️',
    title: 'Héritage',
    desc: 'Impact durable sur Paris et ses habitants',
    stat: '11,1 Mds€',
    color: 'blue' as const,
    gradient: 'from-emerald-50 to-emerald-100',
    border: 'border-emerald-500',
  },
  {
    to: '/innovations',
    icon: '💡',
    title: 'Innovations',
    desc: 'IA, sécurité, écoresponsabilité, médias',
    stat: '15 innovations',
    color: 'red' as const,
    gradient: 'from-purple-50 to-purple-100',
    border: 'border-purple-500',
  },
]

export function Home() {
  const athletes = useCounter(10714)
  const nations = useCounter(206)
  const events = useCounter(329)
  const sports = useCounter(32)

  return (
    <div>
      {/* Hero */}
      <div className="relative min-h-[88vh] bg-gradient-to-br from-olympic-dark via-[#003580] to-black flex flex-col items-center justify-center text-white text-center px-4 overflow-hidden">
        {/* Olympic rings decorative */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['#0057A8', '#000', '#EF3340', '#F4C430', '#10B981'].map((c, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.08 }}
              transition={{ delay: i * 0.15, duration: 1 }}
              className="absolute rounded-full border-[8px]"
              style={{
                width: 160 + i * 60,
                height: 160 + i * 60,
                borderColor: c,
                right: `${-5 + i * 8}%`,
                top: `${10 + i * 5}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-olympic-gold font-semibold tracking-[0.2em] uppercase mb-6 text-xs md:text-sm"
          >
            26 Juillet — 11 Août 2024 · Paris, France
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl font-serif font-black mb-4 leading-none"
          >
            Paris <span className="text-olympic-gold">2024</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-3xl font-light opacity-80 mb-12"
          >
            L'Olympiade du Siècle
          </motion.p>

          {/* Animated counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 max-w-2xl mx-auto"
          >
            {[
              { value: athletes.toLocaleString('fr-FR'), label: 'Athlètes' },
              { value: nations, label: 'Nations' },
              { value: events, label: 'Épreuves' },
              { value: sports, label: 'Sports' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-black font-serif text-olympic-gold tabular-nums">
                  {value}
                </div>
                <div className="text-xs md:text-sm text-gray-400 mt-1 tracking-wide">{label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/ecosystem"
              className="inline-block bg-olympic-gold text-olympic-dark font-bold px-8 py-4 rounded-full text-base hover:bg-yellow-300 transition-colors shadow-lg shadow-olympic-gold/20"
            >
              Explorer les JO →
            </Link>
            <Link
              to="/athletes"
              className="inline-block border border-white/30 text-white font-medium px-8 py-4 rounded-full text-base hover:bg-white/10 transition-colors"
            >
              Voir les performances
            </Link>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs"
        >
          <span>Défiler</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
            className="w-0.5 h-6 bg-white/30 rounded-full"
          />
        </motion.div>
      </div>

      {/* Section cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-olympic-dark mb-4">
            4 dimensions des Jeux
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Explorez chaque facette de l'Olympiade à travers des visualisations interactives
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((s, i) => (
            <motion.div
              key={s.to}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link to={s.to} className="block group h-full">
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`bg-white rounded-2xl border-t-4 ${s.border} shadow-md p-8 text-center h-full flex flex-col items-center gap-3`}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-4xl shadow-sm`}>
                    {s.icon}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-olympic-dark">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{s.desc}</p>
                  <span className="text-sm font-bold text-olympic-blue group-hover:text-olympic-gold transition-colors">
                    {s.stat} →
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key figures band */}
      <div className="bg-olympic-dark text-white py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: '🏟️', value: '35', label: 'Sites de compétition' },
            { icon: '🌍', value: '4 Mds', label: 'Téléspectateurs' },
            { icon: '💰', value: '8,8 Mds€', label: 'Budget total' },
            { icon: '🏊', value: '1,4 Md€', label: 'Pour nettoyer la Seine' },
          ].map(({ icon, value, label }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-3xl">{icon}</span>
              <span className="text-2xl md:text-3xl font-serif font-black text-olympic-gold">{value}</span>
              <span className="text-xs text-gray-400">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
