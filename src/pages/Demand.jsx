import { TrendingUp, Calendar, Cloud, Sun, CloudRain, Sparkles } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import './Demand.css'

const Demand = () => {
  const forecastData = [
    { date: 'Jan 1', actual: 12400, predicted: 12200 },
    { date: 'Jan 2', actual: 13200, predicted: 13100 },
    { date: 'Jan 3', actual: 11800, predicted: 12000 },
    { date: 'Jan 4', actual: 14500, predicted: 14300 },
    { date: 'Jan 5', actual: 15200, predicted: 15400 },
    { date: 'Jan 6', actual: null, predicted: 16200 },
    { date: 'Jan 7', actual: null, predicted: 15800 },
    { date: 'Jan 8', actual: null, predicted: 17100 },
  ]

  const seasonalEvents = [
    { month: 'Jan', event: 'New Year', impact: '+15%', color: '#3b82f6' },
    { month: 'Feb', event: 'Valentine', impact: '+22%', color: '#ec4899' },
    { month: 'Mar', event: 'Holi', impact: '+28%', color: '#8b5cf6' },
    { month: 'Apr', event: 'Summer Start', impact: '+18%', color: '#f59e0b' },
    { month: 'Oct', event: 'Diwali', impact: '+45%', color: '#f59e0b' },
    { month: 'Dec', event: 'Christmas', impact: '+35%', color: '#10b981' },
  ]

  const insights = [
    {
      icon: Calendar,
      title: 'Diwali Season Impact',
      description: 'Snacks demand increases by 34% during Diwali week',
      impact: '+34%',
      category: 'Snacks',
      color: '#f59e0b'
    },
    {
      icon: Sun,
      title: 'Summer Beverage Surge',
      description: 'Cold drinks see 22% higher sales in summer months',
      impact: '+22%',
      category: 'Beverages',
      color: '#ef4444'
    },
    {
      icon: CloudRain,
      title: 'Monsoon Footfall Drop',
      description: 'Overall store footfall decreases by 8% during heavy rains',
      impact: '-8%',
      category: 'All Categories',
      color: '#3b82f6'
    },
    {
      icon: Sparkles,
      title: 'Weekend Peak Hours',
      description: 'Saturday evening shows 40% higher traffic than weekdays',
      impact: '+40%',
      category: 'All Categories',
      color: '#8b5cf6'
    }
  ]

  const externalFactors = [
    { factor: 'Weather', current: 'Sunny', impact: 'Positive', score: 85 },
    { factor: 'Festival', current: 'Upcoming Holi', impact: 'High Positive', score: 95 },
    { factor: 'Competition', current: 'New store nearby', impact: 'Negative', score: 40 },
    { factor: 'Economic', current: 'Stable', impact: 'Neutral', score: 70 },
  ]

  return (
    <div className="demand-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Demand & Forecasting</h1>
          <p className="page-subtitle">AI-Powered Demand Prediction</p>
        </div>
        <div className="header-actions">
          <select className="filter-select">
            <option>All Categories</option>
            <option>Snacks</option>
            <option>Beverages</option>
            <option>Dairy</option>
          </select>
          <select className="filter-select">
            <option>Next 7 Days</option>
            <option>Next 30 Days</option>
            <option>Next 90 Days</option>
          </select>
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="card forecast-card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Demand Forecast</h3>
            <p className="card-subtitle">Powered by Prophet & LSTM Models</p>
          </div>
          <div className="model-badges">
            <span className="model-badge">Time Series</span>
            <span className="model-badge">Seasonality</span>
            <span className="model-badge">Event Trends</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              name="Actual Sales"
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ fill: '#8b5cf6', r: 5 }}
              name="Predicted Sales"
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="forecast-accuracy">
          <div className="accuracy-item">
            <span className="accuracy-label">Model Accuracy</span>
            <span className="accuracy-value">94.2%</span>
          </div>
          <div className="accuracy-item">
            <span className="accuracy-label">Confidence Interval</span>
            <span className="accuracy-value">±5%</span>
          </div>
          <div className="accuracy-item">
            <span className="accuracy-label">Next Week Trend</span>
            <span className="accuracy-value trend-up">↑ 12%</span>
          </div>
        </div>
      </div>

      {/* Seasonal Impact Calendar */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Seasonal Impact Calendar</h3>
        </div>
        <div className="seasonal-grid">
          {seasonalEvents.map((event, index) => (
            <div key={index} className="seasonal-card" style={{ borderLeftColor: event.color }}>
              <div className="seasonal-month">{event.month}</div>
              <div className="seasonal-event">{event.event}</div>
              <div className="seasonal-impact" style={{ color: event.color }}>
                {event.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights Cards */}
      <div className="insights-section">
        <h3 className="section-title">AI-Generated Insights</h3>
        <div className="insights-grid">
          {insights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div key={index} className="insight-card">
                <div className="insight-icon" style={{ background: `${insight.color}20`, color: insight.color }}>
                  <Icon size={24} />
                </div>
                <div className="insight-content">
                  <h4 className="insight-title">{insight.title}</h4>
                  <p className="insight-description">{insight.description}</p>
                  <div className="insight-footer">
                    <span className="insight-category">{insight.category}</span>
                    <span className="insight-impact" style={{ color: insight.color }}>
                      {insight.impact}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* External Factors */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">External Factors Impact</h3>
          <span className="badge">Real-time Analysis</span>
        </div>
        <div className="factors-list">
          {externalFactors.map((factor, index) => (
            <div key={index} className="factor-item">
              <div className="factor-info">
                <h4 className="factor-name">{factor.factor}</h4>
                <p className="factor-current">{factor.current}</p>
              </div>
              <div className="factor-impact">
                <span className={`impact-label impact-${factor.impact.toLowerCase().replace(' ', '-')}`}>
                  {factor.impact}
                </span>
              </div>
              <div className="factor-score">
                <div className="score-bar-container">
                  <div 
                    className="score-bar-fill" 
                    style={{ 
                      width: `${factor.score}%`,
                      background: factor.score > 70 ? '#10b981' : factor.score > 50 ? '#f59e0b' : '#ef4444'
                    }}
                  />
                </div>
                <span className="score-value">{factor.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Demand