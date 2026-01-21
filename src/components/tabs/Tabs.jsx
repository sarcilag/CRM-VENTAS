import { Users, UserCheck, UserPlus } from 'lucide-react'
import { useCRM } from '../../context/CRMContext'
import { useState } from 'react'
import AddLeadForm from '../leads/AddLeadForm'

function Tabs() {
  const { activeTab, setActiveTab, leads, prospects } = useCRM()
  const [showAddLeadForm, setShowAddLeadForm] = useState(false)

  return (
    <>
      <div className="flex gap-2 mb-6 justify-between items-center">
        <div className="flex gap-2">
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

        {/* Botón Nuevo Lead */}
        <button
          onClick={() => setShowAddLeadForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          Nuevo Lead
        </button>
      </div>

      {/* Modal de Agregar Lead */}
      {showAddLeadForm && (
        <AddLeadForm onClose={() => setShowAddLeadForm(false)} />
      )}
    </>
  )
}

export default Tabs
