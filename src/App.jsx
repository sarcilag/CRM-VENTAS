import { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import WorkspaceTopbar from './components/layout/WorkspaceTopbar'
import PipelineKPIs from './components/dashboard/PipelineKPIs'
import ToastContainer from './components/toast/ToastContainer'
import TabContent from './components/tabs/TabContent'
import { CRMProvider } from './context/CRMContext'
import { ToastProvider, useToastContext } from './context/ToastContext'

function AppContent() {
  const { toasts, removeToast } = useToastContext()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-night-canvas text-slate-900 dark:text-slate-50 transition-colors">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 min-h-screen flex flex-col">
        <WorkspaceTopbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
          <PipelineKPIs />
          <TabContent />
        </main>

        <footer className="border-t border-slate-200/80 dark:border-night-border mt-8">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              Prueba el rechazo en modo determinista validando a{' '}
              <code className="font-mono text-[11px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-night-subtle border border-slate-200/80 dark:border-night-borderStrong text-slate-800 dark:text-slate-200">
                pedro.invalido@example.com
              </code>
            </span>
            <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
              Estado guardado en localStorage
            </span>
          </div>
        </footer>
      </div>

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
