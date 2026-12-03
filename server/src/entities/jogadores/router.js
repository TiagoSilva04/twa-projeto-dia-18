import { Router } from 'express'
import mongoose from 'mongoose'
import Equipa from '../equipas/model.js'
import Jogador from './model.js'

const router = Router()
const porPagina = 10

function naoEncontrado(res) {
  return res.status(404).json({ message: 'Jogador não encontrado.' })
}

router.param('id', async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return naoEncontrado(res)
  req.jogador = await Jogador.findById(id)
  if (!req.jogador) return naoEncontrado(res)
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
  const nome = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const filtro = nome ? { nome: { $regex: nome, $options: 'i' } } : {}
  const [items, total] = await Promise.all([
    Jogador.find(filtro).sort({ nome: 1, _id: 1 }).skip((page - 1) * porPagina)
      .limit(porPagina).populate('equipa', 'nome'),
    Jogador.countDocuments(filtro),
  ])
  res.json({ items, page, pages: Math.max(1, Math.ceil(total / porPagina)) })
})

router.get('/:id', async (req, res) => {
  res.json(await req.jogador.populate('equipa', 'nome'))
})

async function guardar(req, res, jogador, status) {
  const campos = { nome: [2, 100], posicao: [2, 60], nacionalidade: [2, 60], equipa: [2, 100] }
  const erros = {}
  const dados = {}
  for (const [campo, [min, max]] of Object.entries(campos)) {
    const valor = req.body?.[campo]
    if (typeof valor !== 'string' || valor.trim().length < min || valor.trim().length > max) {
      erros[campo] = `Introduz entre ${min} e ${max} caracteres.`
    } else {
      dados[campo] = valor.trim()
    }
  }
  if (Object.keys(erros).length) return res.status(400).json({ errors: erros })

  const equipa = await Equipa.findOne({ nome: dados.equipa }).collation({ locale: 'pt', strength: 2 })
  if (!equipa) return res.status(400).json({ errors: { equipa: 'Indica o nome de uma equipa existente.' } })

  jogador.set({ ...dados, equipa: equipa._id })
  await jogador.save()
  res.status(status).json(await jogador.populate('equipa', 'nome'))
}

router.post('/', (req, res) => guardar(req, res, new Jogador(), 201))
router.put('/:id', (req, res) => guardar(req, res, req.jogador, 200))
router.delete('/:id', async (req, res) => {
  await req.jogador.deleteOne()
  res.status(204).end()
})

export default router
