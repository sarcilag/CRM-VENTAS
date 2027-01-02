import { User, X } from 'lucide-react'
import LeadDetails from '../leads/LeadDetails'
import ProspectDetails from '../prospects/ProspectDetails'
import { useCRM } from '../../context/CRMContext'

function DetailPanel() {
  const { activeTab, selectedLead, selectedProspect, setSelectedLead, setSelectedProspect } = useCRM()

  const selectedItem = activeTab === 'leads' ? selectedLead : selectedProspect
  const type = activeTab === 'leads' ? 'lead' : 'prospect'

  const config = {
    lead: {
      title: 'Selecciona un lead',
      description: 'Haz clic en una fila para revisar el perfil, ejecutar la calificación o agregar notas.',
    },
    prospect: {
      title: 'Selecciona un prospecto',
      description: 'Haz clic en un prospecto aprobado para ver su desglose de score y el historial comercial.',
    },
  }

  const closePanel = () => {
    if (activeTab === 'leads') setSelectedLead(null)
    else setSelectedProspect(null)
  }

  const detailsContent = selectedItem && (
    type === 'prospect' ? <ProspectDetails prospect={selectedItem} /> : <LeadDetails lead={selectedItem} />
  )

  return (
    <>
      {/* Desktop: panel lateral */}
      <div className="hidden lg:block">
        {selectedItem ? (
          detailsContent
        ) : (
          <div className="bg-white dark:bg-night-panel rounded-2xl border border-slate-200 dark:border-night-border shadow-card p-10">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-night-subtle border border-slate-200 dark:border-night-borderStrong flex items-center justify-center mb-4">
                <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mb-1.5">
                {config[type].title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                {config[type].description}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: hoja inferior */}
      {selectedItem && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm"
          onClick={closePanel}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-[#F8FAFC] dark:bg-night-canvas border-t border-slate-200 dark:border-night-borderStrong rounded-t-2xl max-h-[88vh] overflow-y-auto animate-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-night-panel/95 backdrop-blur-sm border-b border-slate-200 dark:border-night-border px-4 py-3.5 flex justify-between items-center">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Ficha de {type === 'lead' ? 'lead' : 'prospecto'}
              </h2>
              <button
                type="button"
                onClick={closePanel}
                aria-label="Cerrar ficha"
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-night-subtle text-slate-500 dark:text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">{detailsContent}</div>
          </div>
        </div>
      )}
    </>
  )
}

export default DetailPanel
