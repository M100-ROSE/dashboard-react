# Dashboard de Vendas (React + Vite)

Dashboard simples em React que carrega KPIs e dados de produtos de um arquivo JSON (`public/data/dashboard.json`) em vez de valores fixos no código.

## Funcionalidades

- Cards de KPI: Total de Vendas, Receita Total e Ticket Médio
- Gráfico de barras de vendas por produto (SVG)
- Tabela com o Top 5 produtos por vendas
- Estados de carregamento e erro ao buscar os dados
- Dados carregados via `fetch` do JSON, facilitando trocar por uma API

## Como os dados são carregados

O arquivo `public/data/dashboard.json` tem o formato:

```json
{
  "kpis": { "totalVendas": 548, "receitaTotal": 87450.5, "ticketMedio": 159.58 },
  "produtos": [
    { "produto": "Produto A", "vendas": 120, "receita": 18000 }
  ]
}
```

O `App.jsx` faz `fetch` de `data/dashboard.json` (via `import.meta.env.BASE_URL`). Para usar uma API, basta alterar `DATA_URL` em `src/App.jsx` e manter o mesmo formato de resposta.

## Como rodar

```bash
npm install
npm run dev
```

Acesse o endereço exibido pelo Vite (normalmente http://localhost:5173).

## Build de produção

```bash
npm run build
npm run preview
```

## Testes e lint

```bash
npm test     # testes das funções de dados (node --test)
npm run lint # oxlint
```

## Estrutura

```
public/data/dashboard.json   # dados carregados pela aplicação
src/App.jsx                  # busca os dados e monta o dashboard
src/components/BarChart.jsx  # gráfico de barras (recebe props)
src/components/ProdutoTable.jsx # tabela top 5 (recebe props)
src/components/KpiCard.jsx   # card de KPI
src/utils/dashboard.js       # ordenação/filtro e formatação
src/utils/dashboard.test.js  # testes das funções
```
