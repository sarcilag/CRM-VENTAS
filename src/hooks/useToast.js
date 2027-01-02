import { useCallback, useRef, useState } from 'react'

function useToast() {
  const [toasts, setToasts] = useState([])
  const counterRef = useRef(0)

  const addToast = useCallback((message, type = 'info') => {
    counterRef.current += 1
    const id = `${Date.now()}-${counterRef.current}`
    setToasts((prev) => [...prev.slice(-3), { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return { toasts, addToast, removeToast }
}

export default useToast
