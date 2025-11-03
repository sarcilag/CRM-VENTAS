import './index.css'
import Header from './components/layout/Header'
import ToastContainer from './components/toast/ToastContainer'
import Tabs from './components/tabs/Tabs'
import TabContent from './components/tabs/TabContent'
import LoadingScreen from './components/layout/LoadingScreen'
import { CRMProvider } from './context/CRMContext'
import { ToastProvider, useToastContext } from './context/ToastContext'
import useLoadingScreen from './hooks/useLoadingScreen'

function AppContent() {
  const isLoading = useLoadingScreen(3000)
  const { toasts, removeToast } = useToastContext()

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      <main className="max-w-7xl mx-auto p-6">
        <Tabs />
        <TabContent />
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
