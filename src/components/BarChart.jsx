import './BarChart.css'

const CHART_HEIGHT = 180
const BAR_WIDTH = 40

function BarChart({ data = [] }) {
  if (!data.length) {
    return <p className="loading">Sem dados para exibir.</p>
  }

  const max = Math.max(...data.map((d) => d.vendas ?? 0), 1)

  return (
    <div className="bar-chart">
      <svg viewBox="0 0 440 220" role="img" aria-label="Vendas por produto">
        {data.map((item, i) => {
          const vendas = item.vendas ?? 0
          const barHeight = (vendas / max) * CHART_HEIGHT
          const x = 40 + i * 78
          const y = CHART_HEIGHT - barHeight + 10
          return (
            <g key={item.produto} className="bar-group">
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
                {vendas}
              </text>
              <text
                x={x + BAR_WIDTH / 2}
                y={CHART_HEIGHT + 28}
                textAnchor="middle"
                fontSize="10"
                fill="var(--text)"
              >
                {item.produto}
              </text>
            </g>
          )
        })}
        <line
          x1="30"
          y1={CHART_HEIGHT + 10}
          x2="410"
          y2={CHART_HEIGHT + 10}
          stroke="var(--border)"
        />
      </svg>
    </div>
  )
}

export default BarChart
