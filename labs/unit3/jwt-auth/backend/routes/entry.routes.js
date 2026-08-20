const router = require('express').Router()
const entryController = require('../controllers/entries.controller')
const verifyToken = require('../middleware/verifyToken')
const validateObjectId = require('../middleware/validateObjectId')

router.get('/', entryController.getPublicEntry)

router.get('/my-entries', verifyToken, entryController.myEntries)

router.post('/', verifyToken, entryController.createEntry)

router.delete('/:id', validateObjectId, verifyToken, entryController.deleteEntry)

module.exports = router