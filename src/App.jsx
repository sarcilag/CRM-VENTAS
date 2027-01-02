import Header from './components/layout/Header'
import PipelineKPIs from './components/dashboard/PipelineKPIs'
import ToastContainer from './components/toast/ToastContainer'
import Tabs from './components/tabs/Tabs'
import TabContent from './components/tabs/TabContent'
import { CRMProvider } from './context/CRMContext'
import { ToastProvider, useToastContext } from './context/ToastContext'

function AppContent() {
  const { toasts, removeToast } = useToastContext()

  return (
    <div className="min-h-screen bg-paper dark:bg-obsidian text-ink dark:text-ink-light transition-colors flex flex-col">
      <Header />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <PipelineKPIs />
        <Tabs />
        <TabContent />
      </main>

      <footer className="border-t border-paper-border dark:border-obsidian-border mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-muted dark:text-ink-lightMuted">
          <span>
            Prueba el rechazo en modo determinista validando a{' '}
            <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-paper-surface dark:bg-obsidian-surface text-ink dark:text-ink-light">
              pedro.invalido@example.com
            </code>
          </span>
          <span className="font-mono text-[11px]">
            Estado persistido en localStorage
          </span>
        </div>
      </footer>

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
