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
          <div className="bg-white dark:bg-night-panel border border-slate-200 dark:border-night-border rounded-2xl shadow-card p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Cargando analítica del embudo...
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
      <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
        <DetailPanel />
      </div>
    </div>
  )
}

export default TabContent
