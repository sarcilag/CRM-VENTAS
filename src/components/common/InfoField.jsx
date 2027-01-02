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
      className={`bg-paper-surface/70 dark:bg-obsidian-surface/80 border border-paper-border dark:border-obsidian-border rounded-md ${sizeClasses.container} transition-colors`}
    >
      <div className="flex items-start gap-3">
        <IconComponent
          className={`${sizeClasses.icon} text-ink-muted dark:text-ink-lightMuted mt-0.5 shrink-0`}
        />
        <div className="flex-1 min-w-0">
          <label
            className={`${sizeClasses.label} font-medium text-ink-muted dark:text-ink-lightMuted block`}
          >
            {label}
          </label>
          <p
            className={`${sizeClasses.value} ${mono ? 'font-mono tabular-nums' : ''} text-ink dark:text-ink-light font-medium truncate`}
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
            className="p-1.5 rounded text-ink-muted hover:text-ink hover:bg-paper-border/60 dark:text-ink-lightMuted dark:hover:text-ink-light dark:hover:bg-obsidian-border transition-colors shrink-0"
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
