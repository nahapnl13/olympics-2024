import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Ecosystem } from './pages/Ecosystem'
import { Athletes } from './pages/Athletes'
import { Legacy } from './pages/Legacy'
import { Innovations } from './pages/Innovations'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/athletes" element={<Athletes />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/innovations" element={<Innovations />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-olympic-light flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-16">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  )
}
