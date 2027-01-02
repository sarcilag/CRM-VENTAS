import { useState } from 'react'
import { MessageSquarePlus, ShieldCheck, Activity, FileText } from 'lucide-react'

function getNoteIcon(type) {
  if (type === 'validation') return ShieldCheck
  if (type === 'system') return Activity
  return FileText
}

function getNoteBadgeClass(type) {
  if (type === 'validation') {
    return 'text-emerald-700 bg-[#ECFDF5] border-[#A7F3D0] dark:text-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-800/70'
  }
  if (type === 'system') {
    return 'text-slate-500 bg-slate-100 border-slate-200 dark:text-slate-400 dark:bg-night-subtle dark:border-night-borderStrong'
  }
  return 'text-cobalt-600 bg-cobalt-50 border-cobalt-200 dark:text-cobalt-400 dark:bg-cobalt-500/15 dark:border-cobalt-500/30'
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
    <div className="border-t border-slate-200/80 dark:border-night-border pt-5 mt-5">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Historial y notas
        </h4>
        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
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
              className="flex-1 px-3 py-2 text-xs bg-white dark:bg-night-canvas border border-slate-200 dark:border-night-borderStrong rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cobalt-500/25 focus:border-cobalt-600 dark:focus:border-cobalt-400 transition-colors"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              Guardar
            </button>
          </div>
        </form>
      )}

      {notes.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 py-3">
          Todavía no hay actividad registrada para este contacto.
        </p>
      ) : (
        <ol className="space-y-3 relative before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-night-borderStrong">
          {notes.map((entry) => {
            const Icon = getNoteIcon(entry.type)
            return (
              <li key={entry.id} className="relative pl-9">
                <span
                  className={`absolute left-0 top-0.5 w-7 h-7 rounded-lg flex items-center justify-center border ${getNoteBadgeClass(entry.type)}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <div className="bg-slate-50/80 dark:bg-night-subtle/70 border border-slate-200/80 dark:border-night-borderStrong rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">
                      {entry.author || 'Equipo Comercial'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 tabular-nums">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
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
