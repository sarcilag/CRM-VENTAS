import { User, X } from 'lucide-react'
import LeadDetails from '../leads/LeadDetails'
import ProspectDetails from '../prospects/ProspectDetails'
import { useCRM } from '../../context/CRMContext'

function DetailPanel() {
  const { activeTab, selectedLead, selectedProspect, setSelectedLead, setSelectedProspect } = useCRM()
  
  const selectedItem = activeTab === 'leads' ? selectedLead : selectedProspect
  const type = activeTab === 'leads' ? 'lead' : 'prospect'

  const config = {
    lead: { title: 'Seleccione un lead', description: 'Haga clic en un lead de la lista para ver sus detalles' },
    prospect: { title: 'Seleccione un prospecto', description: 'Haga clic en un prospecto de la lista para ver sus detalles' }
  }

  const closePanel = () => {
    activeTab === 'leads' ? setSelectedLead(null) : setSelectedProspect(null)
  }

  const detailsContent = selectedItem && (
    type === 'prospect' ? <ProspectDetails prospect={selectedItem} /> : <LeadDetails lead={selectedItem} />
  )

  return (
    <>
      {/* Desktop: Panel lateral */}
      <div className="hidden lg:block">
        {selectedItem ? detailsContent : (
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8">
            <div className="flex flex-col items-center justify-center h-full text-center">
              <User className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">{config[type].title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">{config[type].description}</p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: Bottom sheet */}
      {selectedItem && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={closePanel}>
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Detalles</h2>
              <button onClick={closePanel} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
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
