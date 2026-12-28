import test from 'node:test'
import assert from 'node:assert/strict'
import { ordenarProdutos, topProdutos } from './dashboard.js'

const produtos = [
  { produto: 'A', vendas: 10 },
  { produto: 'B', vendas: 30 },
  { produto: 'C', vendas: 20 },
]

test('ordenarProdutos ordena do maior para o menor', () => {
  const ordenado = ordenarProdutos(produtos)
  assert.deepEqual(
    ordenado.map((p) => p.produto),
    ['B', 'C', 'A'],
  )
})

test('ordenarProdutos não altera o array original', () => {
  const copia = [...produtos]
  ordenarProdutos(produtos)
  assert.deepEqual(produtos, copia)
})

test('topProdutos limita o resultado', () => {
  const top = topProdutos(produtos, 2)
  assert.equal(top.length, 2)
  assert.deepEqual(
    top.map((p) => p.produto),
    ['B', 'C'],
  )
})

test('topProdutos lida com lista vazia', () => {
  assert.deepEqual(topProdutos([], 5), [])
})
