const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const { authenticate, adminAuth } = require('../middleware/auth')

router.get('/', productController.getAllProducts)
router.post('/', adminAuth, productController.createProduct)
router.get('/:id', productController.getProductById)
router.put('/:id', adminAuth, productController.updateProduct)
router.delete('/:id', adminAuth, productController.deleteProduct)

module.exports = router
