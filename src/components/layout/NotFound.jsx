import { motion } from 'framer-motion'
import { AlertCircle, Home, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-paper dark:bg-obsidian flex items-center justify-center px-6">
      <div className="text-center max-w-md bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-8">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="mb-5 inline-flex p-4 rounded-md bg-signal-rose/10 dark:bg-signal-roseDark/15"
        >
          <AlertCircle className="w-10 h-10 text-signal-rose dark:text-signal-roseDark" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
        >
          <h1 className="font-serif text-7xl text-ink dark:text-ink-light mb-2 leading-none">404</h1>
          <h2 className="text-lg font-semibold text-ink dark:text-ink-light mb-2">
            Ruta no encontrada
          </h2>
          <p className="text-sm text-ink-muted dark:text-ink-lightMuted mb-7">
            La vista que intentas abrir no existe o cambió de ubicación dentro del CRM.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.35 }}
          className="flex flex-col sm:flex-row gap-2.5 justify-center"
        >
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium border border-paper-border dark:border-obsidian-border bg-paper-surface dark:bg-obsidian-surface text-ink dark:text-ink-light hover:bg-paper-border/60 dark:hover:bg-obsidian-border transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver atrás
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium bg-vermilion hover:bg-vermilion-hover dark:bg-vermilion-dark dark:hover:bg-vermilion-darkHover text-white dark:text-obsidian transition-colors"
          >
            <Home className="w-4 h-4" />
            Ir al inicio
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound
