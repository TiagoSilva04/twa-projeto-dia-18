import { Router } from 'express'
import mongoose from 'mongoose'
import Equipa from '../equipas/model.js'
import Liga from '../ligas/model.js'
import Jogo from './model.js'

const router = Router()
const porPagina = 10
const estados = ['Agendado', 'Em curso', 'Terminado', 'Adiado', 'Cancelado']
const populates = [
  { path: 'equipaCasa', select: 'nome idTheSportsDB estadio urlEmblema' },
  { path: 'equipaVisitante', select: 'nome idTheSportsDB estadio urlEmblema' },
  { path: 'liga', select: 'nome' },
]
function naoEncontrado(res) { return res.status(404).json({ message: 'Jogo não encontrado.' }) }
function escaparRegex(valor) { return valor.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&') }
function dataISOValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false
  const data = new Date(valor + 'T00:00:00.000Z')
  return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === valor
}
router.param('id', async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return naoEncontrado(res)
  req.jogo = await Jogo.findById(id)
  if (!req.jogo) return naoEncontrado(res)
  next()
})
router.get('/', async (req, res) => {
  const page = Number(req.query.page ?? 1)
  const q = req.query.q ?? ''
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) return res.status(400).json({ errors: { page: 'Indica uma página entre 1 e 10000.' } })
  if (typeof q !== 'string' || q.length > 100) return res.status(400).json({ errors: { q: 'A pesquisa deve ter até 100 caracteres.' } })
  const pesquisa = escaparRegex(q.trim())
  const filtro = pesquisa ? { $or: [
    { nome: { $regex: pesquisa, $options: 'i' } },
    { modalidade: { $regex: pesquisa, $options: 'i' } },
    { estado: { $regex: pesquisa, $options: 'i' } },
    { local: { $regex: pesquisa, $options: 'i' } },
  ] } : {}
  if (pesquisa) {
    const equipas = await Equipa.find({ nome: { $regex: pesquisa, $options: 'i' } }).select('_id')
    if (equipas.length) filtro.$or.push(
      { equipaCasa: { $in: equipas.map(e => e._id) } },
      { equipaVisitante: { $in: equipas.map(e => e._id) } },
    )
  }
  const [items, total] = await Promise.all([
    Jogo.find(filtro).sort({ dataJogo: 1, _id: 1 }).skip((page - 1) * porPagina).limit(porPagina).populate(populates),
    Jogo.countDocuments(filtro),
  ])
  res.json({ items, page, pages: Math.max(1, Math.ceil(total / porPagina)), total })
})
router.get('/:id', async (req, res) => res.json(await req.jogo.populate(populates)))
async function guardar(req, res, jogo, status) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) return res.status(400).json({ errors: { body: 'Envia um objeto JSON com os dados do jogo.' } })
  const body = req.body, dados = {}, errors = {}
  const textos = { nome: [3, 150], modalidade: [2, 60], estado: [2, 20], hora: [0, 5], local: [0, 120], descricao: [0, 2000], idTheSportsDB: [0, 30] }
  for (const [campo, [min, max]] of Object.entries(textos)) {
    if (body[campo] === undefined) continue
    if (typeof body[campo] !== 'string') { errors[campo] = 'Este campo tem de ser texto.'; continue }
    const valor = body[campo].trim()
    if (valor.length < min || valor.length > max) { errors[campo] = min ? 'Introduz entre ' + min + ' e ' + max + ' caracteres.' : 'Introduz no máximo ' + max + ' caracteres.'; continue }
    dados[campo] = valor
  }
  for (const campo of ['nome', 'modalidade']) if (!dados[campo]) errors[campo] = 'Campo obrigatório.'
  if (!dataISOValida(body.dataJogo)) errors.dataJogo = 'Indica uma data válida no formato AAAA-MM-DD.'
  else dados.dataJogo = new Date(body.dataJogo + 'T12:00:00.000Z')
  if (dados.estado && !estados.includes(dados.estado)) errors.estado = 'Escolhe um estado válido.'
  if (dados.hora && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(dados.hora)) errors.hora = 'A hora deve estar no formato HH:MM.'
  for (const campo of ['resultadoCasa', 'resultadoVisitante']) {
    if (body[campo] === undefined || body[campo] === '' || body[campo] === null) continue
    const valor = Number(body[campo])
    if (!Number.isInteger(valor) || valor < 0 || valor > 99) errors[campo] = 'Indica um resultado inteiro entre 0 e 99.'
    else dados[campo] = valor
  }
  for (const campo of ['equipaCasa', 'equipaVisitante']) if (typeof body[campo] !== 'string' || !body[campo].trim()) errors[campo] = 'Indica uma equipa existente pelo nome.'
  if (Object.keys(errors).length) return res.status(400).json({ errors })
  const [equipaCasa, equipaVisitante] = await Promise.all([
    Equipa.findOne({ nome: body.equipaCasa.trim() }).collation({ locale: 'pt', strength: 2 }),
    Equipa.findOne({ nome: body.equipaVisitante.trim() }).collation({ locale: 'pt', strength: 2 }),
  ])
  if (!equipaCasa) errors.equipaCasa = 'A equipa da casa não existe.'
  if (!equipaVisitante) errors.equipaVisitante = 'A equipa visitante não existe.'
  if (equipaCasa && equipaVisitante && equipaCasa.id === equipaVisitante.id) errors.equipaVisitante = 'As equipas têm de ser diferentes.'
  let liga = null
  if (body.liga) {
    if (typeof body.liga !== 'string') errors.liga = 'A liga tem de ser indicada pelo nome.'
    else {
      liga = await Liga.findOne({ nome: body.liga.trim() }).collation({ locale: 'pt', strength: 2 })
      if (!liga) errors.liga = 'A liga indicada não existe.'
    }
  }
  if (Object.keys(errors).length) return res.status(400).json({ errors })
  dados.equipaCasa = equipaCasa._id
  dados.equipaVisitante = equipaVisitante._id
  dados.liga = liga?._id ?? null
  jogo.set(dados)
  await jogo.save()
  res.status(status).json(await jogo.populate(populates))
}
router.post('/', (req, res) => guardar(req, res, new Jogo(), 201))
router.put('/:id', (req, res) => guardar(req, res, req.jogo, 200))
router.delete('/:id', async (req, res) => { await req.jogo.deleteOne(); res.status(204).end() })
export default router
