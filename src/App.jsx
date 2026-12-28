import { useEffect, useState } from 'react'
import KpiCard from './components/KpiCard.jsx'
import BarChart from './components/BarChart.jsx'
import ProdutoTable from './components/ProdutoTable.jsx'
import { formatarMoeda } from './utils/dashboard.js'
import './App.css'

const DATA_URL = `${import.meta.env.BASE_URL}data/dashboard.json`

function App() {
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let cancelado = false
    fetch(DATA_URL)
      .then((resposta) => {
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
        return resposta.json()
      })
      .then((json) => {
        if (!cancelado) setDados(json)
      })
      .catch((err) => {
        if (!cancelado) setErro(err.message)
      })
    return () => {
      cancelado = true
    }
  }, [])

  if (erro) {
    return (
      <div className="dashboard">
        <h1>Dashboard de Vendas</h1>
        <p>Erro ao carregar os dados: {erro}</p>
      </div>
    )
  }

  if (!dados) {
    return (
      <div className="dashboard">
        <h1>Dashboard de Vendas</h1>
        <p>Carregando dados...</p>
      </div>
    )
  }

  const { kpis = {}, produtos = [] } = dados

  return (
    <div className="dashboard">
      <h1>Dashboard de Vendas</h1>

      <div className="kpis">
        <KpiCard title="Total de Vendas" value={kpis.totalVendas ?? 0} />
        <KpiCard title="Receita Total" value={formatarMoeda(kpis.receitaTotal)} />
        <KpiCard title="Ticket Médio" value={formatarMoeda(kpis.ticketMedio)} />
      </div>

      <div className="charts-section">
        <div className="chart-panel">
          <h2>Vendas por Produto</h2>
          <BarChart data={produtos} />
        </div>
        <div className="table-panel">
          <h2>Top 5 Produtos</h2>
          <ProdutoTable data={produtos} />
        </div>
      </div>
    </div>
  )
}

export default App
