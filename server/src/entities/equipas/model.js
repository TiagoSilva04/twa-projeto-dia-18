import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  idTheSportsDB: { type: String, trim: true, maxlength: 30 },
  nome: { type: String, trim: true, required: true, minlength: 2, maxlength: 100, unique: true },
  pais: { type: String, trim: true, maxlength: 80 },
  modalidade: { type: String, trim: true, maxlength: 60 },
  competicao: { type: String, trim: true, maxlength: 100 },
  anoFormacao: {
    type: Number,
    min: 1800,
    max: 2100,
    validate: { validator: value => value == null || Number.isInteger(value), message: 'Indica um ano inteiro entre 1800 e 2100.' },
  },
  estadio: { type: String, trim: true, maxlength: 120 },
  urlEmblema: {
    type: String,
    trim: true,
    maxlength: 500,
    validate: { validator: value => !value || /^https?:\/\//i.test(value), message: 'Indica um URL HTTP ou HTTPS válido.' },
  },
  descricao: { type: String, trim: true, maxlength: 2000 },
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })

// Jogador.equipa continua a ser a referência persistida. Esta relação inversa
// permite mostrar os jogadores da equipa sem guardar a mesma referência duas vezes.
schema.virtual('jogadores', {
  ref: 'Jogador',
  localField: '_id',
  foreignField: 'equipa',
  justOne: false,
})

export default mongoose.model('Equipa', schema, 'equipas')
