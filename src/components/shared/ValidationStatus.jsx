import { CheckCircle2, XCircle, Loader2, Clock } from 'lucide-react'

function StageIndicator({ state }) {
  if (state === 'loading') {
    return <Loader2 className="w-3.5 h-3.5 animate-spin text-cobalt-600 dark:text-cobalt-400 shrink-0" />
  }
  if (state === 'success') {
    return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
  }
  if (state === 'error') {
    return <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
  }
  return <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
}

function getStatusTextClass(state) {
  if (state === 'loading') return 'text-cobalt-600 dark:text-cobalt-400'
  if (state === 'success') return 'text-emerald-700 dark:text-emerald-400'
  if (state === 'error') return 'text-rose-700 dark:text-rose-400'
  return 'text-slate-500 dark:text-slate-400'
}

function ValidationStatus({ status, compact = false }) {
  if (!status) return null

  const rows = [
    {
      key: 'registry',
      label: 'Registro nacional',
      state: status.registry,
      ms: status.registryMs,
      detail:
        status.registry === 'loading'
          ? 'Consultando...'
          : status.registryMessage || (status.registry === 'success' ? 'Aprobado' : 'Rechazado'),
    },
    {
      key: 'judicial',
      label: 'Antecedentes',
      state: status.judicial,
      ms: status.judicialMs,
      detail:
        status.judicial === 'loading'
          ? 'Consultando...'
          : status.judicialMessage || (status.judicial === 'success' ? 'Sin registros' : 'Con alertas'),
    },
  ]

  if (status.score) {
    rows.push({
      key: 'score',
      label: 'Score interno',
      state: status.score,
      ms: status.scoreMs,
      detail:
        status.score === 'loading'
          ? 'Calculando...'
          : status.scoreMessage || (status.score === 'success' ? 'Aprobado' : 'Insuficiente'),
    })
  }

  return (
    <div
      className={`${
        compact ? 'mt-3 p-3' : 'p-3.5'
      } bg-slate-50 dark:bg-night-subtle/80 rounded-xl border border-slate-200/90 dark:border-night-borderStrong text-xs`}
    >
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.key} className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <div className="mt-0.5">
                <StageIndicator state={row.state} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-slate-800 dark:text-slate-100">{row.label}:</span>{' '}
                <span className={`${getStatusTextClass(row.state)} break-words`}>
                  {row.detail}
                </span>
              </div>
            </div>
            {typeof row.ms === 'number' && (
              <span className="font-mono text-[11px] font-medium tabular-nums px-1.5 py-0.5 rounded-md bg-white dark:bg-night-panel border border-slate-200/80 dark:border-night-borderStrong text-slate-500 dark:text-slate-400 shrink-0">
                {row.ms} ms
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ValidationStatus
