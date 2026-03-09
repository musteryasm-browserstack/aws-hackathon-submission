import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import ShelfIntelligence from './pages/ShelfIntelligence'
import Inventory from './pages/Inventory'
import Demand from './pages/Demand'
import CrossSell from './pages/CrossSell'
import Copilot from './pages/Copilot'
import WhatIf from './pages/WhatIf'
import ARSimulator from './pages/ARSimulator'
import StorePerformance from './pages/StorePerformance'
import Settings from './pages/Settings'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('overview')

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview />
      case 'shelf-intelligence':
        return <ShelfIntelligence />
      case 'inventory':
        return <Inventory />
      case 'demand':
        return <Demand />
      case 'cross-sell':
        return <CrossSell />
      case 'copilot':
        return <Copilot />
      case 'what-if':
        return <WhatIf />
      case 'ar-simulator':
        return <ARSimulator />
      case 'store-performance':
        return <StorePerformance />
      case 'settings':
        return <Settings />
      default:
        return <Overview />
    }
  }

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
