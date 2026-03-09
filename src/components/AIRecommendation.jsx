import { Sparkles, TrendingUp, AlertTriangle, Package } from 'lucide-react'
import './AIRecommendation.css'

const AIRecommendation = ({ type, title, description, confidence, impact, onApply }) => {
  const icons = {
    optimize: TrendingUp,
    warning: AlertTriangle,
    inventory: Package,
    default: Sparkles
  }
  
  const Icon = icons[type] || icons.default

  return (
    <div className={`ai-recommendation ai-${type}`}>
      <div className="recommendation-header">
        <Icon className="recommendation-icon" size={20} />
        <div className="recommendation-content">
          <h4 className="recommendation-title">{title}</h4>
          <p className="recommendation-description">{description}</p>
        </div>
      </div>
      
      <div className="recommendation-footer">
        <div className="recommendation-metrics">
          <span className="metric">
            <strong>{confidence}%</strong> Confidence
          </span>
          {impact && (
            <span className="metric impact">
              <strong>+{impact}%</strong> Impact
            </span>
          )}
        </div>
        <button className="apply-btn" onClick={onApply}>
          Apply
        </button>
      </div>
    </div>
  )
}

export default AIRecommendation
