import { createContext, useContext } from 'react'
import useToast from '../hooks/useToast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const { toasts, addToast, removeToast } = useToast()

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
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
