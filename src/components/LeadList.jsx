import { useState } from 'react'
import { 
  validateNationalRegistry, 
  validateJudicialRecords, 
  validateProspectScore 
} from '../services/validationService'
import ValidationStatus from './ValidationStatus'

function LeadList({ leads, onConvertToProspect }) {
  const [validatingLeadId, setValidatingLeadId] = useState(null)
  const [validationStatuses, setValidationStatuses] = useState({})

  const handleValidate = async (lead) => {
    setValidatingLeadId(lead.id)
    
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
          setTimeout(() => {
            onConvertToProspect(lead.id)
          }, 1000) // Pequeño delay para que el usuario vea el éxito
        } else {
          console.log('Score no aprobado:', scoreResult)
        }

      } else {
        console.log('Validación rechazada en pasos previos')
      }

    } catch (error) {
      console.error('Error en validación:', error)
    } finally {
      setValidatingLeadId(null)
    }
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
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {lead.firstName} {lead.lastName}
                </h3>
                <p className="text-sm text-gray-600">{lead.email}</p>
                <p className="text-xs text-gray-500 mt-1">
                  ID: {lead.nationalId}
                </p>
                
                <ValidationStatus status={validationStatuses[lead.id]} />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  {lead.status}
                </span>
                <button
                  onClick={() => handleValidate(lead)}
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
