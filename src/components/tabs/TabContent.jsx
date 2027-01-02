import { lazy, Suspense } from 'react'
import { useCRM } from '../../context/CRMContext'
import LeadList from '../leads/LeadList'
import ProspectList from '../prospects/ProspectList'
import DetailPanel from '../shared/DetailPanel'

const PipelineAnalytics = lazy(() => import('../analytics/PipelineAnalytics'))

function TabContent() {
  const { activeTab } = useCRM()

  if (activeTab === 'analytics') {
    return (
      <Suspense
        fallback={
          <div className="bg-paper-card dark:bg-obsidian-card border border-paper-border dark:border-obsidian-border rounded-md p-8 text-center text-sm text-ink-muted dark:text-ink-lightMuted">
            Cargando analítica del pipeline...
          </div>
        }
      >
        <PipelineAnalytics />
      </Suspense>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7">
        {activeTab === 'leads' ? <LeadList /> : <ProspectList />}
      </div>
      <div className="lg:col-span-5 lg:sticky lg:top-20">
        <DetailPanel />
      </div>
    </div>
  )
}

export default TabContent
