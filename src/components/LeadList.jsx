function LeadList({ leads }) {
  const handleValidate = (leadId) => {
    console.log('Validando lead:', leadId)
    // TODO: implementar validación
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Leads ({leads.length})
      </h2>
      
      <div className="space-y-3">
        {leads.map(lead => (
          <div 
            key={lead.id} 
            className="border border-gray-200 rounded p-4 hover:bg-gray-50"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">
                  {lead.firstName} {lead.lastName}
                </h3>
                <p className="text-sm text-gray-600">{lead.email}</p>
                <p className="text-xs text-gray-500 mt-1">
                  ID: {lead.nationalId}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  {lead.status}
                </span>
                <button
                  onClick={() => handleValidate(lead.id)}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                >
                  Validar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LeadList
