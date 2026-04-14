import { motion } from 'framer-motion'

interface SectionHeroProps {
  title: string
  subtitle: string
  gradient: string
  icon?: string
}

export function SectionHero({ title, subtitle, gradient, icon }: SectionHeroProps) {
  return (
    <div className={`${gradient} py-16 md:py-24 px-6 text-white text-center relative overflow-hidden`}>
      {/* Decorative background rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border border-white/10" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        {icon && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="text-5xl mb-4"
          >
            {icon}
          </motion.div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-serif font-black mb-4 leading-tight"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  )
}
