function ProspectList({ prospects }) {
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
              className="border border-green-200 rounded p-4 bg-green-50"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {prospect.firstName} {prospect.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">{prospect.email}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    ID: {prospect.nationalId}
                  </p>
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
