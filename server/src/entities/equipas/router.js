import { Router } from 'express'
import mongoose from 'mongoose'
import Equipa from './model.js'
import Jogador from '../jogadores/model.js'

const router = Router()
const porPagina = 10
const limitesTexto = {
  nome: [2, 100],
  pais: [0, 80],
  modalidade: [0, 60],
  competicao: [0, 100],
  estadio: [0, 120],
  urlEmblema: [0, 500],
  descricao: [0, 2000],
  idTheSportsDB: [0, 30],
}

function naoEncontrada(res) {
  return res.status(404).json({ message: 'Equipa não encontrada.' })
}

function validarDados(body) {
  const dados = {}
  const errors = {}
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { dados, errors: { body: 'Envia um objeto JSON com os dados da equipa.' } }
  }

  for (const [campo, [min, max]] of Object.entries(limitesTexto)) {
    const valor = body[campo]
    if (valor === undefined) continue
    if (typeof valor !== 'string') {
      errors[campo] = 'Este campo tem de ser texto.'
      continue
    }
    const texto = valor.trim()
    if (texto.length < min || texto.length > max) {
      errors[campo] = min
        ? `Introduz entre ${min} e ${max} caracteres.`
        : `Introduz no máximo ${max} caracteres.`
      continue
    }
    if (campo === 'urlEmblema' && texto) {
      try {
        const url = new URL(texto)
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('protocolo')
      } catch {
        errors[campo] = 'Indica um URL HTTP ou HTTPS válido.'
        continue
      }
    }
    dados[campo] = texto
  }

  if (!Object.hasOwn(body, 'nome')) errors.nome = 'O nome da equipa é obrigatório.'

  if (Object.hasOwn(body, 'anoFormacao')) {
    const valor = body.anoFormacao
    if (valor === '' || valor === null || valor === undefined) {
      dados.anoFormacao = null
    } else {
      const ano = Number(valor)
      if (!Number.isInteger(ano) || ano < 1800 || ano > 2100) {
        errors.anoFormacao = 'Indica um ano inteiro entre 1800 e 2100.'
      } else {
        dados.anoFormacao = ano
      }
    }
  }

  return { dados, errors }
}

router.param('id', async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return naoEncontrada(res)
  req.equipa = await Equipa.findById(id)
  if (!req.equipa) return naoEncontrada(res)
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
  const filtro = pesquisa
    ? { $or: ['nome', 'pais', 'modalidade', 'competicao'].map(campo => ({ [campo]: { $regex: pesquisa, $options: 'i' } })) }
    : {}
  const [items, total] = await Promise.all([
    Equipa.find(filtro).sort({ nome: 1, _id: 1 }).skip((page - 1) * porPagina).limit(porPagina),
    Equipa.countDocuments(filtro),
  ])
  res.json({ items, page, pages: Math.max(1, Math.ceil(total / porPagina)) })
})

router.get('/:id', async (req, res) => {
  res.json(await req.equipa.populate({ path: 'jogadores', select: 'nome posicao nacionalidade' }))
})

router.post('/', async (req, res) => {
  const { dados, errors } = validarDados(req.body)
  if (Object.keys(errors).length) return res.status(400).json({ errors })
  const equipa = await new Equipa(dados).save()
  res.status(201).json(equipa)
})

router.put('/:id', async (req, res) => {
  const { dados, errors } = validarDados(req.body)
  if (Object.keys(errors).length) return res.status(400).json({ errors })
  req.equipa.set(dados)
  await req.equipa.save()
  res.json(req.equipa)
})

router.delete('/:id', async (req, res) => {
  const jogadores = await Jogador.countDocuments({ equipa: req.equipa._id })
  if (jogadores) {
    return res.status(409).json({ message: 'Não é possível apagar uma equipa que ainda tem jogadores.' })
  }
  await req.equipa.deleteOne()
  res.status(204).end()
})

export default router
