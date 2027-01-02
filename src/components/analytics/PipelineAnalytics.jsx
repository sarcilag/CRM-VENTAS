import { useMemo } from 'react'
import { Activity, ShieldCheck, FileText } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { LEAD_SOURCES } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'

function PipelineAnalytics() {
  const { leads, prospects } = useCRM()

  const analytics = useMemo(() => {
    const allContacts = [...leads, ...prospects]
    const total = allContacts.length
    const pendingLeads = leads.filter((l) => l.status !== 'rejected').length
    const rejectedLeads = leads.filter((l) => l.status === 'rejected').length
    const qualified = prospects.length

    const funnel = [
      {
        label: 'Ingresados en pipeline',
        count: total,
        pct: total > 0 ? 100 : 0,
        barClass: 'bg-ink dark:bg-ink-light',
      },
      {
        label: 'Activos en evaluación',
        count: pendingLeads,
        pct: total > 0 ? Math.round((pendingLeads / total) * 100) : 0,
        barClass: 'bg-vermilion dark:bg-vermilion-dark',
      },
      {
        label: 'Prospectos calificados',
        count: qualified,
        pct: total > 0 ? Math.round((qualified / total) * 100) : 0,
        barClass: 'bg-signal-emerald dark:bg-signal-emeraldDark',
      },
      {
        label: 'Rechazados en validación',
        count: rejectedLeads,
        pct: total > 0 ? Math.round((rejectedLeads / total) * 100) : 0,
        barClass: 'bg-signal-rose dark:bg-signal-roseDark',
      },
    ]

    const scoreBuckets = [
      {
        label: 'Excelente (90-100)',
        count: prospects.filter((p) => (p.score || 0) >= 90).length,
        barClass: 'bg-signal-emerald dark:bg-signal-emeraldDark',
      },
      {
        label: 'Bueno (75-89)',
        count: prospects.filter((p) => (p.score || 0) >= 75 && (p.score || 0) < 90).length,
        barClass: 'bg-vermilion dark:bg-vermilion-dark',
      },
      {
        label: 'Básico (61-74)',
        count: prospects.filter((p) => (p.score || 0) > 60 && (p.score || 0) < 75).length,
        barClass: 'bg-signal-amber dark:bg-signal-amberDark',
      },
    ]

    const bySource = LEAD_SOURCES.map((source) => {
      const items = allContacts.filter((c) => (c.source || 'Inbound') === source)
      const totalValue = items.reduce((sum, item) => sum + (Number(item.dealValue) || 0), 0)
      const qualifiedCount = items.filter((item) => item.status === 'approved').length
      return {
        source,
        count: items.length,
        qualifiedCount,
        totalValue,
      }
    }).sort((a, b) => b.totalValue - a.totalValue)

    const maxSourceValue = Math.max(1, ...bySource.map((s) => s.totalValue))

    const recentFeed = allContacts
      .flatMap((contact) =>
        (contact.notes || []).map((note) => ({
          ...note,
          contactName: `${contact.firstName} ${contact.lastName}`,
          company: contact.company || 'Cuenta independiente',
          entityType: contact.status === 'approved' ? 'Prospecto' : 'Lead',
        }))
      )
      .slice(0, 8)

    return {
      funnel,
      scoreBuckets,
      qualified,
      bySource,
      maxSourceValue,
      recentFeed,
    }
  }, [leads, prospects])

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Embudo de calificación */}
        <section className="bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-5">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 className="font-serif text-xl text-ink dark:text-ink-light">
                Embudo de calificación
              </h2>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
                Distribución actual por etapa de validación
              </p>
            </div>
            <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted">
              Total: {leads.length + prospects.length}
            </span>
          </div>

          <div className="space-y-3.5">
            {analytics.funnel.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-ink dark:text-ink-light">{stage.label}</span>
                  <span className="font-mono text-ink-muted dark:text-ink-lightMuted tabular-nums">
                    {stage.count} ({stage.pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-paper-surface dark:bg-obsidian-surface rounded-sm overflow-hidden">
                  <div
                    className={`h-full ${stage.barClass} transition-all duration-500`}
                    style={{ width: `${stage.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Distribución de score */}
        <section className="bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-5">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 className="font-serif text-xl text-ink dark:text-ink-light">
                Distribución de score
              </h2>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
                Bandas de calificación de prospectos aprobados
              </p>
            </div>
            <span className="font-mono text-[11px] text-signal-emerald dark:text-signal-emeraldDark">
              Umbral: &gt;60 pts
            </span>
          </div>

          {analytics.qualified === 0 ? (
            <p className="text-sm text-ink-muted dark:text-ink-lightMuted py-8 text-center">
              Califica al menos un lead para ver la distribución de puntajes.
            </p>
          ) : (
            <div className="space-y-4">
              {analytics.scoreBuckets.map((bucket) => {
                const pct = Math.round((bucket.count / analytics.qualified) * 100)
                return (
                  <div key={bucket.label}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium text-ink dark:text-ink-light">{bucket.label}</span>
                      <span className="font-mono text-ink-muted dark:text-ink-lightMuted tabular-nums">
                        {bucket.count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-paper-surface dark:bg-obsidian-surface rounded-sm overflow-hidden">
                      <div
                        className={`h-full ${bucket.barClass} transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Valor del pipeline por origen */}
        <section className="lg:col-span-7 bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-5">
          <div className="mb-4">
            <h2 className="font-serif text-xl text-ink dark:text-ink-light">
              Valor por canal de origen
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
              Volumen estimado en USD sumando leads activos y prospectos calificados
            </p>
          </div>

          <div className="space-y-4">
            {analytics.bySource.map((item) => {
              const widthPct = Math.round((item.totalValue / analytics.maxSourceValue) * 100)
              return (
                <div
                  key={item.source}
                  className="p-3 rounded-md bg-paper-surface/60 dark:bg-obsidian-surface/60 border border-paper-border/80 dark:border-obsidian-border"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink dark:text-ink-light">
                        {item.source}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted dark:text-ink-lightMuted">
                        {item.count} {item.count === 1 ? 'contacto' : 'contactos'} · {item.qualifiedCount} calificados
                      </span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-ink dark:text-ink-light tabular-nums">
                      {formatCurrency(item.totalValue)}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-paper-border dark:bg-obsidian-border rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-vermilion dark:bg-vermilion-dark transition-all duration-500"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Actividad reciente */}
        <section className="lg:col-span-5 bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-5">
          <div className="mb-4">
            <h2 className="font-serif text-xl text-ink dark:text-ink-light">
              Actividad reciente
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
              Últimos eventos registrados en el pipeline
            </p>
          </div>

          <div className="divide-y divide-paper-border dark:divide-obsidian-border">
            {analytics.recentFeed.map((entry) => {
              const Icon =
                entry.type === 'validation'
                  ? ShieldCheck
                  : entry.type === 'system'
                    ? Activity
                    : FileText
              return (
                <div key={entry.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3">
                  <div className="mt-0.5 p-1.5 rounded bg-paper-surface dark:bg-obsidian-surface text-ink-muted dark:text-ink-lightMuted shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-ink dark:text-ink-light truncate">
                        {entry.contactName}{' '}
                        <span className="font-normal text-ink-muted dark:text-ink-lightMuted">
                          · {entry.company}
                        </span>
                      </p>
                      <span className="font-mono text-[10px] text-ink-muted dark:text-ink-lightMuted shrink-0">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5 line-clamp-2">
                      {entry.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

export default PipelineAnalytics
