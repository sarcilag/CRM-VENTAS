import { Moon, Sun, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'

function Header() {
  const { isDark, toggleTheme } = useTheme()
  const { validationMode, setValidationMode, resetDemoData } = useCRM()
  const { addToast } = useToastContext()

  const handleModeChange = (nextMode) => {
    if (nextMode === validationMode) return
    setValidationMode(nextMode)
    addToast(
      nextMode === 'deterministic'
        ? 'Modo determinista activo: resultados predecibles para pruebas.'
        : 'Modo aleatorio activo: simulación con variabilidad estadística.',
      'info'
    )
  }

  const handleReset = () => {
    resetDemoData()
    addToast('Datos de demostración restaurados.', 'info')
  }

  return (
    <header className="sticky top-0 z-30 bg-paper/90 dark:bg-obsidian/90 backdrop-blur-md border-b border-paper-border dark:border-obsidian-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Marca editorial */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-vermilion dark:bg-vermilion-dark text-white dark:text-obsidian rounded-md flex items-center justify-center font-mono text-xs font-semibold tracking-tight">
              CV
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="font-serif text-2xl leading-none text-ink dark:text-ink-light tracking-tight">
                  CRM Ventas
                </h1>
                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-paper-surface dark:bg-obsidian-surface border border-paper-border dark:border-obsidian-border text-ink-muted dark:text-ink-lightMuted">
                  Pipeline v2
                </span>
              </div>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted mt-0.5">
                Calificación de leads y seguimiento comercial
              </p>
            </div>
          </div>

          {/* Controles de operación */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Selector de modo de verificación */}
            <div
              className="inline-flex items-center p-0.5 rounded-md bg-paper-surface dark:bg-obsidian-surface border border-paper-border dark:border-obsidian-border"
              role="group"
              aria-label="Modo de validación"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-ink-muted dark:text-ink-lightMuted ml-2 mr-1 hidden md:block" />
              <button
                type="button"
                onClick={() => handleModeChange('deterministic')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  validationMode === 'deterministic'
                    ? 'bg-paper-card dark:bg-obsidian-card text-ink dark:text-ink-light shadow-sm'
                    : 'text-ink-muted dark:text-ink-lightMuted hover:text-ink dark:hover:text-ink-light'
                }`}
                title="Resultados predecibles: correos con 'invalido' fallan en Registro Nacional"
              >
                Determinista
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('random')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  validationMode === 'random'
                    ? 'bg-paper-card dark:bg-obsidian-card text-ink dark:text-ink-light shadow-sm'
                    : 'text-ink-muted dark:text-ink-lightMuted hover:text-ink dark:hover:text-ink-light'
                }`}
                title="Simula variabilidad de respuestas en servicios externos"
              >
                Aleatorio
              </button>
            </div>

            {/* Restaurar demo */}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-paper-border dark:border-obsidian-border bg-paper-card dark:bg-obsidian-card text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light hover:border-ink/30 dark:hover:border-ink-light/30 transition-colors"
              title="Restaurar datos iniciales de la demostración"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restaurar demo</span>
            </button>

            {/* Cambio de tema */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-md border border-paper-border dark:border-obsidian-border bg-paper-card dark:bg-obsidian-card text-ink-muted hover:text-ink dark:text-ink-lightMuted dark:hover:text-ink-light transition-colors"
              aria-label="Cambiar tema"
              title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
