import { Trophy, TrendingUp, TrendingDown, AlertTriangle, Store } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts'
import './StorePerformance.css'

const StorePerformance = () => {
  const storeData = [
    { 
      id: 1, 
      name: 'Store A - Downtown', 
      revenuePerShelf: 15200, 
      stockOut: 3.2, 
      roi: 9.2, 
      ranking: 1,
      trend: 'up',
      status: 'excellent'
    },
    { 
      id: 2, 
      name: 'Store B - Mall', 
      revenuePerShelf: 13800, 
      stockOut: 4.5, 
      roi: 8.5, 
      ranking: 2,
      trend: 'up',
      status: 'good'
    },
    { 
      id: 3, 
      name: 'Store C - Suburb', 
      revenuePerShelf: 11200, 
      stockOut: 6.8, 
      roi: 7.1, 
      ranking: 3,
      trend: 'down',
      status: 'warning'
    },
    { 
      id: 4, 
      name: 'Store D - Airport', 
      revenuePerShelf: 9800, 
      stockOut: 8.2, 
      roi: 6.2, 
      ranking: 4,
      trend: 'down',
      status: 'critical'
    },
  ]

  const comparisonData = [
    { store: 'Store A', revenue: 15200, roi: 9.2, efficiency: 85 },
    { store: 'Store B', revenue: 13800, roi: 8.5, efficiency: 78 },
    { store: 'Store C', revenue: 11200, roi: 7.1, efficiency: 65 },
    { store: 'Store D', revenue: 9800, roi: 6.2, efficiency: 58 },
  ]

  const radarData = [
    { metric: 'Revenue', storeA: 92, storeB: 85, storeC: 68, storeD: 55 },
    { metric: 'ROI', storeA: 95, storeB: 88, storeC: 72, storeD: 62 },
    { metric: 'Efficiency', storeA: 85, storeB: 78, storeC: 65, storeD: 58 },
    { metric: 'Stock Mgmt', storeA: 90, storeB: 82, storeC: 70, storeD: 60 },
    { metric: 'Customer Sat', storeA: 88, storeB: 85, storeC: 75, storeD: 65 },
  ]

  return (
    <div className="store-performance-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Store Performance</h1>
          <p className="page-subtitle">Multi-Store Comparison & Analytics</p>
        </div>
        <div className="header-actions">
          <select className="filter-select">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="card leaderboard-card">
        <div className="card-header">
          <h3 className="card-title">
            <Trophy size={20} />
            Store Leaderboard
          </h3>
        </div>
        <div className="leaderboard-list">
          {storeData.map((store) => (
            <div key={store.id} className={`leaderboard-item status-${store.status}`}>
              <div className="rank-badge">
                {store.ranking === 1 && <Trophy size={20} className="trophy-icon" />}
                <span className="rank-number">#{store.ranking}</span>
              </div>
              <div className="store-info">
                <div className="store-header">
                  <Store size={18} />
                  <h4>{store.name}</h4>
                  {store.trend === 'up' ? (
                    <TrendingUp size={16} className="trend-icon up" />
                  ) : (
                    <TrendingDown size={16} className="trend-icon down" />
                  )}
                </div>
                <div className="store-metrics">
                  <div className="metric">
                    <span className="metric-label">Revenue/Shelf</span>
                    <span className="metric-value">₹{store.revenuePerShelf.toLocaleString()}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Stock-out Rate</span>
                    <span className="metric-value">{store.stockOut}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">ROI Score</span>
                    <span className="metric-value">{store.roi}</span>
                  </div>
                </div>
              </div>
              <span className={`status-badge badge-${store.status}`}>
                {store.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="charts-section">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Revenue & ROI Comparison</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="store" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue/Shelf" radius={[8, 8, 0, 0]} />
              <Bar dataKey="roi" fill="#8b5cf6" name="ROI Score" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Performance Radar</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="metric" stroke="#64748b" />
              <PolarRadiusAxis stroke="#94a3b8" />
              <Radar name="Store A" dataKey="storeA" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Radar name="Store B" dataKey="storeB" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              <Radar name="Store C" dataKey="storeC" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Underperforming Stores Alert */}
      <div className="card alert-card">
        <div className="card-header">
          <h3 className="card-title">
            <AlertTriangle size={20} />
            Underperforming Stores
          </h3>
        </div>
        <div className="alerts-list">
          <div className="alert-item">
            <AlertTriangle className="alert-icon" />
            <div className="alert-content">
              <h4>Store D - Airport</h4>
              <p>Revenue down 15% this month. High stock-out rate (8.2%). Immediate attention required.</p>
            </div>
            <button className="action-btn-small">View Details</button>
          </div>
          <div className="alert-item">
            <AlertTriangle className="alert-icon warning" />
            <div className="alert-content">
              <h4>Store C - Suburb</h4>
              <p>ROI declining. Stock-out rate above target (6.8%). Consider inventory optimization.</p>
            </div>
            <button className="action-btn-small">View Details</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StorePerformance