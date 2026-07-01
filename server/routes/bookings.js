const express = require('express')
const router = express.Router()
const bookingController = require('../controllers/bookingController')
const { authenticate } = require('../middleware/auth')

router.get('/', bookingController.getAllBookings)
router.post('/', authenticate, bookingController.createBooking)
router.get('/:id', authenticate, bookingController.getBookingById)
router.put('/:id', authenticate, bookingController.updateBooking)
router.delete('/:id', authenticate, bookingController.deleteBooking)

module.exports = router
