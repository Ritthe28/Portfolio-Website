import mongoose from 'mongoose'

const loginAttemptSchema = new mongoose.Schema({
  _id: String,
  count: Number,
  expiresAt: { type: Date, required: true, expires: 0 },
})

export const LoginAttempt = mongoose.model('PortfolioLoginAttempt', loginAttemptSchema)
