import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import ProspectList from './components/ProspectList'
import { leads, prospects } from './data/mockData'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LeadList leads={leads} />
          <ProspectList prospects={prospects} />
        </div>
      </main>
    </div>
  )
}

export default App
