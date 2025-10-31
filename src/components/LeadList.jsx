import { useState } from 'react'
import { 
  validateNationalRegistry, 
  validateJudicialRecords, 
  validateProspectScore 
} from '../services/validationService'

function LeadList({ leads }) {
  const [validatingLeadId, setValidatingLeadId] = useState(null)

  const handleValidate = async (leadId) => {
    setValidatingLeadId(leadId)
    console.log('Iniciando validación del lead:', leadId)
    
    // TODO: ejecutar validaciones
    
    setTimeout(() => {
      setValidatingLeadId(null)
    }, 3000)
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Leads ({leads.length})
      </h2>
      
      <div className="space-y-3">
        {leads.map(lead => (
          <div 
            key={lead.id} 
            className="border border-gray-200 rounded p-4 hover:bg-gray-50"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">
                  {lead.firstName} {lead.lastName}
                </h3>
                <p className="text-sm text-gray-600">{lead.email}</p>
                <p className="text-xs text-gray-500 mt-1">
                  ID: {lead.nationalId}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  {lead.status}
                </span>
                <button
                  onClick={() => handleValidate(lead.id)}
                  disabled={validatingLeadId === lead.id}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {validatingLeadId === lead.id ? 'Validando...' : 'Validar'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LeadList
