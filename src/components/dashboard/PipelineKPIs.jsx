import { useMemo } from 'react'
import { Users, UserCheck, TrendingUp, DollarSign } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { formatCurrency } from '../../utils/formatters'

function PipelineKPIs() {
  const { leads, prospects } = useCRM()

  const metrics = useMemo(() => {
    const activeLeadsCount = leads.length
    const pendingCount = leads.filter((l) => l.status !== 'rejected').length
    const rejectedCount = leads.filter((l) => l.status === 'rejected').length

    const qualifiedCount = prospects.length
    const excellentCount = prospects.filter((p) => (p.score || 0) >= 90).length

    const totalContacts = activeLeadsCount + qualifiedCount
    const conversionRate =
      totalContacts > 0 ? Math.round((qualifiedCount / totalContacts) * 100) : 0

    const averageScore =
      qualifiedCount > 0
        ? Math.round(
            prospects.reduce((sum, p) => sum + (Number(p.score) || 0), 0) / qualifiedCount
          )
        : 0

    const leadsValue = leads.reduce((sum, l) => sum + (Number(l.dealValue) || 0), 0)
    const prospectsValue = prospects.reduce((sum, p) => sum + (Number(p.dealValue) || 0), 0)
    const totalPipelineValue = leadsValue + prospectsValue

    return {
      activeLeadsCount,
      pendingCount,
      rejectedCount,
      qualifiedCount,
      excellentCount,
      conversionRate,
      averageScore,
      leadsValue,
      prospectsValue,
      totalPipelineValue,
    }
  }, [leads, prospects])

  const cards = [
    {
      id: 'active-leads',
      label: 'Leads activos',
      value: String(metrics.activeLeadsCount),
      meta:
        metrics.rejectedCount > 0
          ? `${metrics.pendingCount} pendientes, ${metrics.rejectedCount} rechazados`
          : `${metrics.pendingCount} listos para validar`,
      icon: Users,
      iconWell: 'bg-cobalt-50 text-cobalt-600 dark:bg-cobalt-500/15 dark:text-cobalt-400',
    },
    {
      id: 'qualified-prospects',
      label: 'Prospectos aprobados',
      value: String(metrics.qualifiedCount),
      meta: `${metrics.excellentCount} en nivel Excelente (90+)`,
      icon: UserCheck,
      iconWell: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    },
    {
      id: 'conversion-score',
      label: 'Conversión y score',
      value: `${metrics.conversionRate}%`,
      secondaryValue: `${metrics.averageScore}/100`,
      meta: 'Tasa aprobada y score promedio',
      icon: TrendingUp,
      iconWell: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
    },
    {
      id: 'pipeline-value',
      label: 'Valor del pipeline',
      value: formatCurrency(metrics.totalPipelineValue),
      meta: `Aprobado ${formatCurrency(metrics.prospectsValue)} · En cola ${formatCurrency(metrics.leadsValue)}`,
      icon: DollarSign,
      iconWell: 'bg-slate-100 text-slate-700 dark:bg-night-subtle dark:text-slate-200',
    },
  ]

  return (
    <section
      aria-label="Resumen del pipeline"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6"
    >
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article
            key={card.id}
            className="bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl p-4 sm:p-5 shadow-card transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-none tabular-nums">
                    {card.value}
                  </p>
                  {card.secondaryValue && (
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60 tabular-nums">
                      {card.secondaryValue}
                    </span>
                  )}
                </div>
              </div>

              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconWell}`}
              >
                <Icon className="w-[18px] h-[18px]" />
              </div>
            </div>

            <p
              className="text-xs text-slate-500 dark:text-slate-400 mt-3 truncate"
              title={card.meta}
            >
              {card.meta}
            </p>
          </article>
        )
      })}
    </section>
  )
}

export default PipelineKPIs
