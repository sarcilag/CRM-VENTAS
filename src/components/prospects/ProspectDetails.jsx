import { Mail, Phone, Calendar, CheckCircle2, TrendingUp } from 'lucide-react'
import Avatar from '../common/Avatar'
import InfoField from '../common/InfoField'

function ProspectDetails({ prospect }) {
  const scorePercentage = prospect.score || 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="p-6">
        {/* Header con avatar y badge */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <Avatar 
              firstName={prospect.firstName} 
              lastName={prospect.lastName} 
              size="sm" 
              color="green" 
            />
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {prospect.firstName} {prospect.lastName}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">ID: {prospect.nationalId}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Prospecto Validado
          </span>
        </div>

        {/* Email y Teléfono en grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <InfoField icon={Mail} label="Email" value={prospect.email} size="sm" />
          <InfoField icon={Phone} label="Teléfono" value={prospect.phone} size="sm" />
        </div>

        {/* Fechas en grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <InfoField icon={Calendar} label="Fecha de Creación" value={prospect.createdAt} size="sm" />
          <InfoField icon={Calendar} label="Convertido el" value={prospect.createdAt} size="sm" />
        </div>

        {/* Score de Calificación */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Score de Calificación</h4>
          </div>
          
          <div className="mb-3">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">Score Interno</span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{scorePercentage}/100</span>
            </div>
            
            {/* Barra de progreso */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-3">
              <div 
                className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all" 
                style={{ width: `${scorePercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Rangos de score */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-2 text-center">
              <p className="text-xs font-medium text-yellow-700 dark:text-yellow-400">Básico</p>
              <p className="text-xs text-yellow-600 dark:text-yellow-500">60-74</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2 text-center">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Bueno</p>
              <p className="text-xs text-blue-600 dark:text-blue-500">75-89</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2 text-center">
              <p className="text-xs font-medium text-green-700 dark:text-green-400">Excelente</p>
              <p className="text-xs text-green-600 dark:text-green-500">90-100</p>
            </div>
          </div>
        </div>

        {/* Estado de Validaciones */}
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Estado de Validaciones</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300">Registro Nacional: Validado</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300">Antecedentes Judiciales: Sin registros</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300">Score Interno: Aprobado ({scorePercentage}/100)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProspectDetails
