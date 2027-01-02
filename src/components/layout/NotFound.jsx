import { motion } from 'framer-motion'
import { AlertCircle, Home, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-night-canvas flex items-center justify-center px-6">
      <div className="text-center max-w-md w-full bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl p-8 shadow-card">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-5 inline-flex p-3.5 rounded-2xl bg-rose-50 border border-rose-200 dark:bg-rose-950/50 dark:border-rose-800/60"
        >
          <AlertCircle className="w-8 h-8 text-rose-600 dark:text-rose-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-600 dark:text-cobalt-400 mb-2">
            Error 404
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-2">
            Ruta no encontrada
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-7 leading-relaxed">
            La vista que intentas abrir no existe o cambió de ubicación dentro del CRM.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.3 }}
          className="flex flex-col sm:flex-row gap-2.5 justify-center"
        >
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-subtle text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver atrás
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cobalt-600 hover:bg-cobalt-700 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 text-white transition-colors"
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
