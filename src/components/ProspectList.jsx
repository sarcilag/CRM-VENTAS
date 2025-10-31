import { useState } from 'react'
import ProspectDetails from './ProspectDetails'

function ProspectList({ prospects }) {
  const [expandedProspectId, setExpandedProspectId] = useState(null)

  const toggleExpand = (prospectId) => {
    setExpandedProspectId(expandedProspectId === prospectId ? null : prospectId)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          👤 Prospectos
          <span className="ml-auto bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">{prospects.length}</span>
        </h2>
      </div>
      
      {prospects.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="text-4xl mb-3 text-gray-300">�</div>
          <p className="text-sm text-gray-500">
            Seleccione un prospecto
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Haga clic en un prospecto de la lista para ver sus detalles de validación y calificación
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {prospects.map(prospect => (
            <div 
              key={prospect.id} 
              className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-semibold">
                      {prospect.firstName[0]}{prospect.lastName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {prospect.firstName} {prospect.lastName}
                      </h3>
                      <p className="text-xs text-gray-500">ID: {prospect.nationalId}</p>
                    </div>
                    <button
                      onClick={() => toggleExpand(prospect.id)}
                      className="text-gray-400 hover:text-gray-600 text-xs"
                      title={expandedProspectId === prospect.id ? "Ocultar detalles" : "Ver detalles"}
                    >
                      {expandedProspectId === prospect.id ? '▼' : '▶'}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 ml-10">{prospect.email}</p>
                  
                  {expandedProspectId === prospect.id && (
                    <ProspectDetails prospect={prospect} />
                  )}
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">
                  {'>'}92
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
