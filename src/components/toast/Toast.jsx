import { useEffect, useRef } from 'react'
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react'

function Toast({ message, type = 'info', onClose }) {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const timer = setTimeout(() => {
      onCloseRef.current()
    }, 3400)

    return () => clearTimeout(timer)
  }, [])

  const accents = {
    success: {
      bar: 'bg-signal-emerald dark:bg-signal-emeraldDark',
      icon: CheckCircle2,
      iconClass: 'text-signal-emerald dark:text-signal-emeraldDark',
    },
    error: {
      bar: 'bg-signal-rose dark:bg-signal-roseDark',
      icon: XCircle,
      iconClass: 'text-signal-rose dark:text-signal-roseDark',
    },
    info: {
      bar: 'bg-vermilion dark:bg-vermilion-dark',
      icon: Info,
      iconClass: 'text-vermilion dark:text-vermilion-dark',
    },
    warning: {
      bar: 'bg-signal-amber dark:bg-signal-amberDark',
      icon: AlertTriangle,
      iconClass: 'text-signal-amber dark:text-signal-amberDark',
    },
  }

  const config = accents[type] || accents.info
  const Icon = config.icon

  return (
    <div
      role="status"
      className="relative overflow-hidden bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border text-ink dark:text-ink-light pl-4 pr-3 py-3 rounded-md shadow-lg flex items-center gap-3 min-w-[290px] max-w-sm animate-slide-in"
    >
      <span className={`absolute left-0 top-0 bottom-0 w-1 ${config.bar}`} aria-hidden="true" />
      <Icon className={`w-4 h-4 shrink-0 ${config.iconClass}`} />
      <p className="flex-1 text-xs font-medium leading-snug">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="p-1 rounded text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export default Toast
