function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            CRM
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">CRM de Ventas</h1>
            <p className="text-xs text-gray-500">Sistema de Gestión de Pipeline</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
