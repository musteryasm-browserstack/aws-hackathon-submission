import { IndianRupee, TrendingUp, AlertTriangle, Package, RefreshCw, Target } from 'lucide-react'
import KPICard from '../components/KPICard'
import AIRecommendation from '../components/AIRecommendation'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './Overview.css'

const Overview = () => {
  // Sample data
  const revenueData = [
    { day: 'Mon', revenue: 12400 },
    { day: 'Tue', revenue: 13200 },
    { day: 'Wed', revenue: 11800 },
    { day: 'Thu', revenue: 14500 },
    { day: 'Fri', revenue: 15200 },
    { day: 'Sat', revenue: 16800 },
    { day: 'Sun', revenue: 14200 },
  ]

  const storeData = [
    { store: 'Store A', revenue: 45000 },
    { store: 'Store B', revenue: 38000 },
    { store: 'Store C', revenue: 42000 },
  ]

  const recommendations = [
    {
      type: 'optimize',
      title: "Move 'Product A' to Eye-Level",
      description: 'High-margin product currently in low-visibility zone. Moving to eye-level can increase sales.',
      confidence: 90,
      impact: 12
    },
    {
      type: 'warning',
      title: "SKU-204 Likely to Stock Out",
      description: 'Based on current velocity, this item will run out in 3 days. Consider auto-replenishment.',
      confidence: 80,
      impact: null
    },
    {
      type: 'inventory',
      title: "Reduce Inventory for 'Product B'",
      description: 'Overstock detected. Reduce by 15% to optimize shelf space and reduce holding costs.',
      confidence: 85,
      impact: 8
    }
  ]

  return (
    <div className="overview-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-subtitle">Executive Summary Dashboard</p>
        </div>
        <div className="header-actions">
          <select className="filter-select">
            <option>All Stores</option>
            <option>Store A</option>
            <option>Store B</option>
            <option>Store C</option>
          </select>
          <select className="filter-select">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <KPICard
          title="Revenue Per Shelf"
          value="₹12,450"
          icon={IndianRupee}
          color="blue"
          trend={{ direction: 'up', value: '+8.2%', label: 'vs last month' }}
        />
        <KPICard
          title="Sales Efficiency"
          value="78%"
          icon={TrendingUp}
          color="green"
          trend={{ direction: 'up', value: '+5.1%', label: 'vs last month' }}
        />
        <KPICard
          title="Stock-Out Rate"
          value="5.2%"
          icon={AlertTriangle}
          color="orange"
          trend={{ direction: 'down', value: '-2.3%', label: 'vs last month' }}
        />
        <KPICard
          title="Overstock Risk"
          value="18%"
          icon={Package}
          color="red"
          trend={{ direction: 'down', value: '-4.5%', label: 'vs last month' }}
        />
        <KPICard
          title="Auto Reorders Today"
          value="12"
          icon={RefreshCw}
          color="purple"
        />
        <KPICard
          title="Shelf ROI Score"
          value="8.4"
          icon={Target}
          color="cyan"
          trend={{ direction: 'up', value: '+0.6', label: 'vs last month' }}
        />
      </div>

      {/* Charts and AI Recommendations */}
      <div className="content-grid">
        <div className="chart-section">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Revenue Trend</h3>
              <div className="time-filters">
                <button className="time-btn active">7D</button>
                <button className="time-btn">30D</button>
                <button className="time-btn">90D</button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Store Comparison</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={storeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="store" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="ai-section">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">AI Recommendations</h3>
              <span className="badge">3 New</span>
            </div>
            <div className="recommendations-list">
              {recommendations.map((rec, index) => (
                <AIRecommendation
                  key={index}
                  {...rec}
                  onApply={() => console.log('Applied:', rec.title)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
