import { Link } from 'react-router-dom'

const sections = [
  { to: '/ecosystem', label: '🌐 Écosystème JO' },
  { to: '/athletes', label: '🏅 Performances Athlète' },
  { to: '/legacy', label: '🏙️ Héritage Olympique' },
  { to: '/innovations', label: '💡 Innovations Technologiques' },
]

const members = [
  'Arthur D.',
  'Membre 2',
  'Membre 3',
  'Membre 4',
]

export function Footer() {
  return (
    <footer className="bg-olympic-dark text-gray-400 pt-12 pb-6 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🏅</span>
            <span className="text-white font-serif font-bold text-xl">Paris <span className="text-olympic-gold">2024</span></span>
          </div>
          <p className="text-sm leading-relaxed">
            Exploration interactive des Jeux Olympiques de Paris 2024 — l'Olympiade du Siècle.
          </p>
          <p className="text-xs mt-4 text-gray-600">Projet éducatif — 2024</p>
        </div>

        {/* Sections */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Sections</h4>
          <ul className="space-y-2">
            {sections.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm hover:text-white transition-colors duration-200 flex items-center gap-2"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Team + Sources */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Équipe</h4>
          <ul className="space-y-1 mb-6">
            {members.map(m => (
              <li key={m} className="text-sm">{m}</li>
            ))}
          </ul>
          <h4 className="text-white font-semibold mb-2 text-sm uppercase tracking-wider">Sources</h4>
          <ul className="text-xs space-y-1 text-gray-500">
            <li>paris2024.org</li>
            <li>olympics.com</li>
            <li>Wikipedia / INSEE / IPC</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-600">
        © 2024 Paris 2024 Olympic Games — Projet éducatif. Données : Paris2024.org, Wikipedia, IPC.
      </div>
    </footer>
  )
}
