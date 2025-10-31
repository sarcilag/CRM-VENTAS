function LeadList({ leads }) {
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
              </div>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                {lead.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LeadList
