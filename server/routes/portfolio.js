import { Router } from 'express'
import multer from 'multer'
import { maxAttachmentSize } from '../config/portfolio.js'
import { getSession, login, logout, requireAdmin, requireAdminConfig } from '../controllers/authController.js'
import { createEntry, deleteEntry, listAdminEntries, listPublicEntries, updateEntry } from '../controllers/entriesController.js'
import { HttpError } from '../http.js'

const upload = multer({
  limits: { fileSize: maxAttachmentSize, files: 1, fields: 8, fieldSize: 8192, parts: 12 },
}).single('attachment')

export const portfolioRoutes = Router()
const adminRoutes = Router()

portfolioRoutes.get('/entries', listPublicEntries)
portfolioRoutes.use('/admin', adminRoutes)

adminRoutes.use((req, _res, next) => {
  if (!['GET', 'HEAD'].includes(req.method) && req.get('X-Portfolio-Admin') !== '1') {
    throw new HttpError(403, 'This request must come from the portfolio dashboard.')
  }
  next()
})
adminRoutes.use(requireAdminConfig)
adminRoutes.post('/login', login)
adminRoutes.use(requireAdmin)
adminRoutes.get('/session', getSession)
adminRoutes.post('/logout', logout)
adminRoutes.get('/entries', listAdminEntries)
adminRoutes.post('/entries', upload, createEntry)
adminRoutes.put('/entries/:id', upload, updateEntry)
adminRoutes.delete('/entries/:id', deleteEntry)
