import { Users, UserCheck } from 'lucide-react'

function Tabs({ activeTab, onTabChange, leadsCount, prospectsCount }) {
  return (
    <div className="flex gap-2 mb-6">
      <button
        onClick={() => onTabChange('leads')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'leads'
            ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
            : 'bg-transparent text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Users className="w-4 h-4" />
        Leads
        <span className={`px-2 py-0.5 rounded-full text-xs ${
          activeTab === 'leads' ? 'bg-gray-200 text-gray-700' : 'bg-gray-200 text-gray-600'
        }`}>
          {leadsCount}
        </span>
      </button>
      
      <button
        onClick={() => onTabChange('prospects')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'prospects'
            ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
            : 'bg-transparent text-gray-600 hover:bg-gray-100'
        }`}
      >
        <UserCheck className="w-4 h-4" />
        Prospectos
        <span className={`px-2 py-0.5 rounded-full text-xs ${
          activeTab === 'prospects' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
        }`}>
          {prospectsCount}
        </span>
      </button>
    </div>
  )
}

export default Tabs
