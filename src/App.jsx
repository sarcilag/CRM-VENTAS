import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import ToastContainer from './components/ToastContainer'
import Tabs from './components/Tabs'
import DetailPanel from './components/DetailPanel'
import LoadingScreen from './components/LoadingScreen'
import { CRMProvider, useCRM } from './context/CRMContext'
import { ToastProvider, useToastContext } from './context/ToastContext'
import useLoadingScreen from './hooks/useLoadingScreen'

function AppContent() {
  const isLoading = useLoadingScreen(3000)
  const { activeTab } = useCRM()
  const { toasts, removeToast } = useToastContext()

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      <main className="max-w-7xl mx-auto p-6">
        <Tabs />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === 'leads' ? (
            <>
              <LeadList />
              <DetailPanel />
            </>
          ) : (
            <>
              <ProspectList />
              <DetailPanel />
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
    <ToastProvider>
      <CRMProvider>
        <AppContent />
      </CRMProvider>
    </ToastProvider>
  )
}

export default App
