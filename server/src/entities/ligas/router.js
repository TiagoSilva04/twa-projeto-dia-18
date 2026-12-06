import { Router } from 'express'
import mongoose from 'mongoose'
import Equipa from '../equipas/model.js'
import Liga from './model.js'

const router = Router()
const porPagina = 10
const limites = { nome: [2, 100], pais: [0, 80], desporto: [0, 60], temporada: [0, 30], divisao: [0, 60], equipaCampea: [0, 100], descricao: [0, 2000], idTheSportsDB: [0, 30] }
function naoEncontrada(res) { return res.status(404).json({ message: 'Liga não encontrada.' }) }

router.param('id', async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return naoEncontrada(res)
  req.liga = await Liga.findById(id)
  if (!req.liga) return naoEncontrada(res)
  next()
})

router.get('/', async (req, res) => {
  const page = Number(req.query.page ?? 1); const q = req.query.q ?? ''
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) return res.status(400).json({ errors: { page: 'Indica uma página entre 1 e 10000.' } })
  if (typeof q !== 'string' || q.length > 100) return res.status(400).json({ errors: { q: 'A pesquisa deve ter até 100 caracteres.' } })
  const pesquisa = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const filtro = pesquisa ? { $or: ['nome', 'pais', 'desporto', 'temporada', 'divisao'].map(campo => ({ [campo]: { $regex: pesquisa, $options: 'i' } })) } : {}
  const [items, total] = await Promise.all([
    Liga.find(filtro).sort({ nome: 1, _id: 1 }).skip((page - 1) * porPagina).limit(porPagina).populate('equipaCampea', 'nome'),
    Liga.countDocuments(filtro),
  ])
  res.json({ items, page, pages: Math.max(1, Math.ceil(total / porPagina)) })
})
router.get('/:id', async (req, res) => res.json(await req.liga.populate('equipaCampea', 'nome')))

async function guardar(req, res, liga, status) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) return res.status(400).json({ errors: { body: 'Envia um objeto JSON com os dados da liga.' } })
  const dados = {}; const errors = {}
  for (const [campo, [min, max]] of Object.entries(limites)) {
    if (req.body[campo] === undefined) continue
    if (typeof req.body[campo] !== 'string') { errors[campo] = 'Este campo tem de ser texto.'; continue }
    const valor = req.body[campo].trim()
    if (valor.length < min || valor.length > max) { errors[campo] = min ? `Introduz entre ${min} e ${max} caracteres.` : `Introduz no máximo ${max} caracteres.`; continue }
    dados[campo] = valor
  }
  if (!Object.hasOwn(req.body, 'nome')) errors.nome = 'O nome da liga é obrigatório.'
  if (Object.keys(errors).length) return res.status(400).json({ errors })

  if (Object.hasOwn(dados, 'equipaCampea')) {
    if (!dados.equipaCampea) { dados.equipaCampea = null; dados.equipaCampeaNome = '' }
    else {
      const equipa = await Equipa.findOne({ nome: dados.equipaCampea }).collation({ locale: 'pt', strength: 2 })
      if (!equipa) return res.status(400).json({ errors: { equipaCampea: 'Indica o nome de uma equipa existente.' } })
      dados.equipaCampea = equipa._id
      dados.equipaCampeaNome = equipa.nome
    }
  }
  liga.set(dados); await liga.save()
  res.status(status).json(await liga.populate('equipaCampea', 'nome'))
}
router.post('/', (req, res) => guardar(req, res, new Liga(), 201))
router.put('/:id', (req, res) => guardar(req, res, req.liga, 200))
router.delete('/:id', async (req, res) => { await req.liga.deleteOne(); res.status(204).end() })

export default router
