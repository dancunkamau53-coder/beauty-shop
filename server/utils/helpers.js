// Database utility functions
const { PrismaClient } = require('@prisma/client')
const bcryptjs = require('bcryptjs')

const prisma = new PrismaClient()

exports.hashPassword = async (password) => {
  return await bcryptjs.hash(password, 10)
}

exports.verifyPassword = async (password, hash) => {
  return await bcryptjs.compare(password, hash)
}

exports.generateOrderNumber = () => {
  return 'ORD-' + Date.now()
}

exports.calculateTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0)
}
