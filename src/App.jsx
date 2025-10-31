import './index.css'
import Header from './components/Header'
import LeadList from './components/LeadList'
import { leads } from './data/mockData'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto p-8">
        <LeadList leads={leads} />
      </main>
    </div>
  )
}

export default App
