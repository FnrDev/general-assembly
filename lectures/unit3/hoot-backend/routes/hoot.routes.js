const router = require('express').Router()
const verifyToken = require("../middleware/verifyToken");
const hootController = require('../controllers/hoot.controller')

router.get('/', verifyToken, hootController.listHoot)
router.get('/:hootId', verifyToken, hootController.getHootById)
router.post('/', verifyToken, hootController.createHoot)
router.put('/:hootId', verifyToken, hootController.updateHoot)
router.delete('/:hootId', verifyToken, hootController.deleteHoot)

router.post('/:hootId/comments', verifyToken, hootController.createHootComment)
router.put('/:hootId/comments/:commentId', verifyToken, hootController.updateHootComment)
router.delete('/:hootId/comments/:commentId', verifyToken, hootController.deleteHootComment)

module.exports = router