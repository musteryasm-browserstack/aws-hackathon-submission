import { Search, Filter, ArrowUpDown } from 'lucide-react'
import './ShelfIntelligence.css'

const ShelfIntelligence = () => {
  const shelfData = [
    { sku: 'SKU-101', product: 'Lays Chips', popularity: 'High', margin: '32%', visibility: 8.5, roi: 9.2, aiRank: 1, zone: 'Eye-Level' },
    { sku: 'SKU-204', product: 'Coca Cola', popularity: 'High', margin: '28%', visibility: 7.8, roi: 8.7, aiRank: 2, zone: 'Eye-Level' },
    { sku: 'SKU-156', product: 'Maggi Noodles', popularity: 'Medium', margin: '35%', visibility: 6.2, roi: 7.5, aiRank: 3, zone: 'Middle' },
    { sku: 'SKU-089', product: 'Parle-G Biscuits', popularity: 'High', margin: '25%', visibility: 5.8, roi: 6.9, aiRank: 4, zone: 'Bottom' },
    { sku: 'SKU-312', product: 'Amul Butter', popularity: 'Medium', margin: '30%', visibility: 7.1, roi: 7.8, aiRank: 5, zone: 'Eye-Level' },
  ]

  const heatmapData = [
    ['High', 'High', 'Med', 'Med', 'Low'],
    ['High', 'Med', 'Med', 'Low', 'Low'],
    ['Med', 'Med', 'Low', 'Low', 'Low'],
  ]

  const zones = ['Eye-Level', 'Middle', 'Bottom']

  return (
    <div className="shelf-intelligence-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Shelf Intelligence</h1>
          <p className="page-subtitle">AI-Powered Shelf Optimization</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search products or SKU..." />
        </div>
        <select className="filter-select">
          <option>All Stores</option>
          <option>Store A</option>
          <option>Store B</option>
        </select>
        <select className="filter-select">
          <option>All Categories</option>
          <option>Snacks</option>
          <option>Beverages</option>
          <option>Dairy</option>
        </select>
        <button className="filter-btn">
          <Filter size={18} />
          More Filters
        </button>
      </div>

      {/* Main Content */}
      <div className="intelligence-grid">
        {/* Shelf Performance Table */}
        <div className="card table-card">
          <div className="card-header">
            <h3 className="card-title">Shelf Performance</h3>
            <button className="sort-btn">
              <ArrowUpDown size={16} />
              Sort by ROI
            </button>
          </div>
          <div className="table-container">
            <table className="performance-table">
              <thead>
                <tr>
                  <th>AI Rank</th>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Popularity</th>
                  <th>Margin</th>
                  <th>Visibility</th>
                  <th>ROI</th>
                  <th>Zone</th>
                </tr>
              </thead>
              <tbody>
                {shelfData.map((item) => (
                  <tr key={item.sku}>
                    <td>
                      <span className={`rank-badge rank-${item.aiRank}`}>
                        #{item.aiRank}
                      </span>
                    </td>
                    <td className="sku-cell">{item.sku}</td>
                    <td className="product-cell">{item.product}</td>
                    <td>
                      <span className={`popularity-badge ${item.popularity.toLowerCase()}`}>
                        {item.popularity}
                      </span>
                    </td>
                    <td className="margin-cell">{item.margin}</td>
                    <td>
                      <div className="score-bar">
                        <div 
                          className="score-fill" 
                          style={{ width: `${item.visibility * 10}%` }}
                        />
                        <span className="score-text">{item.visibility}</span>
                      </div>
                    </td>
                    <td className="roi-cell">{item.roi}</td>
                    <td>
                      <span className={`zone-badge ${item.zone.toLowerCase().replace('-', '')}`}>
                        {item.zone}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shelf Heatmap */}
        <div className="card heatmap-card">
          <div className="card-header">
            <h3 className="card-title">Shelf Utilization Heatmap</h3>
          </div>
          <div className="heatmap-container">
            {heatmapData.map((row, rowIndex) => (
              <div key={rowIndex} className="heatmap-row">
                <div className="zone-label">{zones[rowIndex]}</div>
                {row.map((cell, cellIndex) => (
                  <div 
                    key={cellIndex} 
                    className={`heatmap-cell heat-${cell.toLowerCase()}`}
                  >
                    {cell}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="heatmap-legend">
            <span className="legend-item">
              <div className="legend-color heat-high"></div>
              High Traffic
            </span>
            <span className="legend-item">
              <div className="legend-color heat-med"></div>
              Moderate
            </span>
            <span className="legend-item">
              <div className="legend-color heat-low"></div>
              Low Traffic
            </span>
          </div>
        </div>

        {/* AI Placement Suggestions */}
        <div className="card suggestions-card">
          <div className="card-header">
            <h3 className="card-title">AI Placement Suggestions</h3>
            <span className="badge">4 Active</span>
          </div>
          <div className="suggestions-list">
            <div className="suggestion-item">
              <div className="suggestion-content">
                <h4>Move Chips SKU-23 to Middle Shelf</h4>
                <p>High-margin product with low visibility. Expected uplift: +18%</p>
                <div className="suggestion-meta">
                  <span className="confidence">92% Confidence</span>
                  <span className="impact">+18% Revenue</span>
                </div>
              </div>
              <button className="apply-btn-small">Apply</button>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-content">
                <h4>Swap Cold Drink A with B</h4>
                <p>Better cross-sell opportunity with snacks. Expected uplift: +12%</p>
                <div className="suggestion-meta">
                  <span className="confidence">85% Confidence</span>
                  <span className="impact">+12% Revenue</span>
                </div>
              </div>
              <button className="apply-btn-small">Apply</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShelfIntelligence
