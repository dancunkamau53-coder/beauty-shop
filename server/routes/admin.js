const express = require('express')
const router = express.Router()
const { adminAuth } = require('../middleware/auth')

router.get('/dashboard', adminAuth, (req, res) => {
  res.json({ message: 'Admin dashboard' })
})

router.get('/users', adminAuth, (req, res) => {
  res.json({ message: 'Admin users list' })
})

router.get('/orders', adminAuth, (req, res) => {
  res.json({ message: 'Admin orders list' })
})

module.exports = router
