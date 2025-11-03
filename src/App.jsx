import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import ToastContainer from './components/ToastContainer'
import Tabs from './components/Tabs'
import DetailPanel from './components/DetailPanel'
import LoadingScreen from './components/LoadingScreen'
import { leads as initialLeads, prospects as initialProspects } from './data/mockData'
import useToast from './hooks/useToast'
import useLoadingScreen from './hooks/useLoadingScreen'
import useLeadConversion from './hooks/useLeadConversion'

function App() {
  const isLoading = useLoadingScreen(3000)
  const [leads, setLeads] = useState(initialLeads)
  const [prospects, setProspects] = useState(initialProspects)
  const { toasts, addToast, removeToast } = useToast()
  const [activeTab, setActiveTab] = useState('leads') // 'leads' o 'prospects'
  const [selectedLead, setSelectedLead] = useState(null)
  const [selectedProspect, setSelectedProspect] = useState(null)

  const { convertToProspect } = useLeadConversion({
    leads,
    setLeads,
    prospects,
    setProspects,
    selectedLead,
    setSelectedLead,
    setActiveTab,
    setSelectedProspect,
    addToast
  })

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
                onConvertToProspect={convertToProspect}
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
