import { getJSON } from '../../api/getJSON.js'

const base = '/api/equipas'

export function list(page = 1, q = '') {
  return getJSON(base + '?' + new URLSearchParams({ page, q }))
}

export function get(id) {
  return getJSON(base + '/' + encodeURIComponent(id))
}

async function enviar(method, id, dados) {
  const res = await fetch(id ? base + '/' + encodeURIComponent(id) : base, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: dados ? JSON.stringify(dados) : undefined,
  })
  if (res.status === 204) return
  const body = await res.json()
  if (!res.ok) {
    const err = new Error(body.message || 'Não foi possível guardar a equipa.')
    err.campos = body.errors || {}
    err.status = res.status
    throw err
  }
  return body
}

export const create = dados => enviar('POST', null, dados)
export const update = (id, dados) => enviar('PUT', id, dados)
export const remove = id => enviar('DELETE', id)
