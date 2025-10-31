import { useState } from 'react'
import { Mail, Phone, Clock } from 'lucide-react'

function ProspectList({ prospects, selectedProspect, onSelectProspect }) {

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-semibold text-gray-700">
          Lista de Prospectos
        </h2>
      </div>
      
      {prospects.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="text-4xl mb-3 text-gray-300">📋</div>
          <p className="text-sm text-gray-500">
            No hay prospectos aún
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Valida leads para convertirlos en prospectos
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {prospects.map(prospect => (
            <div 
              key={prospect.id} 
              onClick={() => onSelectProspect(prospect)}
              className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                selectedProspect?.id === prospect.id ? 'bg-green-50 !border-l-4 !border-l-green-600' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-semibold">
                      {prospect.firstName[0]}{prospect.lastName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {prospect.firstName} {prospect.lastName}
                      </h3>
                      <p className="text-xs text-gray-500">ID: {prospect.nationalId}</p>
                    </div>
                  </div>
                  <div className="ml-10 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Mail className="w-3 h-3" />
                      <span>{prospect.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Phone className="w-3 h-3" />
                      <span>{prospect.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{prospect.createdAt}</span>
                    </div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">
                  {'>'}{prospect.score || 60}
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
