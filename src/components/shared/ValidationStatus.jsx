import { CheckCircle2, XCircle, Loader2, Clock } from 'lucide-react'

function StageIndicator({ state }) {
  if (state === 'loading') {
    return <Loader2 className="w-3.5 h-3.5 animate-spin text-vermilion dark:text-vermilion-dark shrink-0" />
  }
  if (state === 'success') {
    return <CheckCircle2 className="w-3.5 h-3.5 text-signal-emerald dark:text-signal-emeraldDark shrink-0" />
  }
  if (state === 'error') {
    return <XCircle className="w-3.5 h-3.5 text-signal-rose dark:text-signal-roseDark shrink-0" />
  }
  return <Clock className="w-3.5 h-3.5 text-ink-muted/50 dark:text-ink-lightMuted/50 shrink-0" />
}

function getStatusTextClass(state) {
  if (state === 'loading') return 'text-vermilion dark:text-vermilion-dark'
  if (state === 'success') return 'text-signal-emerald dark:text-signal-emeraldDark'
  if (state === 'error') return 'text-signal-rose dark:text-signal-roseDark'
  return 'text-ink-muted dark:text-ink-lightMuted'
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
        compact ? 'mt-3 p-2.5' : 'p-3.5'
      } bg-paper-surface/80 dark:bg-obsidian-surface/90 rounded-md border border-paper-border dark:border-obsidian-border text-xs`}
    >
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.key} className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <div className="mt-0.5">
                <StageIndicator state={row.state} />
              </div>
              <div className="min-w-0">
                <span className="font-medium text-ink dark:text-ink-light">{row.label}:</span>{' '}
                <span className={`${getStatusTextClass(row.state)} break-words`}>
                  {row.detail}
                </span>
              </div>
            </div>
            {typeof row.ms === 'number' && (
              <span className="font-mono text-[11px] tabular-nums text-ink-muted dark:text-ink-lightMuted shrink-0">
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
