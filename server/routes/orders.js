const express = require('express')
const router = express.Router()
const orderController = require('../controllers/orderController')
const { authenticate } = require('../middleware/auth')

router.get('/', authenticate, orderController.getAllOrders)
router.post('/', authenticate, orderController.createOrder)
router.get('/:id', authenticate, orderController.getOrderById)
router.put('/:id', authenticate, orderController.updateOrder)

module.exports = router
