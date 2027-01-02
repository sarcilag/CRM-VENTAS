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
          ? `${metrics.pendingCount} pendientes · ${metrics.rejectedCount} rechazados`
          : `${metrics.pendingCount} listos para validar`,
      icon: Users,
      accent: 'text-vermilion dark:text-vermilion-dark',
    },
    {
      id: 'qualified-prospects',
      label: 'Prospectos calificados',
      value: String(metrics.qualifiedCount),
      meta: `${metrics.excellentCount} en nivel Excelente (90+)`,
      icon: UserCheck,
      accent: 'text-signal-emerald dark:text-signal-emeraldDark',
    },
    {
      id: 'conversion-score',
      label: 'Conversión y score',
      value: `${metrics.conversionRate}%`,
      secondaryValue: `${metrics.averageScore}/100`,
      meta: 'Tasa sobre total · Score promedio',
      icon: TrendingUp,
      accent: 'text-ink dark:text-ink-light',
    },
    {
      id: 'pipeline-value',
      label: 'Valor del pipeline',
      value: formatCurrency(metrics.totalPipelineValue),
      meta: `Calificado ${formatCurrency(metrics.prospectsValue)} · Leads ${formatCurrency(metrics.leadsValue)}`,
      icon: DollarSign,
      accent: 'text-vermilion dark:text-vermilion-dark',
    },
  ]

  return (
    <section
      aria-label="Resumen del pipeline"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6"
    >
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article
            key={card.id}
            className="bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-4 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-lightMuted">
                {card.label}
              </span>
              <Icon className={`w-4 h-4 ${card.accent}`} />
            </div>

            <div className="flex items-baseline gap-2.5">
              <p className="font-serif text-3xl sm:text-[34px] leading-none text-ink dark:text-ink-light tabular-nums">
                {card.value}
              </p>
              {card.secondaryValue && (
                <span className="font-mono text-xs font-medium px-1.5 py-0.5 rounded bg-paper-surface dark:bg-obsidian-surface text-signal-emerald dark:text-signal-emeraldDark tabular-nums">
                  {card.secondaryValue}
                </span>
              )}
            </div>

            <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-2 truncate" title={card.meta}>
              {card.meta}
            </p>
          </article>
        )
      })}
    </section>
  )
}

export default PipelineKPIs
