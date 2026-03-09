import { Box, Eye, DollarSign, Users, Upload } from 'lucide-react'
import './ARSimulator.css'

const ARSimulator = () => {
  const skuList = [
    { sku: 'SKU-101', name: 'Lays Chips', margin: '32%', color: '#3b82f6' },
    { sku: 'SKU-204', name: 'Coca Cola', margin: '28%', color: '#ef4444' },
    { sku: 'SKU-156', name: 'Maggi Noodles', margin: '35%', color: '#f59e0b' },
    { sku: 'SKU-089', name: 'Parle-G', margin: '25%', color: '#10b981' },
    { sku: 'SKU-312', name: 'Amul Butter', margin: '30%', color: '#8b5cf6' },
  ]

  return (
    <div className="ar-simulator-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">AR Shelf Simulator</h1>
          <p className="page-subtitle">Visual Drag & Drop Interface</p>
        </div>
        <button className="action-btn primary">
          <Upload size={18} />
          Deploy Layout
        </button>
      </div>

      <div className="ar-layout">

        {/* 3D SHELF VIEW */}
        <div className="card shelf-view">
          <div className="view-controls">
            <button className="view-btn active">3D View</button>
            <button className="view-btn">Top View</button>
            <button className="view-btn">Side View</button>
          </div>

          <div className="shelf-canvas">

            {/* HTML 3D Simulation Page */}
            <iframe
              src={`${import.meta.env.BASE_URL}shelf3d.html`}
              title="AR Shelf 3D Simulation"
              className="ar-iframe"
            />

            <div className="canvas-hint">
              <Box size={24} />
              <p>Drag products from the left panel to arrange them on the shelf</p>
            </div>

          </div>
        </div>

        <div className="ar-sections">

          {/* SKU LIST */}
          <div className="card sku-panel">
            <h3 className="card-title">Product SKUs</h3>
            <div className="sku-list">
              {skuList.map((item, index) => (
                <div key={index} className="sku-item" draggable>
                  <div className="sku-color" style={{ background: item.color }}></div>
                  <div className="sku-info">
                    <span className="sku-code">{item.sku}</span>
                    <span className="sku-name">{item.name}</span>
                  </div>
                  <span className="sku-margin">{item.margin}</span>
                </div>
              ))}
            </div>
            <button className="add-sku-btn">+ Add New SKU</button>
          </div>


          {/* METRICS PANEL */}
          <div className="card metrics-panel">
            <h3 className="card-title">Layout Metrics</h3>

            <div className="metrics-list">
              <div className="metric-item">
                <div className="metric-icon" style={{ background: '#dbeafe', color: '#2563eb' }}>
                  <Eye size={20} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Visibility Score</span>
                  <span className="metric-value">7.8</span>
                </div>
              </div>

              <div className="metric-item">
                <div className="metric-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
                  <DollarSign size={20} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Profit Impact</span>
                  <span className="metric-value">+12%</span>
                </div>
              </div>

              <div className="metric-item">
                <div className="metric-icon" style={{ background: '#fef3c7', color: '#ca8a04' }}>
                  <Users size={20} />
                </div>
                <div className="metric-content">
                  <span className="metric-label">Traffic Impact</span>
                  <span className="metric-value">High</span>
                </div>
              </div>
            </div>


            <div className="optimization-score">
              <h4>Layout Optimization</h4>

              <div className="score-circle">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" />

                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset="70"
                    transform="rotate(-90 50 50)"
                  />

                  <defs>
                    <linearGradient id="gradient">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="score-text">
                  <span className="score-number">75</span>
                  <span className="score-label">Score</span>
                </div>
              </div>
            </div>


            <div className="suggestions-box">
              <h4>AI Suggestions</h4>
              <ul>
                <li>Move high-margin items to eye level</li>
                <li>Group complementary products together</li>
                <li>Increase spacing for premium items</li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default ARSimulator