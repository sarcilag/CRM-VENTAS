import { useState } from 'react'
import ProspectDetails from './ProspectDetails'

function ProspectList({ prospects }) {
  const [expandedProspectId, setExpandedProspectId] = useState(null)

  const toggleExpand = (prospectId) => {
    setExpandedProspectId(expandedProspectId === prospectId ? null : prospectId)
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Prospectos ({prospects.length})
      </h2>
      
      {prospects.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No hay prospectos aún. Valida leads para convertirlos en prospectos.
        </p>
      ) : (
        <div className="space-y-3">
          {prospects.map(prospect => (
            <div 
              key={prospect.id} 
              className="border border-green-200 rounded p-4 bg-green-50 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {prospect.firstName} {prospect.lastName}
                    </h3>
                    <button
                      onClick={() => toggleExpand(prospect.id)}
                      className="px-2 py-1 text-xs text-gray-500 hover:text-green-600 hover:bg-green-100 rounded transition-colors"
                      title={expandedProspectId === prospect.id ? "Ocultar detalles" : "Ver detalles"}
                    >
                      {expandedProspectId === prospect.id ? '▼ Ocultar' : '▶ Ver más'}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">{prospect.email}</p>
                  
                  {expandedProspectId === prospect.id && (
                    <ProspectDetails prospect={prospect} />
                  )}
                </div>
                <span className="px-3 py-1 bg-green-600 text-white text-xs rounded-full">
                  Aprobado
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProspectList
