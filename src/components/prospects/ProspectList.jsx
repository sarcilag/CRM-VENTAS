import { Mail, Phone, Clock, Users, Copy } from 'lucide-react'
import SearchBar from '../shared/SearchBar'
import useSearch from '../../hooks/useSearch'
import useCopyToClipboard from '../../hooks/useCopyToClipboard'
import { useCRM } from '../../context/CRMContext'
import { useToastContext } from '../../context/ToastContext'

function ProspectList() {
  const { prospects, selectedProspect, setSelectedProspect } = useCRM()
  const { addToast } = useToastContext()
  const { searchQuery, setSearchQuery, filteredItems: filteredProspects } = useSearch(prospects)
  const { copyToClipboard } = useCopyToClipboard(addToast)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Lista de Prospectos
        </h2>
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Buscar por nombre, email o ID..."
        />
        {searchQuery && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Mostrando {filteredProspects.length} de {prospects.length} prospectos
          </p>
        )}
      </div>
      
      {prospects.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="text-4xl mb-3 text-gray-300 dark:text-gray-600">📋</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No hay prospectos aún
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Valida leads para convertirlos en prospectos
          </p>
        </div>
      ) : filteredProspects.length === 0 ? (
        <div className="text-center py-12 px-4">
          <Users className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
          <p className="text-gray-500 dark:text-gray-400">
            No se encontraron resultados
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Intenta con otro término de búsqueda
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredProspects.map(prospect => (
            <div 
              key={prospect.id} 
              onClick={() => setSelectedProspect(prospect)}
              className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer ${
                selectedProspect?.id === prospect.id ? 'bg-green-50 dark:bg-green-900/20 !border-l-4 !border-l-green-600' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-semibold">
                      {prospect.firstName[0]}{prospect.lastName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {prospect.firstName} {prospect.lastName}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: {prospect.nationalId}</p>
                    </div>
                  </div>
                  <div className="ml-10 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <Mail className="w-3 h-3" />
                      <span>{prospect.email}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); copyToClipboard(prospect.email); }}
                        className="ml-1 p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Copiar email"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <Phone className="w-3 h-3" />
                      <span>{prospect.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{prospect.createdAt}</span>
                    </div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs rounded font-medium">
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
