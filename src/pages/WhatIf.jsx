import { useState } from 'react'
import { Play, RotateCcw, TrendingUp, TrendingDown, DollarSign, Eye, AlertTriangle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import './WhatIf.css'

const WhatIf = () => {
  const [simulation, setSimulation] = useState({
    product: 'SKU-101 - Lays Chips',
    action: 'price',
    priceChange: 0,
    shelfPosition: 'eye-level',
    promotion: false,
    remove: false
  })

  const [results, setResults] = useState(null)

  const products = [
    'SKU-101 - Lays Chips',
    'SKU-204 - Coca Cola',
    'SKU-156 - Maggi Noodles',
    'SKU-089 - Parle-G Biscuits',
    'SKU-312 - Amul Butter'
  ]

  const runSimulation = () => {
    // Simulate results based on inputs
    let revenueImpact = 0
    let visibilityChange = 0
    let demandShift = 0
    let riskChange = 0

    if (simulation.action === 'price') {
      revenueImpact = simulation.priceChange * 0.8
      demandShift = -simulation.priceChange * 0.5
      riskChange = simulation.priceChange > 0 ? 5 : -5
    } else if (simulation.action === 'position') {
      if (simulation.shelfPosition === 'eye-level') {
        visibilityChange = 35
        revenueImpact = 18
        demandShift = 22
      } else if (simulation.shelfPosition === 'middle') {
        visibilityChange = 10
        revenueImpact = 8
        demandShift = 12
      } else {
        visibilityChange = -20
        revenueImpact = -12
        demandShift = -15
      }
    } else if (simulation.action === 'promotion') {
      revenueImpact = 25
      demandShift = 40
      riskChange = -15
    } else if (simulation.action === 'remove') {
      revenueImpact = -100
      visibilityChange = -100
      demandShift = -100
      riskChange = 50
    }

    const comparisonData = [
      { metric: 'Revenue', current: 12450, simulated: 12450 + (12450 * revenueImpact / 100) },
      { metric: 'Demand', current: 245, simulated: 245 + (245 * demandShift / 100) },
      { metric: 'Visibility', current: 8.5, simulated: 8.5 + (8.5 * visibilityChange / 100) },
    ]

    setResults({
      revenueImpact,
      visibilityChange,
      demandShift,
      riskChange,
      comparisonData
    })
  }

  const resetSimulation = () => {
    setSimulation({
      product: 'SKU-101 - Lays Chips',
      action: 'price',
      priceChange: 0,
      shelfPosition: 'eye-level',
      promotion: false,
      remove: false
    })
    setResults(null)
  }

  return (
    <div className="whatif-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">What-If Simulator</h1>
          <p className="page-subtitle">Test scenarios before implementation</p>
        </div>
      </div>

      <div className="simulator-grid">
        {/* Control Panel */}
        <div className="card control-panel">
          <h3 className="card-title">Simulation Controls</h3>
          
          <div className="control-group">
            <label className="control-label">Select Product</label>
            <select 
              className="control-select"
              value={simulation.product}
              onChange={(e) => setSimulation({...simulation, product: e.target.value})}
            >
              {products.map((product, index) => (
                <option key={index} value={product}>{product}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label className="control-label">Action Type</label>
            <div className="action-buttons">
              <button 
                className={`action-btn ${simulation.action === 'price' ? 'active' : ''}`}
                onClick={() => setSimulation({...simulation, action: 'price'})}
              >
                <DollarSign size={18} />
                Change Price
              </button>
              <button 
                className={`action-btn ${simulation.action === 'position' ? 'active' : ''}`}
                onClick={() => setSimulation({...simulation, action: 'position'})}
              >
                <Eye size={18} />
                Change Position
              </button>
              <button 
                className={`action-btn ${simulation.action === 'promotion' ? 'active' : ''}`}
                onClick={() => setSimulation({...simulation, action: 'promotion'})}
              >
                <TrendingUp size={18} />
                Add Promotion
              </button>
              <button 
                className={`action-btn ${simulation.action === 'remove' ? 'active' : ''}`}
                onClick={() => setSimulation({...simulation, action: 'remove'})}
              >
                <AlertTriangle size={18} />
                Remove SKU
              </button>
            </div>
          </div>

          {simulation.action === 'price' && (
            <div className="control-group">
              <label className="control-label">Price Change (%)</label>
              <input 
                type="range" 
                min="-50" 
                max="50" 
                value={simulation.priceChange}
                onChange={(e) => setSimulation({...simulation, priceChange: parseInt(e.target.value)})}
                className="range-slider"
              />
              <div className="range-value">
                {simulation.priceChange > 0 ? '+' : ''}{simulation.priceChange}%
              </div>
            </div>
          )}

          {simulation.action === 'position' && (
            <div className="control-group">
              <label className="control-label">Shelf Position</label>
              <select 
                className="control-select"
                value={simulation.shelfPosition}
                onChange={(e) => setSimulation({...simulation, shelfPosition: e.target.value})}
              >
                <option value="eye-level">Eye Level (Best)</option>
                <option value="middle">Middle Shelf</option>
                <option value="bottom">Bottom Shelf</option>
              </select>
            </div>
          )}

          <div className="control-actions">
            <button className="run-btn" onClick={runSimulation}>
              <Play size={18} />
              Run Simulation
            </button>
            <button className="reset-btn" onClick={resetSimulation}>
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="card results-panel">
          <h3 className="card-title">Simulation Results</h3>
          
          {!results ? (
            <div className="empty-state">
              <Play size={48} className="empty-icon" />
              <p>Configure your simulation and click "Run Simulation" to see results</p>
            </div>
          ) : (
            <>
              <div className="impact-grid">
                <div className="impact-card">
                  <div className="impact-icon revenue">
                    <DollarSign size={24} />
                  </div>
                  <div className="impact-content">
                    <span className="impact-label">Revenue Impact</span>
                    <span className={`impact-value ${results.revenueImpact >= 0 ? 'positive' : 'negative'}`}>
                      {results.revenueImpact >= 0 ? '+' : ''}{results.revenueImpact.toFixed(1)}%
                    </span>
                  </div>
                  {results.revenueImpact >= 0 ? <TrendingUp className="trend-icon up" /> : <TrendingDown className="trend-icon down" />}
                </div>

                <div className="impact-card">
                  <div className="impact-icon visibility">
                    <Eye size={24} />
                  </div>
                  <div className="impact-content">
                    <span className="impact-label">Visibility Score</span>
                    <span className={`impact-value ${results.visibilityChange >= 0 ? 'positive' : 'negative'}`}>
                      {results.visibilityChange >= 0 ? '+' : ''}{results.visibilityChange.toFixed(1)}%
                    </span>
                  </div>
                  {results.visibilityChange >= 0 ? <TrendingUp className="trend-icon up" /> : <TrendingDown className="trend-icon down" />}
                </div>

                <div className="impact-card">
                  <div className="impact-icon demand">
                    <TrendingUp size={24} />
                  </div>
                  <div className="impact-content">
                    <span className="impact-label">Demand Shift</span>
                    <span className={`impact-value ${results.demandShift >= 0 ? 'positive' : 'negative'}`}>
                      {results.demandShift >= 0 ? '+' : ''}{results.demandShift.toFixed(1)}%
                    </span>
                  </div>
                  {results.demandShift >= 0 ? <TrendingUp className="trend-icon up" /> : <TrendingDown className="trend-icon down" />}
                </div>

                <div className="impact-card">
                  <div className="impact-icon risk">
                    <AlertTriangle size={24} />
                  </div>
                  <div className="impact-content">
                    <span className="impact-label">Risk Change</span>
                    <span className={`impact-value ${results.riskChange <= 0 ? 'positive' : 'negative'}`}>
                      {results.riskChange >= 0 ? '+' : ''}{results.riskChange.toFixed(1)}%
                    </span>
                  </div>
                  {results.riskChange <= 0 ? <TrendingUp className="trend-icon up" /> : <TrendingDown className="trend-icon down" />}
                </div>
              </div>

              <div className="comparison-chart">
                <h4 className="chart-title">Current vs Simulated</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={results.comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="metric" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="current" fill="#94a3b8" name="Current" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="simulated" fill="#3b82f6" name="Simulated" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="recommendation-banner">
                <strong>AI Recommendation:</strong>
                {results.revenueImpact > 10 ? (
                  <span> This change is highly recommended. Expected positive impact on revenue and demand.</span>
                ) : results.revenueImpact > 0 ? (
                  <span> This change shows moderate improvement. Consider testing in a single store first.</span>
                ) : (
                  <span> This change may negatively impact performance. Not recommended without further analysis.</span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default WhatIf