interface MedalBadgeProps {
  type: 'gold' | 'silver' | 'bronze'
  event: string
}

const cfg = {
  gold: { bg: 'bg-yellow-400', emoji: '🥇' },
  silver: { bg: 'bg-gray-300', emoji: '🥈' },
  bronze: { bg: 'bg-amber-600', emoji: '🥉' },
}

export function MedalBadge({ type, event }: MedalBadgeProps) {
  const { bg, emoji } = cfg[type]
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white ${bg} shadow-sm`}>
      {emoji} {event}
    </span>
  )
}
