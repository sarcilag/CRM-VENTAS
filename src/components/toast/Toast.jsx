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
      bar: 'bg-emerald-600 dark:bg-emerald-400',
      icon: CheckCircle2,
      iconClass: 'text-emerald-600 dark:text-emerald-400',
    },
    error: {
      bar: 'bg-rose-600 dark:bg-rose-400',
      icon: XCircle,
      iconClass: 'text-rose-600 dark:text-rose-400',
    },
    info: {
      bar: 'bg-cobalt-600 dark:bg-cobalt-400',
      icon: Info,
      iconClass: 'text-cobalt-600 dark:text-cobalt-400',
    },
    warning: {
      bar: 'bg-amber-500 dark:bg-amber-400',
      icon: AlertTriangle,
      iconClass: 'text-amber-600 dark:text-amber-400',
    },
  }

  const config = accents[type] || accents.info
  const Icon = config.icon

  return (
    <div
      role="status"
      className="relative overflow-hidden bg-white dark:bg-night-panel border border-slate-200 dark:border-night-borderStrong text-slate-900 dark:text-slate-100 pl-4 pr-3 py-3 rounded-xl shadow-lg shadow-slate-900/10 flex items-center gap-3 min-w-[290px] max-w-sm animate-slide-in"
    >
      <span className={`absolute left-0 top-0 bottom-0 w-1 ${config.bar}`} aria-hidden="true" />
      <Icon className={`w-4 h-4 shrink-0 ${config.iconClass}`} />
      <p className="flex-1 text-xs font-medium leading-snug">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-500 dark:hover:text-slate-200 dark:hover:bg-night-subtle transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export default Toast
