import './KPICard.css'

const KPICard = ({ title, value, icon: Icon, trend, color = 'blue' }) => {
  return (
    <div className={`kpi-card kpi-${color}`}>
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        {Icon && <Icon className="kpi-icon" size={24} />}
      </div>
      <div className="kpi-value">{value}</div>
      {trend && (
        <div className={`kpi-trend ${trend.direction}`}>
          <span>{trend.value}</span>
          <span className="trend-label">{trend.label}</span>
        </div>
      )}
    </div>
  )
}

export default KPICard
