import { lazy, Suspense, useState } from 'react'
import { Download, Plus, Menu, Users, UserCheck, BarChart3 } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { downloadProspectsCsv } from '../../utils/formatters'
import { VerticeMark } from './Sidebar'

const AddLeadForm = lazy(() => import('../leads/AddLeadForm'))

const VIEW_META = {
  leads: {
    title: 'Leads por calificar',
    subtitle: 'Revisa cada cuenta y ejecuta las validaciones en paralelo.',
  },
  prospects: {
    title: 'Prospectos aprobados',
    subtitle: 'Cuentas que superaron los filtros y el puntaje mínimo de 61 puntos.',
  },
  analytics: {
    title: 'Analítica del embudo',
    subtitle: 'Conversión, distribución de score y valor estimado por canal.',
  },
}

function WorkspaceTopbar({ onOpenMobileMenu }) {
  const { activeTab, setActiveTab, leads, prospects } = useCRM()
  const { addToast } = useToastContext()
  const [showAddLeadForm, setShowAddLeadForm] = useState(false)

  const currentView = VIEW_META[activeTab] || VIEW_META.leads

  const handleExportCsv = () => {
    if (prospects.length === 0) {
      addToast('No hay prospectos aprobados para exportar.', 'warning')
      return
    }
    downloadProspectsCsv(prospects)
    addToast(`CSV exportado con ${prospects.length} prospectos aprobados.`, 'success')
  }

  const mobileTabs = [
    { id: 'leads', label: 'Leads', count: leads.length, icon: Users },
    { id: 'prospects', label: 'Prospectos', count: prospects.length, icon: UserCheck },
    { id: 'analytics', label: 'Analítica', count: null, icon: BarChart3 },
  ]

  return (
    <>
      <header className="sticky top-0 z-20 bg-[#F8FAFC]/90 dark:bg-night-canvas/90 backdrop-blur-md border-b border-slate-200/80 dark:border-night-border transition-colors">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-3">
            {/* Izquierda: menú móvil + título de vista */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onOpenMobileMenu}
                aria-label="Abrir menú lateral"
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-panel text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-night-subtle transition-colors shrink-0"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="lg:hidden shrink-0">
                <VerticeMark />
              </div>

              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
                  {currentView.title}
                </h1>
                <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {currentView.subtitle}
                </p>
              </div>
            </div>

            {/* Derecha: acciones primarias */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={prospects.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-medium rounded-xl border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-panel text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-night-subtle shadow-card disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                title="Descargar prospectos aprobados en CSV"
              >
                <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span className="hidden sm:inline">Exportar CSV</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddLeadForm(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-xl bg-cobalt-600 hover:bg-cobalt-700 dark:bg-cobalt-500 dark:hover:bg-cobalt-600 text-white shadow-sm shadow-cobalt-600/20 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Nuevo lead</span>
              </button>
            </div>
          </div>

          {/* Acceso rápido de vistas en pantallas pequeñas */}
          <nav
            className="lg:hidden flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-200/70 dark:border-night-border overflow-x-auto"
            aria-label="Navegación rápida móvil"
          >
            {mobileTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-cobalt-50 text-cobalt-600 dark:bg-cobalt-500/15 dark:text-cobalt-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-night-subtle'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== null && (
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                        isActive
                          ? 'bg-cobalt-600 text-white dark:bg-cobalt-500'
                          : 'bg-slate-200/80 text-slate-600 dark:bg-night-subtle dark:text-slate-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      {showAddLeadForm && (
        <Suspense fallback={null}>
          <AddLeadForm onClose={() => setShowAddLeadForm(false)} />
        </Suspense>
      )}
    </>
  )
}

export default WorkspaceTopbar
