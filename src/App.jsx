import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import ToastContainer from './components/ToastContainer'
import Tabs from './components/Tabs'
import DetailPanel from './components/DetailPanel'
import LoadingScreen from './components/LoadingScreen'
import { CRMProvider, useCRM } from './context/CRMContext'
import useToast from './hooks/useToast'
import useLoadingScreen from './hooks/useLoadingScreen'

function AppContent() {
  const isLoading = useLoadingScreen(3000)
  const {
    leads,
    prospects,
    selectedLead,
    selectedProspect,
    activeTab,
    setSelectedLead,
    setSelectedProspect,
    setActiveTab,
    convertToProspect
  } = useCRM()
  const { toasts, addToast, removeToast } = useToast()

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
                onConvertToProspect={(leadId, score) => {
                  const prospect = convertToProspect(leadId, score)
                  if (prospect) {
                    addToast(`¡${prospect.firstName} ${prospect.lastName} convertido a prospecto!`, 'success')
                  }
                }}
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

function App() {
  return (
    <CRMProvider>
      <AppContent />
    </CRMProvider>
  )
}

export default App
