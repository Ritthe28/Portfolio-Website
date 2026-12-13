import mongoose from 'mongoose'
import { starterEntries } from './portfolio.js'
import { Entry } from '../models/Entry.js'

let connection
let starterImport

export function connectDatabase() {
  if (!connection) {
    console.info('Connecting to MongoDB')
    connection = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
    }).then((database) => {
      console.info('Connected to MongoDB')
      return database
    }).catch((error) => {
      connection = undefined
      throw error
    })
  }
  return connection
}

export async function prepareEntries() {
  await connectDatabase()
  // Keep each starter ID after deletion so a new function instance cannot reimport it.
  starterImport ??= Entry.bulkWrite(starterEntries.map(({ id, ...fields }, index) => ({
    updateOne: {
      filter: { _id: new mongoose.Types.ObjectId(id) },
      update: { $setOnInsert: { ...fields, createdAt: new Date(starterEntries.length - index) } },
      upsert: true,
      timestamps: false,
    },
  }))).catch((error) => {
    starterImport = undefined
    throw error
  })
  await starterImport
}
