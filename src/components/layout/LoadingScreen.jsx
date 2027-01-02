import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-night-canvas flex items-center justify-center px-6">
      <div className="text-center max-w-xs w-full">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-6 inline-flex"
        >
          <div className="w-16 h-16 rounded-2xl bg-cobalt-600 text-white flex items-center justify-center shadow-lg shadow-cobalt-600/25">
            <svg
              viewBox="0 0 24 24"
              className="w-9 h-9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5.5 7.5L12 18.5L18.5 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="7.5" r="2" fill="#BFDBFE" />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <h1 className="text-slate-900 dark:text-slate-50 text-2xl font-bold tracking-tight mb-1">
            Vértice
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            CRM Ventas y calificación comercial
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <Loader2 className="w-5 h-5 text-cobalt-600 dark:text-cobalt-400 animate-spin" />
          <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">
            Preparando espacio de trabajo...
          </p>
        </motion.div>

        <div className="mt-6 w-48 mx-auto bg-slate-200 dark:bg-night-subtle rounded-full h-1.5 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.2, duration: 1.6, ease: 'easeInOut' }}
            className="bg-cobalt-600 dark:bg-cobalt-400 h-full rounded-full"
          />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
