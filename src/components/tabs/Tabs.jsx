import { Users, UserCheck } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'

function Tabs() {
  const { activeTab, setActiveTab, leads, prospects } = useCRM()

  return (
    <div className="flex gap-2 mb-6">
      <button
        onClick={() => setActiveTab('leads')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'leads'
            ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700'
            : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <Users className="w-4 h-4" />
        Leads
        <span className={`px-2 py-0.5 rounded-full text-xs ${
          activeTab === 'leads' ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
        }`}>
          {leads.length}
        </span>
      </button>
      
      <button
        onClick={() => setActiveTab('prospects')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'prospects'
            ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700'
            : 'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <UserCheck className="w-4 h-4" />
        Prospectos
        <span className={`px-2 py-0.5 rounded-full text-xs ${
          activeTab === 'prospects' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
        }`}>
          {prospects.length}
        </span>
      </button>
    </div>
  )
}

export default Tabs
