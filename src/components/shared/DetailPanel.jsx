import { User } from 'lucide-react'
import LeadDetails from '../leads/LeadDetails'
import ProspectDetails from '../prospects/ProspectDetails'
import { useCRM } from '../../context/CRMContext'

function DetailPanel() {
  const { activeTab, selectedLead, selectedProspect } = useCRM()
  
  const selectedItem = activeTab === 'leads' ? selectedLead : selectedProspect
  const type = activeTab === 'leads' ? 'lead' : 'prospect'

  const config = {
    lead: {
      title: 'Seleccione un lead',
      description: 'Haga clic en un lead de la lista para ver sus detalles y realizar la validación de elegibilidad'
    },
    prospect: {
      title: 'Seleccione un prospecto',
      description: 'Haga clic en un prospecto de la lista para ver sus detalles de validación y calificación'
    }
  }

  const { title, description } = config[type]

  if (!selectedItem) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8 transition-colors">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="text-gray-300 dark:text-gray-600 mb-4">
            <User className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">{description}</p>
        </div>
      </div>
    )
  }

  if (type === 'prospect') {
    return <ProspectDetails prospect={selectedItem} />
  }

  return <LeadDetails lead={selectedItem} />
}

export default DetailPanel
