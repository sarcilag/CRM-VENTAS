import { Mail, Phone, Calendar, User, CheckCircle2 } from 'lucide-react'

function DetailPanel({ type = 'lead', selectedItem }) {
  const config = {
    lead: {
      icon: '👤',
      title: 'Seleccione un lead',
      description: 'Haga clic en un lead de la lista para ver sus detalles y realizar la validación de elegibilidad'
    },
    prospect: {
      icon: '👥',
      title: 'Seleccione un prospecto',
      description: 'Haga clic en un prospecto de la lista para ver sus detalles de validación y calificación'
    }
  }

  const { icon, title, description } = config[type]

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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Detalles de {type === 'lead' ? 'Lead' : 'Prospecto'}
        </h2>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 rounded-full ${type === 'prospect' ? 'bg-green-500' : 'bg-blue-500'} text-white flex items-center justify-center text-xl font-bold`}>
            {selectedItem.firstName[0]}{selectedItem.lastName[0]}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {selectedItem.firstName} {selectedItem.lastName}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">ID: {selectedItem.id}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Email</label>
              <p className="text-sm text-gray-900 dark:text-white mt-0.5">{selectedItem.email}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Teléfono</label>
              <p className="text-sm text-gray-900 dark:text-white mt-0.5">{selectedItem.phone}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">ID Nacional</label>
              <p className="text-sm text-gray-900 dark:text-white mt-0.5">{selectedItem.nationalId}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            <div className="flex-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Fecha de Nacimiento</label>
              <p className="text-sm text-gray-900 dark:text-white mt-0.5">{selectedItem.birthdate}</p>
            </div>
          </div>
          
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Estado</label>
            <p className="text-sm text-gray-900 dark:text-white mt-1">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                selectedItem.status === 'approved' 
                  ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                  : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
              }`}>
                {selectedItem.status}
              </span>
            </p>
          </div>

          {type === 'prospect' && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-3 block">
                Validaciones Completadas
              </label>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-gray-700 dark:text-gray-300">Registro Nacional</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-gray-700 dark:text-gray-300">Sin antecedentes judiciales</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-gray-700 dark:text-gray-300">Score interno: {'>'} 60</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DetailPanel
