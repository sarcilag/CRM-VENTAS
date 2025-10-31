import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import { leads as initialLeads, prospects as initialProspects } from './data/mockData'

function App() {
  const [leads, setLeads] = useState(initialLeads)
  const [prospects, setProspects] = useState(initialProspects)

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
          />
          <ProspectList prospects={prospects} />
        </div>
      </main>
    </div>
  )
}

export default App
