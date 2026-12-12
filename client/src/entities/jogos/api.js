const base = '/api/jogos'

export async function list(page = 1, q = '') {
  const params = new URLSearchParams({ page, q })
  const res = await fetch(base + '?' + params)
  if (!res.ok) throw new Error(`HTTP ${res.status} — não foi possível carregar os jogos.`)
  return res.json()
}

export async function get(id) {
  const res = await fetch(base + '/' + encodeURIComponent(id))
  if (!res.ok) throw new Error(`HTTP ${res.status} — não foi possível carregar o jogo.`)
  return res.json()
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
    const err = new Error(body.message || 'Não foi possível guardar o jogo.')
    err.campos = body.errors || {}
    err.status = res.status
    throw err
  }
  return body
}

export const create = dados => enviar('POST', null, dados)
export const update = (id, dados) => enviar('PUT', id, dados)
export const remove = id => enviar('DELETE', id)
