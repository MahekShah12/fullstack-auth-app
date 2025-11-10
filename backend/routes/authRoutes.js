import express from 'express'
import { signup, login, getDonations } from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)
router.get('/donations', protect, getDonations)

export default router
