import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { ligarMongo } from './db.js'
import Equipa from './entities/equipas/model.js'
import Jogador from './entities/jogadores/model.js'
import Liga from './entities/ligas/model.js'
import Jogo from './entities/jogos/model.js'

try {
  await ligarMongo()
  const equipas = JSON.parse(await readFile(new URL('../data/equipas.json', import.meta.url), 'utf8'))
  const jogadores = JSON.parse(await readFile(new URL('../data/jogadores.json', import.meta.url), 'utf8'))
  const ligas = JSON.parse(await readFile(new URL('../data/ligas.json', import.meta.url), 'utf8'))
  const jogos = JSON.parse(await readFile(new URL('../data/jogos.json', import.meta.url), 'utf8'))

  for (const dados of equipas) {
    await Equipa.updateOne(
      { nome: dados.nome }, { $setOnInsert: dados },
      { upsert: true, runValidators: true }
    )
  }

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
  for (const dados of ligas) {
    await Liga.updateOne({ nome: dados.nome }, { $setOnInsert: dados }, { upsert: true, runValidators: true })
  }
  for (const { equipaCasa: nomeCasa, equipaFora: nomeFora, liga: nomeLiga, ...dados } of jogos) {
    const [equipaCasa, equipaFora] = await Promise.all([
      Equipa.findOne({ nome: nomeCasa }),
      Equipa.findOne({ nome: nomeFora }),
    ])
    const liga = nomeLiga ? await Liga.findOne({ nome: nomeLiga }) : null
    if (!equipaCasa || !equipaFora || (nomeLiga && !liga)) {
      throw new Error('Não foi possível resolver as relações do jogo: ' + dados.nome)
    }
    await Jogo.updateOne(
      { nome: dados.nome },
      { $setOnInsert: { ...dados, equipaCasa: equipaCasa._id, equipaFora: equipaFora._id, liga: liga?._id || null } },
      { upsert: true, runValidators: true }
    )
  }
  console.log('Seed concluído para ' + equipas.length + ' equipas, ' + jogadores.length + ' jogadores, ' + ligas.length + ' ligas e ' + jogos.length + ' jogos.')
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
