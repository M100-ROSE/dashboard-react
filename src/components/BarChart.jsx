import React from 'react'
import './BarChart.css'

const DATA = [
  { product: 'Produto A', sales: 120 },
  { product: 'Produto B', sales: 95 },
  { product: 'Produto C', sales: 143 },
  { product: 'Produto D', sales: 78 },
  { product: 'Produto E', sales: 112 },
]

const MAX = Math.max(...DATA.map((d) => d.sales))
const CHART_HEIGHT = 180
const BAR_WIDTH = 36
const GAP = 48

function BarChart() {
  return (
    <div className="bar-chart">
      <svg viewBox="0 0 400 220" role="img" aria-label="Vendas por produto">
        {DATA.map((item, i) => {
          const barHeight = (item.sales / MAX) * CHART_HEIGHT
          const x = 30 + i * GAP + i * BAR_WIDTH
          const y = CHART_HEIGHT - barHeight + 10
          return (
            <g key={item.product} className="bar-group">
              <rect
                x={x}
                y={y}
                width={BAR_WIDTH}
                height={barHeight}
                rx={4}
                fill="var(--accent)"
              />
              <text
                x={x + BAR_WIDTH / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="11"
                fill="var(--text-h)"
              >
                {item.sales}
              </text>
              <text
                x={x + BAR_WIDTH / 2}
                y={CHART_HEIGHT + 28}
                textAnchor="middle"
                fontSize="11"
                fill="var(--text)"
              >
                {item.product}
              </text>
            </g>
          )
        })}
        <line x1="30" y1={CHART_HEIGHT + 10} x2="370" y2={CHART_HEIGHT + 10} stroke="var(--border)" />
      </svg>
    </div>
  )
}

export default BarChart
