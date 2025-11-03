function useCopyToClipboard(addToast) {
  const copyToClipboard = async (text, e) => {
    if (e) e.stopPropagation()
    
    try {
      await navigator.clipboard.writeText(text)
      if (addToast) {
        addToast(`Email copiado: ${text}`, 'success')
      }
      return true
    } catch (error) {
      console.error('Error al copiar:', error)
      if (addToast) {
        addToast('Error al copiar email', 'error')
      }
      return false
    }
  }

  return copyToClipboard
}

export default useCopyToClipboard
