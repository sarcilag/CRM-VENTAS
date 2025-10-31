import './index.css'
import Header from './components/Header'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-green-600 font-semibold">
            ✅ Proyecto inicializado correctamente
          </p>
          <p className="text-gray-600 mt-2">
            Header funcionando con TailwindCSS
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
