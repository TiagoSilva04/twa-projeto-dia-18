import express from 'express'
import equipasRouter from './entities/equipas/router.js'
import jogadoresRouter from './entities/jogadores/router.js'
import ligasRouter from './entities/ligas/router.js'
import jogosRouter from './entities/jogos/router.js'

const app = express()

app.use(express.json())
app.use('/api/equipas', equipasRouter)
app.use('/api/jogadores', jogadoresRouter)
app.use('/api/ligas', ligasRouter)
app.use('/api/jogos', jogosRouter)
app.use((req, res) => res.status(404).json({ message: 'Rota não encontrada.' }))

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(err.errors)
      .map(([campo, detalhe]) => [campo, detalhe.message]))
    return res.status(400).json({ errors })
  }
  if (err.code === 11000) {
    return res.status(400).json({ errors: { nome: 'Já existe um registo com esse nome.' } })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ errors: { body: 'O corpo do pedido tem de ser JSON válido.' } })
  }
  if (err.status === 413) {
    return res.status(413).json({ message: 'O pedido excede o tamanho permitido.' })
  }
  console.error(err)
  res.status(500).json({ message: 'Erro interno do servidor.' })
})

export default app
