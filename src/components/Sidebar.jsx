import { 
  LayoutDashboard, 
  Brain, 
  Package, 
  TrendingUp, 
  ShoppingCart, 
  Sparkles,
  FlaskConical,
  Glasses,
  Store,
  Settings
} from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'shelf-intelligence', label: 'Shelf Intelligence', icon: Brain },
    { id: 'inventory', label: 'Inventory & Replenishment', icon: Package },
    { id: 'demand', label: 'Demand & Forecasting', icon: TrendingUp },
    { id: 'cross-sell', label: 'Cross-Sell Insights', icon: ShoppingCart },
    { id: 'copilot', label: 'AI Retail Copilot', icon: Sparkles },
    { id: 'what-if', label: 'What-If Simulator', icon: FlaskConical },
    { id: 'ar-simulator', label: 'AR Shelf Simulator', icon: Glasses },
    { id: 'store-performance', label: 'Store Performance', icon: Store },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Brain className="logo-icon" />
          <span className="logo-text">Shelf IQ</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <Icon className="nav-icon" size={20} />
              <span className="nav-label">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
