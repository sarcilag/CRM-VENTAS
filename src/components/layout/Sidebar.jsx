import { useMemo } from 'react'
import {
  Users,
  UserCheck,
  BarChart3,
  Sun,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/formatters'

function VerticeMark() {
  return (
    <div className="w-9 h-9 rounded-xl bg-cobalt-600 dark:bg-cobalt-500 text-white flex items-center justify-center shadow-sm shadow-cobalt-600/25 shrink-0">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5.5 7.5L12 18.5L18.5 7.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="7.5" r="2" fill="#BFDBFE" />
      </svg>
    </div>
  )
}

function SidebarContent({ onNavigate }) {
  const { isDark, toggleTheme } = useTheme()
  const {
    activeTab,
    setActiveTab,
    leads,
    prospects,
    validationMode,
    setValidationMode,
    resetDemoData,
  } = useCRM()
  const { addToast } = useToastContext()

  const pulse = useMemo(() => {
    const leadsValue = leads.reduce((sum, l) => sum + (Number(l.dealValue) || 0), 0)
    const prospectsValue = prospects.reduce((sum, p) => sum + (Number(p.dealValue) || 0), 0)
    const totalValue = leadsValue + prospectsValue
    const totalContacts = leads.length + prospects.length
    const conversionRate =
      totalContacts > 0 ? Math.round((prospects.length / totalContacts) * 100) : 0

    return {
      totalValue,
      prospectsValue,
      conversionRate,
      totalContacts,
    }
  }, [leads, prospects])

  const navItems = [
    {
      id: 'leads',
      label: 'Leads por calificar',
      icon: Users,
      count: leads.length,
    },
    {
      id: 'prospects',
      label: 'Prospectos aprobados',
      icon: UserCheck,
      count: prospects.length,
    },
    {
      id: 'analytics',
      label: 'Analítica del embudo',
      icon: BarChart3,
      count: null,
    },
  ]

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId)
    if (onNavigate) onNavigate()
  }

  const handleModeChange = (nextMode) => {
    if (nextMode === validationMode) return
    setValidationMode(nextMode)
    addToast(
      nextMode === 'deterministic'
        ? 'Modo determinista activo: resultados predecibles para pruebas.'
        : 'Modo aleatorio activo: respuestas con variación estadística.',
      'info'
    )
  }

  const handleReset = () => {
    resetDemoData()
    addToast('Datos de demostración restaurados.', 'info')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Encabezado de marca */}
      <div className="px-5 py-5 border-b border-slate-200/80 dark:border-night-border flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <VerticeMark />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[16px] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-none">
                Vértice
              </span>
              <span className="font-mono text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-cobalt-50 text-cobalt-600 dark:bg-cobalt-500/15 dark:text-cobalt-400">
                v2
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 leading-none">
              CRM Ventas
            </p>
          </div>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Cerrar menú lateral"
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-night-subtle transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navegación vertical */}
      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Espacio de trabajo
          </p>
          <nav className="space-y-1" aria-label="Vistas del CRM">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] transition-all ${
                    isActive
                      ? 'bg-cobalt-50 text-cobalt-600 dark:bg-cobalt-500/15 dark:text-cobalt-400 font-semibold shadow-[inset_0_0_0_1px_rgba(37,99,235,0.14)] dark:shadow-[inset_0_0_0_1px_rgba(96,165,250,0.2)]'
                      : 'text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-night-subtle/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive
                          ? 'text-cobalt-600 dark:text-cobalt-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.count !== null && (
                    <span
                      className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full tabular-nums shrink-0 ${
                        isActive
                          ? 'bg-cobalt-600 text-white dark:bg-cobalt-500 dark:text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-night-subtle dark:text-slate-300'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tarjeta compacta de pulso del pipeline */}
        <div className="px-1">
          <div className="rounded-2xl bg-slate-50 dark:bg-night-subtle/70 border border-slate-200/90 dark:border-night-borderStrong p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Pulso del pipeline
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                En vivo
              </span>
            </div>

            <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
              {formatCurrency(pulse.totalValue)}
              <span className="text-[11px] font-mono font-medium text-slate-400 dark:text-slate-500 ml-1">
                USD
              </span>
            </p>

            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Conversión
                </span>
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                  {pulse.conversionRate}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cobalt-600 to-indigo-500 dark:from-cobalt-400 dark:to-indigo-400 rounded-full transition-all duration-500"
                  style={{ width: `${pulse.conversionRate}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
                {formatCurrency(pulse.prospectsValue)} aprobados de {pulse.totalContacts}{' '}
                {pulse.totalContacts === 1 ? 'cuenta' : 'cuentas'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Utilidades inferiores */}
      <div className="p-4 border-t border-slate-200/80 dark:border-night-border space-y-3 bg-white dark:bg-night-panel">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Modo de validación</span>
          </div>
          <div
            className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-night-subtle border border-slate-200/70 dark:border-night-borderStrong"
            role="group"
            aria-label="Modo de validación"
          >
            <button
              type="button"
              onClick={() => handleModeChange('deterministic')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                validationMode === 'deterministic'
                  ? 'bg-white dark:bg-night-panel text-slate-900 dark:text-slate-50 shadow-card'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
              title="Resultados predecibles: correos con 'invalido' fallan en Registro Nacional"
            >
              Determinista
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('random')}
              className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                validationMode === 'random'
                  ? 'bg-white dark:bg-night-panel text-slate-900 dark:text-slate-50 shadow-card'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
              title="Simula variación de respuestas en servicios externos"
            >
              Aleatorio
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-subtle text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            aria-label="Cambiar tema"
            title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-500" />}
            <span>{isDark ? 'Claro' : 'Oscuro'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-night-borderStrong bg-white dark:bg-night-subtle text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            title="Restaurar datos iniciales de la demostración"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Restaurar</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Desktop: barra lateral fija de 256px */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 z-30 bg-white dark:bg-night-panel border-r border-slate-200 dark:border-night-border transition-colors">
        <SidebarContent />
      </aside>

      {/* Mobile: panel deslizable */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm"
          onClick={onCloseMobile}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-white dark:bg-night-panel border-r border-slate-200 dark:border-night-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  )
}

export { VerticeMark }
export default Sidebar
