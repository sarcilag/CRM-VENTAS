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
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LeadList 
            leads={leads} 
            onConvertToProspect={handleConvertToProspect}
            addToast={addToast}
          />
          <ProspectList prospects={prospects} />
        </div>
      </main>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export default App
