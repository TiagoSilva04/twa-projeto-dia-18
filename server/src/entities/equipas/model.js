import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  nome: { type: String, trim: true, required: true, minlength: 2, maxlength: 100 },
}, { timestamps: true })

export default mongoose.model('Equipa', schema, 'equipas')
