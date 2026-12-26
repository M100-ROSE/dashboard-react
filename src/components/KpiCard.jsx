import React from 'react'
import './KpiCard.css'

function KpiCard({ title, value, change }) {
  return (
    <div className="kpi-card">
      <span className="kpi-card__title">{title}</span>
      <span className="kpi-card__value">{value}</span>
      {change && <span className="kpi-card__change">{change}</span>}
    </div>
  )
}

export default KpiCard
