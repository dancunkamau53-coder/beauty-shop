const express = require('express')
const router = express.Router()

router.post('/', (req, res) => {
  res.json({ message: 'Payment endpoint' })
})

router.get('/:id', (req, res) => {
  res.json({ message: 'Get payment' })
})

module.exports = router
