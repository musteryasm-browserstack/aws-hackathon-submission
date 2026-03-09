import { AlertTriangle, AlertCircle, Package, TrendingDown, Clock, CheckCircle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import './Inventory.css'

const Inventory = () => {
  const alerts = [
    { id: 1, type: 'critical', sku: 'SKU-204', product: 'Coca Cola', stock: 12, days: 2, severity: 'critical' },
    { id: 2, type: 'low', sku: 'SKU-156', product: 'Maggi Noodles', stock: 45, days: 5, severity: 'warning' },
    { id: 3, type: 'overstock', sku: 'SKU-089', product: 'Parle-G', stock: 450, days: 45, severity: 'info' },
    { id: 4, type: 'critical', sku: 'SKU-312', product: 'Amul Butter', stock: 8, days: 1, severity: 'critical' },
  ]

  const depletionData = [
    { day: 'Mon', sku204: 85, sku156: 120, sku089: 200 },
    { day: 'Tue', sku204: 70, sku156: 105, sku089: 185 },
    { day: 'Wed', sku204: 55, sku156: 90, sku089: 170 },
    { day: 'Thu', sku204: 38, sku156: 75, sku089: 155 },
    { day: 'Fri', sku204: 20, sku156: 60, sku089: 140 },
    { day: 'Sat', sku204: 12, sku156: 45, sku089: 125 },
  ]

  const reorderTimeline = [
    { product: 'Coca Cola', ordered: 200, arriving: 'Today', status: 'in-transit' },
    { product: 'Lays Chips', ordered: 150, arriving: 'Tomorrow', status: 'confirmed' },
    { product: 'Maggi Noodles', ordered: 180, arriving: 'In 3 days', status: 'pending' },
  ]

  const riskData = [
    { sku: 'SKU-204', risk: 95 },
    { sku: 'SKU-312', risk: 88 },
    { sku: 'SKU-156', risk: 65 },
    { sku: 'SKU-101', risk: 45 },
    { sku: 'SKU-089', risk: 15 },
  ]

  return (
    <div className="inventory-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Inventory & Replenishment</h1>
          <p className="page-subtitle">Automated Stock Management</p>
        </div>
        <div className="header-actions">
          <button className="action-btn secondary">Export Report</button>
          <button className="action-btn primary">Manual Reorder</button>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="alerts-section">
        <h3 className="section-title">Stock Alerts</h3>
        <div className="alerts-grid">
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert-card alert-${alert.severity}`}>
              <div className="alert-icon">
                {alert.severity === 'critical' && <AlertTriangle size={24} />}
                {alert.severity === 'warning' && <AlertCircle size={24} />}
                {alert.severity === 'info' && <Package size={24} />}
              </div>
              <div className="alert-content">
                <div className="alert-header">
                  <span className="alert-sku">{alert.sku}</span>
                  <span className={`alert-badge badge-${alert.severity}`}>
                    {alert.type === 'critical' ? 'Critical' : alert.type === 'low' ? 'Low Stock' : 'Overstock'}
                  </span>
                </div>
                <h4 className="alert-product">{alert.product}</h4>
                <div className="alert-details">
                  <span className="stock-count">{alert.stock} units</span>
                  <span className="days-left">{alert.days} days left</span>
                </div>
              </div>
              <button className="alert-action">
                {alert.type === 'overstock' ? 'Reduce' : 'Reorder'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Stock Depletion Velocity</h3>
            <select className="filter-select-small">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={depletionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Area type="monotone" dataKey="sku204" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
              <Area type="monotone" dataKey="sku156" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
              <Area type="monotone" dataKey="sku089" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">SKU Risk Probability</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={riskData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="sku" type="category" stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="risk" fill="#ef4444" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Auto-Reorder Timeline */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Auto-Reorder Timeline</h3>
          <span className="badge">{reorderTimeline.length} Active</span>
        </div>
        <div className="timeline-list">
          {reorderTimeline.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className={`timeline-status status-${item.status}`}>
                {item.status === 'in-transit' && <TrendingDown size={20} />}
                {item.status === 'confirmed' && <CheckCircle size={20} />}
                {item.status === 'pending' && <Clock size={20} />}
              </div>
              <div className="timeline-content">
                <h4>{item.product}</h4>
                <p>{item.ordered} units ordered</p>
              </div>
              <div className="timeline-arrival">
                <span className="arrival-label">Arriving</span>
                <span className="arrival-time">{item.arriving}</span>
              </div>
              <span className={`status-badge status-${item.status}`}>
                {item.status === 'in-transit' ? 'In Transit' : item.status === 'confirmed' ? 'Confirmed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Replenishment Panel */}
      <div className="card replenishment-panel">
        <div className="card-header">
          <h3 className="card-title">Auto-Replenishment Settings</h3>
        </div>
        <div className="settings-grid">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Auto-Replenishment Mode</h4>
              <p>Automatically reorder when stock reaches threshold</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <h4>Manual Override</h4>
              <p>Allow manual intervention for critical items</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <div className="setting-info">
              <h4>Supplier Integration</h4>
              <p>Direct API connection with suppliers</p>
            </div>
            <div className="integration-status">
              <span className="status-dot active"></span>
              <span className="status-text">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Inventory