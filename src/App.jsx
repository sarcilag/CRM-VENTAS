import { useState, useEffect } from 'react'
import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import ToastContainer from './components/ToastContainer'
import Tabs from './components/Tabs'
import DetailPanel from './components/DetailPanel'
import LoadingScreen from './components/LoadingScreen'
import { leads as initialLeads, prospects as initialProspects } from './data/mockData'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [leads, setLeads] = useState(initialLeads)
  const [prospects, setProspects] = useState(initialProspects)
  const [toasts, setToasts] = useState([])
  const [activeTab, setActiveTab] = useState('leads') // 'leads' o 'prospects'
  const [selectedLead, setSelectedLead] = useState(null)
  const [selectedProspect, setSelectedProspect] = useState(null)

  useEffect(() => {
    // Simular carga inicial de la aplicación
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000) // 3 segundos de pantalla de carga

    return () => clearTimeout(timer)
  }, [])

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const handleConvertToProspect = (leadId, score) => {
    // Encontrar el lead
    const lead = leads.find(l => l.id === leadId)
    if (!lead) return

    // Si el lead convertido es el seleccionado, limpiar la selección
    if (selectedLead?.id === leadId) {
      setSelectedLead(null)
    }

    // Crear el nuevo prospecto
    const newProspect = { ...lead, status: 'approved', score: score || 60 }

    // Remover de leads
    setLeads(prevLeads => prevLeads.filter(l => l.id !== leadId))
    
    // Agregar a prospects al inicio de la lista
    setProspects(prevProspects => [newProspect, ...prevProspects])

    // Mostrar notificación de éxito
    addToast(`¡${lead.firstName} ${lead.lastName} convertido a prospecto!`, 'success')
    console.log('Lead convertido a prospecto:', lead)

    // Cambiar a la pestaña de prospectos después de 2 segundos
    setTimeout(() => {
      setActiveTab('prospects')
      setSelectedProspect(newProspect)
    }, 2000)
  }

  // Mostrar pantalla de carga mientras se inicializa la aplicación
  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      <main className="max-w-7xl mx-auto p-6">
        <Tabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          leadsCount={leads.length}
          prospectsCount={prospects.length}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === 'leads' ? (
            <>
              <LeadList 
                leads={leads} 
                onConvertToProspect={handleConvertToProspect}
                addToast={addToast}
                selectedLead={selectedLead}
                onSelectLead={setSelectedLead}
              />
              <DetailPanel 
                type="lead" 
                selectedItem={selectedLead}
              />
            </>
          ) : (
            <>
              <ProspectList 
                prospects={prospects}
                selectedProspect={selectedProspect}
                onSelectProspect={setSelectedProspect}
                addToast={addToast}
              />
              <DetailPanel 
                type="prospect" 
                selectedItem={selectedProspect}
              />
            </>
          )}
        </div>
      </main>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export default App
