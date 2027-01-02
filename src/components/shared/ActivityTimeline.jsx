import { useState } from 'react'
import { MessageSquarePlus, ShieldCheck, Activity, FileText } from 'lucide-react'

function getNoteIcon(type) {
  if (type === 'validation') return ShieldCheck
  if (type === 'system') return Activity
  return FileText
}

function getNoteBadgeClass(type) {
  if (type === 'validation') {
    return 'text-signal-emerald dark:text-signal-emeraldDark bg-signal-emerald/10 dark:bg-signal-emeraldDark/10'
  }
  if (type === 'system') {
    return 'text-ink-muted dark:text-ink-lightMuted bg-paper-surface dark:bg-obsidian-surface'
  }
  return 'text-vermilion dark:text-vermilion-dark bg-vermilion/10 dark:bg-vermilion-dark/15'
}

function ActivityTimeline({ notes = [], onAddNote }) {
  const [draft, setDraft] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    onAddNote(draft)
    setDraft('')
  }

  return (
    <div className="border-t border-paper-border dark:border-obsidian-border pt-5 mt-5">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-lightMuted">
          Historial y notas del equipo
        </h4>
        <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted tabular-nums">
          {notes.length} {notes.length === 1 ? 'registro' : 'registros'}
        </span>
      </div>

      {onAddNote && (
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Agregar nota de seguimiento comercial..."
              aria-label="Nueva nota de seguimiento"
              className="flex-1 px-3 py-2 text-xs bg-paper-card dark:bg-obsidian border border-paper-border dark:border-obsidian-border rounded-md text-ink dark:text-ink-light placeholder-ink-muted/70 dark:placeholder-ink-lightMuted/70 focus:outline-none focus:ring-2 focus:ring-vermilion/25 focus:border-vermilion dark:focus:border-vermilion-dark transition-colors"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md bg-ink text-paper hover:bg-ink/90 dark:bg-ink-light dark:text-obsidian dark:hover:bg-ink-light/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              Guardar
            </button>
          </div>
        </form>
      )}

      {notes.length === 0 ? (
        <p className="text-xs text-ink-muted dark:text-ink-lightMuted py-3">
          Todavía no hay actividad registrada para este contacto.
        </p>
      ) : (
        <ol className="space-y-3 relative before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-paper-border dark:before:bg-obsidian-border">
          {notes.map((entry) => {
            const Icon = getNoteIcon(entry.type)
            return (
              <li key={entry.id} className="relative pl-9">
                <span
                  className={`absolute left-0 top-0.5 w-7 h-7 rounded-md flex items-center justify-center border border-paper-border dark:border-obsidian-border ${getNoteBadgeClass(entry.type)}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <div className="bg-paper-surface/60 dark:bg-obsidian-surface/60 border border-paper-border/80 dark:border-obsidian-border rounded-md px-3 py-2">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold text-ink dark:text-ink-light">
                      {entry.author || 'Equipo Comercial'}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted dark:text-ink-lightMuted tabular-nums">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted dark:text-ink-lightMuted leading-relaxed">
                    {entry.text}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export default ActivityTimeline
