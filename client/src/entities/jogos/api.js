import { getJSON } from '../../api/getJSON.js'

// TheSportsDB v1: chave pública gratuita 123 (a chave de teste 3 pode estar desativada).
const base = 'https://www.thesportsdb.com/api/v1/json/123'
const ligaPremierLeague = '4328'
const temporada = '2026-2027'
const locais = []

function normalizar(evento) {
  return {
    id: String(evento.idEvent),
    nome: evento.strEvent || 'Jogo sem título',
    data: evento.dateEvent || '',
    hora: evento.strTime || '',
    modalidade: evento.strSport || '',
    liga: evento.strLeague || '',
    temporada: evento.strSeason || '',
    equipaCasa: evento.strHomeTeam || '',
    equipaFora: evento.strAwayTeam || '',
    resultadoCasa: evento.intHomeScore,
    resultadoFora: evento.intAwayScore,
    local: evento.strVenue || '',
    estado: evento.strStatus || '',
    descricao: evento.strDescriptionEN || '',
    imagem: evento.strThumb || '',
    localCriado: false,
  }
}

export async function list(q = '') {
  // eventsseason.php: máximo de 15 eventos por pedido no plano gratuito.
  const data = await getJSON(`${base}/eventsseason.php?id=${ligaPremierLeague}&s=${temporada}`)
  const externos = (data.events || []).map(normalizar)
  const pesquisa = q.trim().toLocaleLowerCase()
  const filtrados = pesquisa
    ? externos.filter(j => [j.nome, j.equipaCasa, j.equipaFora, j.liga, j.local].join(' ').toLocaleLowerCase().includes(pesquisa))
    : externos
  return [...locais, ...filtrados]
}

export async function get(id) {
  const local = locais.find(j => j.id === String(id))
  if (local) return local

  // lookupevent.php devolve um evento por ID no plano gratuito.
  const data = await getJSON(`${base}/lookupevent.php?id=${encodeURIComponent(id)}`)
  const evento = data.events?.[0]
  if (!evento) throw new Error('Jogo não encontrado na TheSportsDB.')
  return normalizar(evento)
}

export function create(item) {
  const jogo = {
    ...item,
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    localCriado: true,
  }
  locais.unshift(jogo)
  return jogo
}
