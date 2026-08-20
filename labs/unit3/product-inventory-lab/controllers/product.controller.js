async function getAllProduct(req, res) {
    try {
        const products = await Product.find()
        return res.json(products)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

async function createProduct(req, res) {
    try {
        const {
            title,
            description,
            category,
            price,
            quantity
        } = req.body

        const createdProduct = await Product.create({
            title,
            description,
            category,
            price,
            quantity
        })

        return res.status(201).json(createdProduct)
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message })
        }
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

async function lowStockProducts(req, res) {
    try {
        const lowStockProducts = await Product.find({ quantity: { $lte: 3 } })
        return res.json(lowStockProducts)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message }) 
    }
}

async function statistics(req, res) {
    try {
        const products = await Product.find()
        return res.json({
            totalProducts: products.length,
            totalStock: products.reduce((product, currectProd) => currectProd.quantity + product, 0),
        })
    } catch (error) {
        onsole.log(error)
        res.status(500).json({ message: error.message })
    }
}

async function getProductById(req, res) {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({ message: "No product matching id provided" })
        }

        return res.json(product)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

async function updateProduct(req, res) {
    try {
        const {
            title,
            description,
            category,
            price,
            quantity
        } = req.body

        const updated = await Product.findByIdAndUpdate(req.params.id, {
            title,
            description,
            category,
            price,
            quantity
        }, { new: true, runValidators: true })

        if (!updated) {
            return res.status(404).json({ message: "No product matching id provided" })
        }

        return res.json(updated)
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message })
        }
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

async function deleteProduct(req, res) {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id)

        if (!deleted) {
            return res.status(404).json({ message: "No product matching id provided" })
        }

        return res.json(deleted)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    getAllProduct,
    createProduct,
    lowStockProducts,
    statistics,
    getProductById,
    updateProduct,
    deleteProduct
}