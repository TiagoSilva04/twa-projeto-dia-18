import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { ligarMongo } from './db.js'
import Equipa from './entities/equipas/model.js'
import Jogador from './entities/jogadores/model.js'

try {
  await ligarMongo()
  const jogadores = JSON.parse(await readFile(new URL('../data/jogadores.json', import.meta.url), 'utf8'))
  for (const { equipa: nomeEquipa, ...dados } of jogadores) {
    const equipa = await Equipa.findOneAndUpdate(
      { nome: nomeEquipa }, { $setOnInsert: { nome: nomeEquipa } },
      { upsert: true, new: true, runValidators: true }
    )
    await Jogador.updateOne(
      { nome: dados.nome, equipa: equipa._id }, { $setOnInsert: { ...dados, equipa: equipa._id } },
      { upsert: true, runValidators: true }
    )
  }
  console.log(`Seed concluído para ${jogadores.length} jogadores.`)
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
