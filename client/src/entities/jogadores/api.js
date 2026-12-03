import { getJSON } from '../../api/getJSON.js'

const base = '/api/jogadores'

export function list(page, q) {
  return getJSON(base + '?' + new URLSearchParams({ page, q }))
}

export function get(id) {
  return getJSON(base + '/' + encodeURIComponent(id))
}

async function enviar(method, id, dados) {
  const url = id ? base + '/' + encodeURIComponent(id) : base
  const options = { method }
  if (dados) {
    options.headers = { 'Content-Type': 'application/json' }
    options.body = JSON.stringify(dados)
  }
  const res = await fetch(url, options)
  if (res.status === 204) return
  const body = await res.json()
  if (!res.ok) {
    const err = new Error(body.message || 'Não foi possível guardar os dados.')
    err.campos = body.errors || {}
    throw err
  }
  return body
}

export const create = dados => enviar('POST', null, dados)
export const update = (id, dados) => enviar('PUT', id, dados)
export const remove = id => enviar('DELETE', id)
