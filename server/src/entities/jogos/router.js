import { Router } from 'express'
import mongoose from 'mongoose'
import Equipa from '../equipas/model.js'
import Liga from '../ligas/model.js'
import Jogo from './model.js'

const router = Router()
const porPagina = 10
const estados = ['Agendado', 'Em curso', 'Terminado', 'Adiado', 'Cancelado']

function naoEncontrado(res) {
  return res.status(404).json({ message: 'Jogo não encontrado.' })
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
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) {
    return res.status(400).json({ errors: { page: 'Indica uma página entre 1 e 10000.' } })
  }
  if (typeof q !== 'string' || q.length > 100) {
    return res.status(400).json({ errors: { q: 'A pesquisa deve ter até 100 caracteres.' } })
  }

  const pesquisa = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const filtro = pesquisa ? {
    $or: [
      { nome: { $regex: pesquisa, $options: 'i' } },
      { modalidade: { $regex: pesquisa, $options: 'i' } },
      { estado: { $regex: pesquisa, $options: 'i' } },
      { local: { $regex: pesquisa, $options: 'i' } },
    ],
  } : {}

  if (pesquisa) {
    const [equipas, ligas] = await Promise.all([
      Equipa.find({ nome: { $regex: pesquisa, $options: 'i' } }).select('_id'),
      Liga.find({ nome: { $regex: pesquisa, $options: 'i' } }).select('_id'),
    ])
    if (equipas.length) filtro.$or.push(
      { equipaCasa: { $in: equipas.map(e => e._id) } },
      { equipaFora: { $in: equipas.map(e => e._id) } },
    )
    if (ligas.length) filtro.$or.push({ liga: { $in: ligas.map(l => l._id) } })
  }

  const [items, total] = await Promise.all([
    Jogo.find(filtro).sort({ dataJogo: 1, _id: 1 }).skip((page - 1) * porPagina)
      .limit(porPagina)
      .populate('equipaCasa', 'nome')
      .populate('equipaFora', 'nome')
      .populate('liga', 'nome'),
    Jogo.countDocuments(filtro),
  ])
  res.json({ items, page, pages: Math.max(1, Math.ceil(total / porPagina)) })
})

router.get('/:id', async (req, res) => {
  res.json(await req.jogo
    .populate('equipaCasa', 'nome')
    .populate('equipaFora', 'nome')
    .populate('liga', 'nome'))
})

async function guardar(req, res, jogo, status) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ errors: { body: 'Envia um objeto JSON com os dados do jogo.' } })
  }

  const texto = {
    nome: [3, 150], modalidade: [2, 60], estado: [2, 20],
    equipaCasa: [2, 100], equipaFora: [2, 100], liga: [0, 100],
    hora: [0, 5], local: [0, 120], descricao: [0, 2000], idTheSportsDB: [0, 30],
  }
  const dados = {}
  const errors = {}

  for (const [campo, [min, max]] of Object.entries(texto)) {
    if (req.body[campo] === undefined) continue
    if (typeof req.body[campo] !== 'string') {
      errors[campo] = 'Este campo tem de ser texto.'
      continue
    }
    const valor = req.body[campo].trim()
    if (valor.length < min || valor.length > max) {
      errors[campo] = min ? `Introduz entre ${min} e ${max} caracteres.` : `Introduz no máximo ${max} caracteres.`
      continue
    }
    dados[campo] = valor
  }

  if (!Object.hasOwn(req.body, 'nome')) errors.nome = 'O nome do jogo é obrigatório.'
  if (!Object.hasOwn(req.body, 'modalidade')) errors.modalidade = 'A modalidade é obrigatória.'
  if (!Object.hasOwn(req.body, 'dataJogo') || typeof req.body.dataJogo !== 'string' || Number.isNaN(Date.parse(req.body.dataJogo))) {
    errors.dataJogo = 'Indica uma data válida.'
  } else {
    dados.dataJogo = new Date(req.body.dataJogo)
  }
  if (dados.estado && !estados.includes(dados.estado)) errors.estado = 'Escolhe um estado válido.'
  if (dados.hora && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(dados.hora)) errors.hora = 'A hora deve estar no formato HH:MM.'

  for (const campo of ['resultadoCasa', 'resultadoFora']) {
    if (req.body[campo] === undefined || req.body[campo] === '' || req.body[campo] === null) {
      dados[campo] = undefined
      continue
    }
    const valor = Number(req.body[campo])
    if (!Number.isInteger(valor) || valor < 0 || valor > 99) errors[campo] = 'Indica um resultado inteiro entre 0 e 99.'
    else dados[campo] = valor
  }

  if (typeof dados.equipaCasa !== 'string' || !dados.equipaCasa) errors.equipaCasa = 'Indica a equipa da casa.'
  if (typeof dados.equipaFora !== 'string' || !dados.equipaFora) errors.equipaFora = 'Indica a equipa visitante.'
  if (dados.equipaCasa && dados.equipaFora && dados.equipaCasa.toLocaleLowerCase() === dados.equipaFora.toLocaleLowerCase()) {
    errors.equipaFora = 'As duas equipas têm de ser diferentes.'
  }
  if (Object.keys(errors).length) return res.status(400).json({ errors })

  const [equipaCasa, equipaFora] = await Promise.all([
    Equipa.findOne({ nome: dados.equipaCasa }).collation({ locale: 'pt', strength: 2 }),
    Equipa.findOne({ nome: dados.equipaFora }).collation({ locale: 'pt', strength: 2 }),
  ])
  if (!equipaCasa) errors.equipaCasa = 'Indica o nome de uma equipa existente.'
  if (!equipaFora) errors.equipaFora = 'Indica o nome de uma equipa existente.'

  let liga = null
  if (dados.liga) {
    liga = await Liga.findOne({ nome: dados.liga }).collation({ locale: 'pt', strength: 2 })
    if (!liga) errors.liga = 'Indica o nome de uma liga existente.'
  }
  if (Object.keys(errors).length) return res.status(400).json({ errors })

  dados.equipaCasa = equipaCasa._id
  dados.equipaFora = equipaFora._id
  dados.liga = liga?._id || null
  jogo.set(dados)
  await jogo.save()
  res.status(status).json(await jogo
    .populate('equipaCasa', 'nome')
    .populate('equipaFora', 'nome')
    .populate('liga', 'nome'))
}

router.post('/', (req, res) => guardar(req, res, new Jogo(), 201))
router.put('/:id', (req, res) => guardar(req, res, req.jogo, 200))
router.delete('/:id', async (req, res) => {
  await req.jogo.deleteOne()
  res.status(204).end()
})

export default router
