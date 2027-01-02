import { useCallback } from 'react'

function useCopyToClipboard(addToast) {
  const copyToClipboard = useCallback(async (text, label = 'Dato', event) => {
    if (event) event.stopPropagation()

    try {
      await navigator.clipboard.writeText(text)
      if (addToast) {
        addToast(`${label} copiado: ${text}`, 'success')
      }
      return true
    } catch (error) {
      console.error('Error al copiar:', error)
      if (addToast) {
        addToast(`No se pudo copiar ${label.toLowerCase()}`, 'error')
      }
      return false
    }
  }, [addToast])

  return { copyToClipboard }
}

export default useCopyToClipboard
