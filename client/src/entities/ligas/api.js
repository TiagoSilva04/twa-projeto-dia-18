import { getJSON } from '../../api/getJSON.js'

const base = '/api/ligas'
const publicBase = 'https://www.thesportsdb.com/api/v1/json/123'

export function list(page = 1, q = '') {
  return getJSON(base + '?' + new URLSearchParams({ page, q }))
}
export function get(id) { return getJSON(base + '/' + encodeURIComponent(id)) }

async function enviar(method, id, dados) {
  const res = await fetch(id ? base + '/' + encodeURIComponent(id) : base, {
    method, headers: { 'Content-Type': 'application/json' },
    body: dados ? JSON.stringify(dados) : undefined,
  })
  if (res.status === 204) return
  const body = await res.json()
  if (!res.ok) {
    const err = new Error(body.message || 'Não foi possível guardar a liga.')
    err.campos = body.errors || {}
    err.status = res.status
    throw err
  }
  return body
}
export const create = dados => enviar('POST', null, dados)
export const update = (id, dados) => enviar('PUT', id, dados)
export const remove = id => enviar('DELETE', id)

// TheSportsDB: pesquisa pública de ligas por país e consulta de uma liga.
export async function listPublicas(pais = 'England') {
  const data = await getJSON(`${publicBase}/all_leagues.php?c=${encodeURIComponent(pais)}`)
  return data.leagues || []
}
export async function getPublica(id) {
  const data = await getJSON(`${publicBase}/lookupleague.php?id=${encodeURIComponent(id)}`)
  return data.leagues?.[0] || null
}
