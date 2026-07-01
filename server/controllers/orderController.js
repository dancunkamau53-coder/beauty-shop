const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true
          }
        },
        payment: true,
        user: true
      }
    })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.createOrder = async (req, res) => {
  try {
    const { items, totalAmount, tax, shippingFee } = req.body
    const userId = req.userId

    const orderNumber = 'ORD-' + Date.now()

    const order = await prisma.order.create({
      data: {
        userId,
        orderNumber,
        totalAmount: parseFloat(totalAmount),
        tax: parseFloat(tax) || 0,
        shippingFee: parseFloat(shippingFee) || 0,
        status: 'pending',
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: parseInt(item.quantity),
            price: parseFloat(item.price)
          }))
        }
      },
      include: {
        items: {
          include: { product: true }
        }
      }
    })

    res.status(201).json({
      message: 'Order created successfully',
      order
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: { product: true }
        },
        payment: true,
        user: true
      }
    })

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    res.json(order)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: { status }
    })

    res.json({
      message: 'Order updated successfully',
      order: updatedOrder
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
