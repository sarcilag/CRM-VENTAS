import { getScoreTier } from '../../services/validationService'

function ScoreBreakdownCard({ score = 0, breakdown = [], validationMetrics }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0))
  const tier = getScoreTier(safeScore)

  const radius = 34
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (safeScore / 100) * circumference

  const ringColor =
    safeScore >= 90
      ? 'stroke-signal-emerald dark:stroke-signal-emeraldDark'
      : safeScore >= 75
        ? 'stroke-vermilion dark:stroke-vermilion-dark'
        : 'stroke-signal-amber dark:stroke-signal-amberDark'

  const defaultBreakdown = [
    { key: 'registry', label: 'Registro nacional', points: 30, maxPoints: 30 },
    { key: 'judicial', label: 'Antecedentes judiciales', points: 25, maxPoints: 25 },
    { key: 'dealValue', label: 'Valor estimado del deal', points: Math.min(25, Math.max(0, safeScore - 70)), maxPoints: 25 },
    { key: 'completeness', label: 'Completitud del perfil', points: Math.min(20, Math.max(0, safeScore - 55 - Math.min(25, Math.max(0, safeScore - 70)))), maxPoints: 20 },
  ]

  const items = Array.isArray(breakdown) && breakdown.length > 0 ? breakdown : defaultBreakdown

  return (
    <div className="bg-paper-surface/70 dark:bg-obsidian-surface/80 border border-paper-border dark:border-obsidian-border rounded-md p-4">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-lightMuted">
            Score de calificación
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-serif text-3xl text-ink dark:text-ink-light leading-none tabular-nums">
              {safeScore}
            </span>
            <span className="font-mono text-xs text-ink-muted dark:text-ink-lightMuted">
              / 100 pts
            </span>
          </div>
          <span className="inline-flex items-center mt-2 px-2 py-0.5 rounded text-[11px] font-medium bg-signal-emerald/10 text-signal-emerald dark:bg-signal-emeraldDark/15 dark:text-signal-emeraldDark">
            Nivel {tier.label} ({tier.range})
          </span>
        </div>

        {/* Anillo SVG de score */}
        <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
            <circle
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              strokeWidth="6"
              className="stroke-paper-border dark:stroke-obsidian-border"
            />
            <circle
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`${ringColor} transition-all duration-500`}
            />
          </svg>
          <span className="absolute font-mono text-sm font-semibold text-ink dark:text-ink-light tabular-nums">
            {safeScore}%
          </span>
        </div>
      </div>

      {/* Desglose por factor */}
      <div className="space-y-2.5 pt-3 border-t border-paper-border dark:border-obsidian-border">
        {items.map((factor) => {
          const pct = factor.maxPoints > 0 ? Math.round((factor.points / factor.maxPoints) * 100) : 0
          return (
            <div key={factor.key}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-ink dark:text-ink-light">{factor.label}</span>
                <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted tabular-nums">
                  {factor.points}/{factor.maxPoints}
                </span>
              </div>
              <div className="w-full h-1.5 bg-paper-border dark:bg-obsidian-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-signal-emerald dark:bg-signal-emeraldDark rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Tiempos medidos */}
      {validationMetrics && (
        <div className="mt-4 pt-3 border-t border-paper-border dark:border-obsidian-border flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-ink-muted dark:text-ink-lightMuted tabular-nums">
          <span>Registro: {validationMetrics.registryMs} ms</span>
          <span>Antecedentes: {validationMetrics.judicialMs} ms</span>
          <span>Score: {validationMetrics.scoreMs} ms</span>
        </div>
      )}
    </div>
  )
}

export default ScoreBreakdownCard
