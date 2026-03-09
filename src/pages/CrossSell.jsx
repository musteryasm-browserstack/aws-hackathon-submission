import { ShoppingCart, TrendingUp, Lightbulb } from 'lucide-react'
import './CrossSell.css'

const CrossSell = () => {
  const associationRules = [
    { 
      ifBuys: 'Lays Chips', 
      recommend: 'Coca Cola', 
      liftScore: 3.2, 
      confidence: 85, 
      support: 42 
    },
    { 
      ifBuys: 'Bread', 
      recommend: 'Butter', 
      liftScore: 4.1, 
      confidence: 92, 
      support: 58 
    },
    { 
      ifBuys: 'Pasta', 
      recommend: 'Pasta Sauce', 
      liftScore: 5.8, 
      confidence: 88, 
      support: 35 
    },
    { 
      ifBuys: 'Coffee', 
      recommend: 'Milk', 
      liftScore: 3.7, 
      confidence: 78, 
      support: 48 
    },
    { 
      ifBuys: 'Maggi Noodles', 
      recommend: 'Ketchup', 
      liftScore: 2.9, 
      confidence: 72, 
      support: 38 
    },
  ]

  const comboSuggestions = [
    {
      title: 'Place Pasta near Sauce',
      description: 'High association detected. Customers buying pasta often look for sauce.',
      impact: '+18%',
      type: 'bundle',
      confidence: 88,
      currentPlacement: 'Aisle 3 & 5',
      suggestedPlacement: 'Adjacent shelves'
    },
    {
      title: 'Place Chips near Soda',
      description: 'Strong impulse buying pattern. Proximity increases combo sales.',
      impact: '+12%',
      type: 'impulse',
      confidence: 85,
      currentPlacement: 'Separate aisles',
      suggestedPlacement: 'Same aisle'
    },
    {
      title: 'Bread & Butter Bundle',
      description: 'Create a promotional bundle with high lift score.',
      impact: '+22%',
      type: 'bundle',
      confidence: 92,
      currentPlacement: 'Different sections',
      suggestedPlacement: 'Bundle display'
    },
    {
      title: 'Coffee & Milk Combo',
      description: 'Morning shoppers frequently buy both. Create combo offer.',
      impact: '+15%',
      type: 'combo',
      confidence: 78,
      currentPlacement: 'Separate sections',
      suggestedPlacement: 'Breakfast zone'
    },
  ]

  const topBundles = [
    { products: ['Chips', 'Soda', 'Dip'], frequency: 245, revenue: '₹18,450' },
    { products: ['Bread', 'Butter', 'Jam'], frequency: 198, revenue: '₹14,280' },
    { products: ['Pasta', 'Sauce', 'Cheese'], frequency: 156, revenue: '₹22,340' },
    { products: ['Tea', 'Milk', 'Sugar'], frequency: 312, revenue: '₹16,890' },
  ]

  return (
    <div className="cross-sell-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Cross-Sell & Product Insights</h1>
          <p className="page-subtitle">Powered by Apriori & FP-Growth Algorithms</p>
        </div>
        <div className="header-actions">
          <button className="action-btn secondary">Export Rules</button>
          <button className="action-btn primary">Generate Bundles</button>
        </div>
      </div>

      {/* Association Rules Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Association Rules</h3>
          <div className="table-filters">
            <select className="filter-select-small">
              <option>All Categories</option>
              <option>Snacks</option>
              <option>Beverages</option>
            </select>
            <select className="filter-select-small">
              <option>Sort by Lift Score</option>
              <option>Sort by Confidence</option>
              <option>Sort by Support</option>
            </select>
          </div>
        </div>
        <div className="table-container">
          <table className="association-table">
            <thead>
              <tr>
                <th>If Customer Buys</th>
                <th>Recommend</th>
                <th>Lift Score</th>
                <th>Confidence</th>
                <th>Support</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {associationRules.map((rule, index) => (
                <tr key={index}>
                  <td className="product-cell">
                    <ShoppingCart size={16} className="product-icon" />
                    {rule.ifBuys}
                  </td>
                  <td className="recommend-cell">{rule.recommend}</td>
                  <td>
                    <span className="lift-score">{rule.liftScore.toFixed(1)}</span>
                  </td>
                  <td>
                    <div className="metric-bar">
                      <div className="metric-fill" style={{ width: `${rule.confidence}%` }} />
                      <span className="metric-text">{rule.confidence}%</span>
                    </div>
                  </td>
                  <td>
                    <div className="metric-bar">
                      <div className="metric-fill support" style={{ width: `${rule.support}%` }} />
                      <span className="metric-text">{rule.support}%</span>
                    </div>
                  </td>
                  <td>
                    <button className="action-btn-small">Apply</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Combo Optimization Suggestions */}
      <div className="suggestions-section">
        <h3 className="section-title">
          <Lightbulb size={20} />
          Combo Optimization Suggestions
        </h3>
        <div className="combo-grid">
          {comboSuggestions.map((suggestion, index) => (
            <div key={index} className="combo-card">
              <div className="combo-header">
                <span className={`combo-type type-${suggestion.type}`}>
                  {suggestion.type}
                </span>
                <span className="combo-impact">{suggestion.impact}</span>
              </div>
              <h4 className="combo-title">{suggestion.title}</h4>
              <p className="combo-description">{suggestion.description}</p>
              <div className="combo-details">
                <div className="detail-row">
                  <span className="detail-label">Current:</span>
                  <span className="detail-value">{suggestion.currentPlacement}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Suggested:</span>
                  <span className="detail-value suggested">{suggestion.suggestedPlacement}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Confidence:</span>
                  <span className="detail-value">{suggestion.confidence}%</span>
                </div>
              </div>
              <button className="combo-apply-btn">
                <TrendingUp size={16} />
                Apply Suggestion
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Bundles */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Top Performing Bundles</h3>
          <span className="badge">Last 30 Days</span>
        </div>
        <div className="bundles-list">
          {topBundles.map((bundle, index) => (
            <div key={index} className="bundle-item">
              <div className="bundle-rank">#{index + 1}</div>
              <div className="bundle-products">
                {bundle.products.map((product, i) => (
                  <span key={i} className="product-tag">
                    {product}
                  </span>
                ))}
              </div>
              <div className="bundle-stats">
                <div className="stat-item">
                  <span className="stat-label">Frequency</span>
                  <span className="stat-value">{bundle.frequency}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Revenue</span>
                  <span className="stat-value revenue">{bundle.revenue}</span>
                </div>
              </div>
              <button className="bundle-action">Create Offer</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CrossSell