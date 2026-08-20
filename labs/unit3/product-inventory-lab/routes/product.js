const Product = require('../models/Product')
const { Router } = require('express')
const mongoose = require('mongoose')
const { createProduct, getAllProduct, lowStockProducts, statistics, getProductById, updateProduct, deleteProduct } = require('../controllers/product.controller')

const router = Router()

function checkIfIdIsValid(req, res, next) {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ message: "No product matching id provided" })
    }
    next()
}

router.post('/create', createProduct)

router.get('/', getAllProduct)

router.get('/low-stock', lowStockProducts)

router.get('/statistics', statistics)

router.get('/:id', checkIfIdIsValid, getProductById)

router.put('/:id', checkIfIdIsValid, updateProduct)

router.delete('/:id', checkIfIdIsValid, deleteProduct)

module.exports = router
