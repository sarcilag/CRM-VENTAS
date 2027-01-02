import { createContext, useContext, useMemo } from 'react'
import useToast from '../hooks/useToast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const { toasts, addToast, removeToast } = useToast()
  const value = useMemo(() => ({ toasts, addToast, removeToast }), [toasts, addToast, removeToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToastContext() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToastContext debe ser usado dentro de ToastProvider')
  }
  return context
}
