import { useState } from 'react'
import { Mail, Phone, Clock, User, Copy } from 'lucide-react'
import { 
  validateNationalRegistry, 
  validateJudicialRecords, 
  validateProspectScore 
} from '../../services/validationService'
import ValidationStatus from '../shared/ValidationStatus'
import SearchBar from '../shared/SearchBar'
import useSearch from '../../hooks/useSearch'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'

function LeadList() {
  const { leads, selectedLead, setSelectedLead, convertToProspect } = useCRM()
  const { addToast } = useToastContext()
  const [validatingLeads, setValidatingLeads] = useState({})
  const [validationStatuses, setValidationStatuses] = useState({})
  const { searchQuery, setSearchQuery, filteredItems: filteredLeads } = useSearch(leads)
  const { copyToClipboard } = useCopyToClipboard(addToast)

  const handleValidate = async (lead) => {
    // Marcar este lead como validando
    setValidatingLeads(prev => ({ ...prev, [lead.id]: true }))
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
            const prospect = convertToProspect(lead.id, scoreResult.score)
            if (prospect) {
              addToast(`¡${prospect.firstName} ${prospect.lastName} convertido a prospecto!`, 'success')
            }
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
      // Desmarcar este lead como validando
      setValidatingLeads(prev => {
        const newState = { ...prev }
        delete newState[lead.id]
        return newState
      })
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Lista de Leads
        </h2>
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Buscar por nombre, email o ID..."
        />
        {searchQuery && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Mostrando {filteredLeads.length} de {leads.length} leads
          </p>
        )}
      </div>
      
      {filteredLeads.length === 0 ? (
        <div className="text-center py-12 px-4">
          <User className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
          <p className="text-gray-500 dark:text-gray-400">
            {searchQuery ? 'No se encontraron resultados' : 'No hay leads disponibles'}
          </p>
          {searchQuery && (
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              Intenta con otro término de búsqueda
            </p>
          )}
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredLeads.map(lead => (
          <div 
            key={lead.id} 
            onClick={() => setSelectedLead(lead)}
            className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer ${
              selectedLead?.id === lead.id ? 'bg-blue-50 dark:bg-blue-900/20 !border-l-4 !border-l-blue-600' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-semibold">
                    {lead.firstName[0]}{lead.lastName[0]}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {lead.firstName} {lead.lastName}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">ID: {lead.nationalId}</p>
                  </div>
                </div>
                <div className="ml-10 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Mail className="w-3 h-3" />
                    <span>{lead.email}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyToClipboard(lead.email); }}
                      className="ml-1 p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                      title="Copiar email"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Phone className="w-3 h-3" />
                    <span>{lead.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{lead.createdAt}</span>
                  </div>
                </div>
                
                <ValidationStatus status={validationStatuses[lead.id]} />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 text-xs rounded font-medium">
                  {lead.status}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleValidate(lead); }}
                  disabled={validatingLeads[lead.id]}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white text-xs font-medium rounded transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  {validatingLeads[lead.id] ? 'Validando...' : 'Validar'}
                </button>
              </div>
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  )
}

export default LeadList
