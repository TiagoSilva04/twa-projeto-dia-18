import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'

const envFile = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(envFile)) process.loadEnvFile(envFile)

export function ligarMongo() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('Define MONGODB_URI no ficheiro server/.env.')
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
}
