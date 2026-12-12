import mongoose from 'mongoose'
import '../equipas/model.js'
import '../ligas/model.js'

const schema = new mongoose.Schema({
  idTheSportsDB: { type: String, trim: true, maxlength: 30 },
  nome: { type: String, trim: true, required: true, minlength: 3, maxlength: 150 },
  dataJogo: { type: Date, required: true },
  hora: { type: String, trim: true, match: /^(?:[01]\d|2[0-3]):[0-5]\d$/ },
  modalidade: { type: String, trim: true, required: true, minlength: 2, maxlength: 60 },
  estado: { type: String, enum: ['Agendado', 'Em curso', 'Terminado', 'Adiado', 'Cancelado'], default: 'Agendado' },
  resultadoCasa: { type: Number, min: 0, max: 99, validate: Number.isInteger },
  resultadoVisitante: { type: Number, min: 0, max: 99, validate: Number.isInteger },
  equipaCasa: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipa', required: true },
  equipaVisitante: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipa', required: true },
  liga: { type: mongoose.Schema.Types.ObjectId, ref: 'Liga', default: null },
  local: { type: String, trim: true, maxlength: 120 },
  descricao: { type: String, trim: true, maxlength: 2000 },
}, { timestamps: true })

schema.pre('validate', function () {
  if (this.equipaCasa && this.equipaVisitante && this.equipaCasa.equals(this.equipaVisitante)) {
    this.invalidate('equipaVisitante', 'As equipas têm de ser diferentes.')
  }
})

schema.index({ nome: 1 }, { unique: true })

export default mongoose.model('Jogo', schema, 'jogos')
