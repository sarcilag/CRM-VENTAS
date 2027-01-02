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
      description: 'Haz clic en cualquier fila para inspeccionar el perfil, ejecutar la calificación o agregar notas.',
    },
    prospect: {
      title: 'Selecciona un prospecto',
      description: 'Haz clic en un prospecto calificado para revisar su desglose de score y el historial comercial.',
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
          <div className="bg-paper-card dark:bg-obsidian-card rounded-md border border-paper-border dark:border-obsidian-border p-10">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-md bg-paper-surface dark:bg-obsidian-surface border border-paper-border dark:border-obsidian-border flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-ink-muted dark:text-ink-lightMuted" />
              </div>
              <h3 className="font-serif text-xl text-ink dark:text-ink-light mb-1.5">
                {config[type].title}
              </h3>
              <p className="text-xs text-ink-muted dark:text-ink-lightMuted max-w-xs leading-relaxed">
                {config[type].description}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: hoja inferior */}
      {selectedItem && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-obsidian/60 backdrop-blur-sm"
          onClick={closePanel}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-paper dark:bg-obsidian border-t border-paper-border dark:border-obsidian-border rounded-t-xl max-h-[88vh] overflow-y-auto animate-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-paper/95 dark:bg-obsidian/95 backdrop-blur-sm border-b border-paper-border dark:border-obsidian-border px-4 py-3 flex justify-between items-center">
              <h2 className="font-serif text-lg text-ink dark:text-ink-light">
                Ficha de {type === 'lead' ? 'lead' : 'prospecto'}
              </h2>
              <button
                type="button"
                onClick={closePanel}
                aria-label="Cerrar ficha"
                className="p-1.5 rounded-md hover:bg-paper-surface dark:hover:bg-obsidian-surface text-ink-muted dark:text-ink-lightMuted"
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
