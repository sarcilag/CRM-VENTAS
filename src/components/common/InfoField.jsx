import { Copy } from 'lucide-react'

function InfoField({
  icon: IconComponent,
  label,
  value,
  size = 'md',
  mono = false,
  onCopy,
}) {
  const sizes = {
    sm: {
      container: 'p-3',
      icon: 'w-4 h-4',
      label: 'text-[11px] mb-0.5 uppercase tracking-wider',
      value: 'text-xs',
    },
    md: {
      container: 'p-4',
      icon: 'w-4 h-4',
      label: 'text-[11px] mb-1 uppercase tracking-wider',
      value: 'text-sm',
    },
  }

  const sizeClasses = sizes[size] || sizes.md

  return (
    <div
      className={`bg-slate-50/80 dark:bg-night-subtle/70 border border-slate-200/80 dark:border-night-borderStrong rounded-xl ${sizeClasses.container} transition-colors`}
    >
      <div className="flex items-start gap-2.5">
        <IconComponent
          className={`${sizeClasses.icon} text-slate-400 dark:text-slate-500 mt-0.5 shrink-0`}
        />
        <div className="flex-1 min-w-0">
          <label
            className={`${sizeClasses.label} font-semibold text-slate-500 dark:text-slate-400 block`}
          >
            {label}
          </label>
          <p
            className={`${sizeClasses.value} ${mono ? 'font-mono tabular-nums' : ''} text-slate-900 dark:text-slate-100 font-medium truncate`}
            title={String(value ?? '')}
          >
            {value}
          </p>
        </div>
        {onCopy && value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onCopy(String(value), label)
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-cobalt-600 hover:bg-cobalt-50 dark:text-slate-500 dark:hover:text-cobalt-400 dark:hover:bg-cobalt-500/15 transition-colors shrink-0"
            title={`Copiar ${label.toLowerCase()}`}
            aria-label={`Copiar ${label}`}
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}

export default InfoField
