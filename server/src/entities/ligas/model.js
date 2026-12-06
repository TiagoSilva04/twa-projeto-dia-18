import mongoose from 'mongoose'
import '../equipas/model.js'

const schema = new mongoose.Schema({
  idTheSportsDB: { type: String, trim: true, maxlength: 30 },
  nome: { type: String, trim: true, required: true, minlength: 2, maxlength: 100, unique: true },
  pais: { type: String, trim: true, maxlength: 80 },
  desporto: { type: String, trim: true, maxlength: 60 },
  temporada: { type: String, trim: true, maxlength: 30 },
  divisao: { type: String, trim: true, maxlength: 60 },
  equipaCampea: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipa', default: null },
  equipaCampeaNome: { type: String, trim: true, maxlength: 100 },
  descricao: { type: String, trim: true, maxlength: 2000 },
}, { timestamps: true })

export default mongoose.model('Liga', schema, 'ligas')
