import app from './app.js'
import { ligarMongo } from './db.js'

try {
  await ligarMongo()
  const porta = process.env.PORT || 3000
  app.listen(porta, () => console.log(`API na porta ${porta}`))
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
}
