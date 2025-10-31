function ValidationStatus({ status }) {
  if (!status) return null

  return (
    <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200 text-sm">
      <div className="space-y-2">
        {/* Validación Registro Nacional */}
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700">Registro Nacional:</span>
          {status.registry === 'loading' && (
            <span className="text-blue-600">Validando...</span>
          )}
          {status.registry === 'success' && (
            <span className="text-green-600">✓ Aprobado</span>
          )}
          {status.registry === 'error' && (
            <span className="text-red-600">✗ Rechazado</span>
          )}
        </div>

        {/* Validación Antecedentes */}
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700">Antecedentes:</span>
          {status.judicial === 'loading' && (
            <span className="text-blue-600">Validando...</span>
          )}
          {status.judicial === 'success' && (
            <span className="text-green-600">✓ Sin antecedentes</span>
          )}
          {status.judicial === 'error' && (
            <span className="text-red-600">✗ Con antecedentes</span>
          )}
        </div>

        {/* Validación Score */}
        {status.score && (
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">Score:</span>
            {status.score === 'loading' && (
              <span className="text-blue-600">Calculando...</span>
            )}
            {status.score === 'success' && (
              <span className="text-green-600">✓ Aprobado</span>
            )}
            {status.score === 'error' && (
              <span className="text-red-600">✗ Rechazado</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ValidationStatus
