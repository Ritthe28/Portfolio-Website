import mongoose from 'mongoose'
import { entryTypes } from '../config/portfolio.js'

const mediaSchema = new mongoose.Schema({
  kind: { type: String, enum: ['image', 'pdf'], required: true },
  url: { type: String, required: true },
  publicId: String,
}, { _id: false })

const entrySchema = new mongoose.Schema({
  type: { type: String, enum: Object.keys(entryTypes), required: true },
  title: { type: String, required: true, maxlength: 120 },
  organization: { type: String, default: '', maxlength: 120 },
  description: { type: String, default: '', maxlength: 2000 },
  date: { type: String, default: '' },
  link: { type: String, default: '', maxlength: 500 },
  media: { type: mediaSchema, default: null },
  deletedAt: { type: Date, default: null },
}, { timestamps: true, optimisticConcurrency: true })

export const Entry = mongoose.model('PortfolioEntry', entrySchema)
