import { motion } from 'framer-motion'

interface StatCardProps {
  value: string | number
  label: string
  icon: string
  color?: 'blue' | 'red' | 'gold'
}

const colorMap = {
  blue: { border: 'border-olympic-blue', text: 'text-olympic-blue', bg: 'bg-blue-50' },
  red: { border: 'border-olympic-red', text: 'text-olympic-red', bg: 'bg-red-50' },
  gold: { border: 'border-olympic-gold', text: 'text-olympic-gold', bg: 'bg-yellow-50' },
}

export function StatCard({ value, label, icon, color = 'blue' }: StatCardProps) {
  const c = colorMap[color]
  return (
    <motion.div
      whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`bg-white rounded-2xl border-b-4 ${c.border} shadow-md p-6 flex flex-col items-center gap-2 cursor-default`}
    >
      <div className={`w-12 h-12 rounded-full ${c.bg} flex items-center justify-center text-2xl`}>
        {icon}
      </div>
      <span className={`text-3xl font-black font-serif ${c.text} mt-1`}>{value}</span>
      <span className="text-gray-500 text-sm text-center leading-tight">{label}</span>
    </motion.div>
  )
}
