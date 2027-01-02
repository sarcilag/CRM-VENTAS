import { useMemo } from 'react'
import { Activity, ShieldCheck, FileText } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { LEAD_SOURCES } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'
import { getSourceBadgeClass, getSourceBarClass } from '../../utils/channelStyles'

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
        barClass: 'bg-slate-800 dark:bg-slate-200',
      },
      {
        label: 'Activos en evaluación',
        count: pendingLeads,
        pct: total > 0 ? Math.round((pendingLeads / total) * 100) : 0,
        barClass: 'bg-cobalt-600 dark:bg-cobalt-400',
      },
      {
        label: 'Prospectos aprobados',
        count: qualified,
        pct: total > 0 ? Math.round((qualified / total) * 100) : 0,
        barClass: 'bg-emerald-600 dark:bg-emerald-400',
      },
      {
        label: 'Rechazados en validación',
        count: rejectedLeads,
        pct: total > 0 ? Math.round((rejectedLeads / total) * 100) : 0,
        barClass: 'bg-rose-500 dark:bg-rose-400',
      },
    ]

    const scoreBuckets = [
      {
        label: 'Excelente (90-100)',
        count: prospects.filter((p) => (p.score || 0) >= 90).length,
        barClass: 'bg-emerald-600 dark:bg-emerald-400',
      },
      {
        label: 'Bueno (75-89)',
        count: prospects.filter((p) => (p.score || 0) >= 75 && (p.score || 0) < 90).length,
        barClass: 'bg-cobalt-600 dark:bg-cobalt-400',
      },
      {
        label: 'Básico (61-74)',
        count: prospects.filter((p) => (p.score || 0) > 60 && (p.score || 0) < 75).length,
        barClass: 'bg-indigo-500 dark:bg-indigo-400',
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
        <section className="bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl shadow-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Embudo de calificación
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Distribución actual por etapa de validación
              </p>
            </div>
            <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-night-subtle text-slate-600 dark:text-slate-300 tabular-nums">
              Total: {leads.length + prospects.length}
            </span>
          </div>

          <div className="space-y-4">
            {analytics.funnel.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{stage.label}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {stage.count} ({stage.pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-night-subtle rounded-full overflow-hidden">
                  <div
                    className={`h-full ${stage.barClass} rounded-full transition-all duration-500`}
                    style={{ width: `${stage.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Distribución de score */}
        <section className="bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl shadow-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Distribución de score
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Bandas de puntaje de prospectos aprobados
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60">
              Umbral: &gt;60 pts
            </span>
          </div>

          {analytics.qualified === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
              Califica al menos un lead para ver la distribución de puntajes.
            </p>
          ) : (
            <div className="space-y-4">
              {analytics.scoreBuckets.map((bucket) => {
                const pct = Math.round((bucket.count / analytics.qualified) * 100)
                return (
                  <div key={bucket.label}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium text-slate-700 dark:text-slate-200">{bucket.label}</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {bucket.count} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 dark:bg-night-subtle rounded-full overflow-hidden">
                      <div
                        className={`h-full ${bucket.barClass} rounded-full transition-all duration-500`}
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
        <section className="lg:col-span-7 bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl shadow-card p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Valor por canal de origen
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Volumen estimado en USD sumando leads activos y prospectos aprobados
            </p>
          </div>

          <div className="space-y-3.5">
            {analytics.bySource.map((item) => {
              const widthPct = Math.round((item.totalValue / analytics.maxSourceValue) * 100)
              return (
                <div
                  key={item.source}
                  className="p-3.5 rounded-xl bg-slate-50/75 dark:bg-night-subtle/60 border border-slate-200/80 dark:border-night-borderStrong"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getSourceBadgeClass(
                          item.source
                        )}`}
                      >
                        {item.source}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {item.count} {item.count === 1 ? 'contacto' : 'contactos'} · {item.qualifiedCount} aprobados
                      </span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
                      {formatCurrency(item.totalValue)}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getSourceBarClass(item.source)} rounded-full transition-all duration-500`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Actividad reciente */}
        <section className="lg:col-span-5 bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl shadow-card p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Actividad reciente
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Últimos eventos registrados en el pipeline
            </p>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-night-border">
            {analytics.recentFeed.map((entry) => {
              const Icon =
                entry.type === 'validation'
                  ? ShieldCheck
                  : entry.type === 'system'
                    ? Activity
                    : FileText
              const iconTone =
                entry.type === 'validation'
                  ? 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/60 dark:text-emerald-300'
                  : entry.type === 'system'
                    ? 'bg-slate-100 text-slate-500 dark:bg-night-subtle dark:text-slate-400'
                    : 'bg-cobalt-50 text-cobalt-600 dark:bg-cobalt-500/15 dark:text-cobalt-400'

              return (
                <div key={entry.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                  <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${iconTone}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {entry.contactName}{' '}
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          · {entry.company}
                        </span>
                      </p>
                      <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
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
