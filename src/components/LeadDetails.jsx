function LeadDetails({ lead, validationStatus }) {
  return (
    <div className="mt-3 pt-3 border-t border-gray-200">
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-gray-500">Fecha de nacimiento:</span>
          <p className="font-medium text-gray-900">{lead.birthdate}</p>
        </div>
        <div>
          <span className="text-gray-500">ID Nacional:</span>
          <p className="font-medium text-gray-900">{lead.nationalId}</p>
        </div>
        <div>
          <span className="text-gray-500">Email:</span>
          <p className="font-medium text-gray-900 text-xs break-all">{lead.email}</p>
        </div>
        <div>
          <span className="text-gray-500">Estado:</span>
          <p className="font-medium text-gray-900 capitalize">{lead.status}</p>
        </div>
      </div>
      
      {validationStatus && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-2">Última validación:</p>
          <div className="space-y-1 text-xs">
            {validationStatus.registry && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Registro Nacional:</span>
                {validationStatus.registry === 'loading' && <span className="text-blue-600">⏳ Validando...</span>}
                {validationStatus.registry === 'success' && <span className="text-green-600">✓ Aprobado</span>}
                {validationStatus.registry === 'error' && <span className="text-red-600">✗ Rechazado</span>}
              </div>
            )}
            {validationStatus.judicial && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Antecedentes:</span>
                {validationStatus.judicial === 'loading' && <span className="text-blue-600">⏳ Validando...</span>}
                {validationStatus.judicial === 'success' && <span className="text-green-600">✓ Sin antecedentes</span>}
                {validationStatus.judicial === 'error' && <span className="text-red-600">✗ Con antecedentes</span>}
              </div>
            )}
            {validationStatus.score && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Score interno:</span>
                {validationStatus.score === 'loading' && <span className="text-blue-600">⏳ Calculando...</span>}
                {validationStatus.score === 'success' && <span className="text-green-600">✓ Aprobado (&gt;60)</span>}
                {validationStatus.score === 'error' && <span className="text-red-600">✗ Rechazado (&lt;60)</span>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default LeadDetails
