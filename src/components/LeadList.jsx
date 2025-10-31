import { useState } from 'react'
import { 
  validateNationalRegistry, 
  validateJudicialRecords, 
  validateProspectScore 
} from '../services/validationService'
import ValidationStatus from './ValidationStatus'
import LeadDetails from './LeadDetails'

function LeadList({ leads, onConvertToProspect, addToast }) {
  const [validatingLeadId, setValidatingLeadId] = useState(null)
  const [validationStatuses, setValidationStatuses] = useState({})
  const [expandedLeadId, setExpandedLeadId] = useState(null)

  const toggleExpand = (leadId) => {
    setExpandedLeadId(expandedLeadId === leadId ? null : leadId)
  }

  const handleValidate = async (lead) => {
    setValidatingLeadId(lead.id)
    addToast(`Validando a ${lead.firstName} ${lead.lastName}...`, 'info')
    
    // Inicializar estado de validación
    setValidationStatuses(prev => ({
      ...prev,
      [lead.id]: {
        registry: 'loading',
        judicial: 'loading',
        score: null
      }
    }))

    try {
      // Ejecutar las 2 primeras validaciones EN PARALELO
      const [registryResult, judicialResult] = await Promise.all([
        validateNationalRegistry(lead),
        validateJudicialRecords(lead)
      ])

      // Actualizar resultados de las primeras 2 validaciones
      setValidationStatuses(prev => ({
        ...prev,
        [lead.id]: {
          ...prev[lead.id],
          registry: registryResult.success ? 'success' : 'error',
          judicial: judicialResult.success ? 'success' : 'error'
        }
      }))

      // Si ambas pasaron, ejecutar la tercera validación
      if (registryResult.success && judicialResult.success) {
        setValidationStatuses(prev => ({
          ...prev,
          [lead.id]: {
            ...prev[lead.id],
            score: 'loading'
          }
        }))

        const scoreResult = await validateProspectScore(lead, {
          registry: registryResult,
          judicial: judicialResult
        })

        setValidationStatuses(prev => ({
          ...prev,
          [lead.id]: {
            ...prev[lead.id],
            score: scoreResult.success ? 'success' : 'error'
          }
        }))

        // Si el score también pasó, convertir a prospecto
        if (scoreResult.success) {
          console.log('¡Todas las validaciones pasaron! Convirtiendo a prospecto...')
          addToast('¡Todas las validaciones aprobadas!', 'success')
          setTimeout(() => {
            onConvertToProspect(lead.id)
          }, 1000) // Pequeño delay para que el usuario vea el éxito
        } else {
          console.log('Score no aprobado:', scoreResult)
          addToast('Validación rechazada: Score insuficiente', 'error')
        }

      } else {
        console.log('Validación rechazada en pasos previos')
        addToast('Validación rechazada: Falló en pasos previos', 'error')
      }

    } catch (error) {
      console.error('Error en validación:', error)
    } finally {
      setValidatingLeadId(null)
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          👥 Leads
          <span className="ml-auto bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-xs">{leads.length}</span>
        </h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        {leads.map(lead => (
          <div 
            key={lead.id} 
            className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {lead.firstName} {lead.lastName}
                  </h3>
                  <button
                    onClick={() => toggleExpand(lead.id)}
                    className="text-gray-400 hover:text-gray-600 text-xs"
                    title={expandedLeadId === lead.id ? "Ocultar detalles" : "Ver detalles"}
                  >
                    {expandedLeadId === lead.id ? '▼' : '▶'}
                  </button>
                </div>
                <p className="text-xs text-gray-500">{lead.email}</p>
                
                {expandedLeadId === lead.id && (
                  <LeadDetails 
                    lead={lead} 
                    validationStatus={validationStatuses[lead.id]}
                  />
                )}
                
                <ValidationStatus status={validationStatuses[lead.id]} />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded font-medium">
                  {lead.status}
                </span>
                <button
                  onClick={() => handleValidate(lead)}
                  disabled={validatingLeadId === lead.id}
                  className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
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
