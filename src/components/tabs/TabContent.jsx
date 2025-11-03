import { useCRM } from '../../context/CRMContext'
import LeadList from '../leads/LeadList'
import ProspectList from '../prospects/ProspectList'
import DetailPanel from '../shared/DetailPanel'

function TabContent() {
  const { activeTab } = useCRM()

  return (
    <>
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
    </>
  )
}

export default TabContent
