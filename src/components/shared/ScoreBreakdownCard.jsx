import { getScoreTier } from '../../services/validationService'

function ScoreBreakdownCard({ score = 0, breakdown = [], validationMetrics }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0))
  const tier = getScoreTier(safeScore)

  const radius = 34
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (safeScore / 100) * circumference

  const ringColor =
    safeScore >= 90
      ? 'stroke-emerald-600 dark:stroke-emerald-400'
      : safeScore >= 75
        ? 'stroke-cobalt-600 dark:stroke-cobalt-400'
        : 'stroke-amber-500 dark:stroke-amber-400'

  const barColor =
    safeScore >= 90
      ? 'bg-emerald-600 dark:bg-emerald-400'
      : safeScore >= 75
        ? 'bg-cobalt-600 dark:bg-cobalt-400'
        : 'bg-indigo-500 dark:bg-indigo-400'

  const defaultBreakdown = [
    { key: 'registry', label: 'Registro nacional', points: 30, maxPoints: 30 },
    { key: 'judicial', label: 'Antecedentes judiciales', points: 25, maxPoints: 25 },
    {
      key: 'dealValue',
      label: 'Valor estimado del deal',
      points: Math.min(25, Math.max(0, safeScore - 70)),
      maxPoints: 25,
    },
    {
      key: 'completeness',
      label: 'Completitud del perfil',
      points: Math.min(20, Math.max(0, safeScore - 55 - Math.min(25, Math.max(0, safeScore - 70)))),
      maxPoints: 20,
    },
  ]

  const items = Array.isArray(breakdown) && breakdown.length > 0 ? breakdown : defaultBreakdown

  return (
    <div className="bg-slate-50/80 dark:bg-night-subtle/70 border border-slate-200/90 dark:border-night-borderStrong rounded-2xl p-4">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Score de calificación
          </p>
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-none tabular-nums">
              {safeScore}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              / 100 pts
            </span>
          </div>
          <span className="inline-flex items-center mt-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60">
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
              className="stroke-slate-200 dark:stroke-slate-700"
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
          <span className="absolute font-mono text-sm font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
            {safeScore}%
          </span>
        </div>
      </div>

      {/* Desglose por factor */}
      <div className="space-y-3 pt-3.5 border-t border-slate-200/80 dark:border-night-borderStrong">
        {items.map((factor) => {
          const pct = factor.maxPoints > 0 ? Math.round((factor.points / factor.maxPoints) * 100) : 0
          return (
            <div key={factor.key}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-700 dark:text-slate-200">{factor.label}</span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {factor.points}/{factor.maxPoints}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${barColor} rounded-full transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Latencias medidas */}
      {validationMetrics && (
        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-night-borderStrong flex flex-wrap gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          <span className="px-2 py-0.5 rounded-md bg-white dark:bg-night-panel border border-slate-200/80 dark:border-night-borderStrong">
            Registro: {validationMetrics.registryMs} ms
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white dark:bg-night-panel border border-slate-200/80 dark:border-night-borderStrong">
            Antecedentes: {validationMetrics.judicialMs} ms
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white dark:bg-night-panel border border-slate-200/80 dark:border-night-borderStrong">
            Score: {validationMetrics.scoreMs} ms
          </span>
        </div>
      )}
    </div>
  )
}

export default ScoreBreakdownCard
