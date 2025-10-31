function ProspectDetails({ prospect }) {
  return (
    <div className="mt-3 pt-3 border-t border-green-200">
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-gray-500">Fecha de nacimiento:</span>
          <p className="font-medium text-gray-900">{prospect.birthdate}</p>
        </div>
        <div>
          <span className="text-gray-500">ID Nacional:</span>
          <p className="font-medium text-gray-900">{prospect.nationalId}</p>
        </div>
        <div className="col-span-2">
          <span className="text-gray-500">Email:</span>
          <p className="font-medium text-gray-900 text-xs break-all">{prospect.email}</p>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-green-100">
        <p className="text-xs text-gray-500 mb-2">Validaciones completadas:</p>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Registro Nacional:</span>
            <span className="text-green-600">✓ Aprobado</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Antecedentes:</span>
            <span className="text-green-600">✓ Sin antecedentes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Score interno:</span>
            <span className="text-green-600">✓ Aprobado (&gt;60)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProspectDetails
