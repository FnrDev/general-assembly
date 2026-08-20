const router = require('express').Router()
const verifyToken = require('../middleware/verifyToken')
const isAdmin = require('../middleware/isAdmin')
const adminController = require('../controllers/admin.controller')

router.get('/', verifyToken, isAdmin, adminController.listAllUsers)

router.post('/toggle/:userId', verifyToken, isAdmin, adminController.toggleAdmin)

module.exports = router