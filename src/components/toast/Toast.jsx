import { useEffect, useRef } from 'react'

function Toast({ message, type = 'info', onClose }) {
  const onCloseRef = useRef(onClose)
  
  // Mantener la referencia actualizada
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const timer = setTimeout(() => {
      onCloseRef.current()
    }, 3000) // Auto-dismiss después de 3 segundos

    return () => clearTimeout(timer)
  }, []) // Sin dependencias - se ejecuta solo una vez al montar

  const typeStyles = {
    success: 'bg-green-500 dark:bg-green-600 text-white',
    error: 'bg-red-500 dark:bg-red-600 text-white',
    info: 'bg-blue-500 dark:bg-blue-600 text-white',
    warning: 'bg-yellow-500 dark:bg-yellow-600 text-white'
  }

  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
    warning: '⚠'
  }

  return (
    <div className={`${typeStyles[type]} px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px] animate-slide-in`}>
      <span className="text-xl font-bold">{icons[type]}</span>
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button 
        onClick={onClose}
        className="text-white hover:text-gray-200 font-bold text-lg"
      >
        ×
      </button>
    </div>
  )
}

export default Toast
