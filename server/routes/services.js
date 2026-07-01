const express = require('express')
const router = express.Router()
const serviceController = require('../controllers/serviceController')
const { authenticate, adminAuth } = require('../middleware/auth')

router.get('/', serviceController.getAllServices)
router.post('/', adminAuth, serviceController.createService)
router.get('/:id', serviceController.getServiceById)
router.put('/:id', adminAuth, serviceController.updateService)
router.delete('/:id', adminAuth, serviceController.deleteService)

module.exports = router
