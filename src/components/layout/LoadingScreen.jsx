import { motion } from 'framer-motion'
import { Users, Loader2 } from 'lucide-react'

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center">
      <div className="text-center">
        {/* Logo animado */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.8, 
            ease: "easeOut",
            type: "spring",
            stiffness: 100
          }}
          className="mb-8 inline-block"
        >
          <div className="bg-white p-6 rounded-2xl shadow-2xl">
            <Users className="w-20 h-20 text-blue-600" />
          </div>
        </motion.div>

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-white text-4xl font-bold mb-2">CRM de Ventas</h1>
          <p className="text-blue-200 text-lg mb-8">
            Sistema de Gestión de Pipeline
          </p>
        </motion.div>

        {/* Spinner de carga */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <Loader2 className="w-8 h-8 text-white animate-spin" />
          <p className="text-blue-100 text-sm">Cargando aplicación...</p>
        </motion.div>

        {/* Barra de progreso */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 240 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 mx-auto"
        >
          <div className="bg-blue-800/50 rounded-full h-1.5 overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ 
                delay: 1, 
                duration: 2,
                ease: "easeInOut"
              }}
              className="bg-white h-full rounded-full"
            />
          </div>
        </motion.div>

        {/* Versión */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-blue-300 text-xs mt-12"
        >
          Versión 1.0.0
        </motion.p>
      </div>
    </div>
  )
}

export default LoadingScreen
