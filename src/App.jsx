import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import ToastContainer from './components/ToastContainer'
import { leads as initialLeads, prospects as initialProspects } from './data/mockData'

function App() {
  const [leads, setLeads] = useState(initialLeads)
  const [prospects, setProspects] = useState(initialProspects)
  const [toasts, setToasts] = useState([])
  const [activeTab, setActiveTab] = useState('leads') // 'leads' o 'prospects'

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const handleConvertToProspect = (leadId) => {
    // Encontrar el lead
    const lead = leads.find(l => l.id === leadId)
    if (!lead) return

    // Remover de leads
    setLeads(prevLeads => prevLeads.filter(l => l.id !== leadId))
    
    // Agregar a prospects
    setProspects(prevProspects => [
      ...prevProspects,
      { ...lead, status: 'approved' }
    ])

    // Mostrar notificación de éxito
    addToast(`¡${lead.firstName} ${lead.lastName} convertido a prospecto!`, 'success')
    console.log('Lead convertido a prospecto:', lead)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('leads')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'leads'
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                : 'bg-transparent text-gray-600 hover:bg-gray-100'
            }`}
          >
            👥 Leads
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === 'leads' ? 'bg-gray-200 text-gray-700' : 'bg-gray-200 text-gray-600'
            }`}>
              {leads.length}
            </span>
          </button>
          
          <button
            onClick={() => setActiveTab('prospects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'prospects'
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                : 'bg-transparent text-gray-600 hover:bg-gray-100'
            }`}
          >
            👤 Prospectos
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === 'prospects' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
            }`}>
              {prospects.length}
            </span>
          </button>
        </div>

        {/* Contenido según tab activo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === 'leads' ? (
            <>
              <LeadList 
                leads={leads} 
                onConvertToProspect={handleConvertToProspect}
                addToast={addToast}
              />
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="text-6xl mb-4 text-gray-300">👤</div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Seleccione un lead</h3>
                  <p className="text-sm text-gray-500 max-w-md">
                    Haga clic en un lead de la lista para ver sus detalles y realizar la validación de elegibilidad
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <ProspectList prospects={prospects} />
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="text-6xl mb-4 text-gray-300">👥</div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Seleccione un prospecto</h3>
                  <p className="text-sm text-gray-500 max-w-md">
                    Haga clic en un prospecto de la lista para ver sus detalles de validación y calificación
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export default App
