const authController = require('../controllers/auth.controller')
const verifyToken = require('../middlewares/verifyToken')
const router = require('express').Router()

router.post('/sign-up', authController.signUp)

router.post('/sign-in', authController.signIn)

router.get('/me', verifyToken, authController.verifyUser)

module.exports = router