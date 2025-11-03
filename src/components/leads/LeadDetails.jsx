import { Mail, Phone, Calendar, User } from 'lucide-react'
import Avatar from '../common/Avatar'
import InfoField from '../common/InfoField'

function LeadDetails({ lead, onValidate }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Detalles de Lead
        </h2>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <Avatar 
            firstName={lead.firstName} 
            lastName={lead.lastName} 
            size="md" 
            color="blue" 
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {lead.firstName} {lead.lastName}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">ID: {lead.nationalId}</p>
          </div>
        </div>

        <div className="space-y-3">
          <InfoField icon={Mail} label="Email" value={lead.email} />
          <InfoField icon={Phone} label="Teléfono" value={lead.phone} />
          <InfoField icon={Calendar} label="Fecha de Creación" value={lead.createdAt} />
          <InfoField icon={User} label="Estado" value="Pendiente de validación" />

          {onValidate && (
            <button
              onClick={() => onValidate(lead)}
              className="w-full mt-6 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
            >
              Validar Elegibilidad
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default LeadDetails
