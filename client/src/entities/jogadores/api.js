import { getJSON } from '../../api/getJSON.js'

const base = 'https://www.thesportsdb.com/api/v1/json/123'
const locais = []

function jogador(player) {
  return {
    _id: player.idPlayer,
    nome: player.strPlayer,
    posicao: player.strPosition || '',
    nacionalidade: player.strNationality || '',
    equipa: { nome: player.strTeam || '' },
  }
}

export async function list(page, q) {
  const nome = q.trim() || 'Danny Welbeck'
  const dados = await getJSON(base + '/searchplayers.php?p=' + encodeURIComponent(nome))
  const filtrados = locais.filter(item => item.nome.toLowerCase().includes(q.trim().toLowerCase()))
  return { items: [...filtrados, ...(dados.player || []).map(jogador)], pages: 1 }
}

export async function get(id) {
  const local = locais.find(item => item._id === id)
  if (local) return local
  if (id.startsWith('local-')) throw new Error('O jogador local deixou de estar disponível.')
  const dados = await getJSON(base + '/lookupplayer.php?id=' + encodeURIComponent(id))
  if (!dados.players?.[0] && !dados.player?.[0]) throw new Error('Jogador não encontrado.')
  return jogador((dados.players || dados.player)[0])
}

export function create(item) {
  const local = { ...item, equipa: { nome: item.equipa }, _id: 'local-' + crypto.randomUUID(), local: true }
  locais.unshift(local)
  return local
}
