import mongoose from 'mongoose'
import '../equipas/model.js'

const schema = new mongoose.Schema({
  nome: { type: String, trim: true, required: true, minlength: 2, maxlength: 100 },
  posicao: { type: String, trim: true, required: true, minlength: 2, maxlength: 60 },
  nacionalidade: { type: String, trim: true, required: true, minlength: 2, maxlength: 60 },
  equipa: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipa', required: true },
}, { timestamps: true })

export default mongoose.model('Jogador', schema, 'jogadores')
