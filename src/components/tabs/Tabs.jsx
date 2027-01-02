import { lazy, Suspense, useState } from 'react'
import { Users, UserCheck, BarChart3, UserPlus, Download } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { downloadProspectsCsv } from '../../utils/formatters'

const AddLeadForm = lazy(() => import('../leads/AddLeadForm'))

function Tabs() {
  const { activeTab, setActiveTab, leads, prospects } = useCRM()
  const { addToast } = useToastContext()
  const [showAddLeadForm, setShowAddLeadForm] = useState(false)

  const handleExportCsv = () => {
    if (prospects.length === 0) {
      addToast('No hay prospectos calificados para exportar.', 'warning')
      return
    }
    downloadProspectsCsv(prospects)
    addToast(`CSV exportado con ${prospects.length} prospectos calificados.`, 'success')
  }

  const tabs = [
    {
      id: 'leads',
      label: 'Leads',
      icon: Users,
      count: leads.length,
      badgeActive: 'bg-vermilion/10 text-vermilion dark:bg-vermilion-dark/15 dark:text-vermilion-dark',
    },
    {
      id: 'prospects',
      label: 'Prospectos calificados',
      icon: UserCheck,
      count: prospects.length,
      badgeActive: 'bg-signal-emerald/10 text-signal-emerald dark:bg-signal-emeraldDark/15 dark:text-signal-emeraldDark',
    },
    {
      id: 'analytics',
      label: 'Analítica del pipeline',
      icon: BarChart3,
      count: null,
      badgeActive: '',
    },
  ]

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5 border-b border-paper-border dark:border-obsidian-border pb-3">
        {/* Pestañas */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0" aria-label="Vistas del workspace">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-paper-card dark:bg-obsidian-card text-ink dark:text-ink-light border border-paper-border dark:border-obsidian-border shadow-sm'
                    : 'text-ink-muted dark:text-ink-lightMuted hover:text-ink dark:hover:text-ink-light hover:bg-paper-surface/70 dark:hover:bg-obsidian-surface/70 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                      isActive
                        ? tab.badgeActive
                        : 'bg-paper-surface dark:bg-obsidian-surface text-ink-muted dark:text-ink-lightMuted'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Acciones primarias */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={prospects.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-md border border-paper-border dark:border-obsidian-border bg-paper-card dark:bg-obsidian-card text-ink dark:text-ink-light hover:bg-paper-surface dark:hover:bg-obsidian-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Descargar prospectos calificados en CSV"
          >
            <Download className="w-4 h-4" />
            <span>Exportar CSV</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddLeadForm(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md bg-vermilion hover:bg-vermilion-hover dark:bg-vermilion-dark dark:hover:bg-vermilion-darkHover text-white dark:text-obsidian transition-colors shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            <span>Nuevo lead</span>
          </button>
        </div>
      </div>

      {/* Modal de Agregar Lead (lazy) */}
      {showAddLeadForm && (
        <Suspense fallback={null}>
          <AddLeadForm onClose={() => setShowAddLeadForm(false)} />
        </Suspense>
      )}
    </>
  )
}

export default Tabs
