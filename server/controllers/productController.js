const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query

    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        ...(category && { category }),
        ...(search && {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } }
          ]
        })
      }
    })

    res.json(products)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        image,
        stock: parseInt(stock) || 0,
        isActive: true
      }
    })

    res.status(201).json({
      message: 'Product created successfully',
      product
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params
    const product = await prisma.product.findUnique({
      where: { id },
      include: { inventories: true }
    })

    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }

    res.json(product)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const { name, description, price, category, image, stock, isActive } = req.body

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price && { price: parseFloat(price) }),
        ...(category && { category }),
        ...(image && { image }),
        ...(stock !== undefined && { stock: parseInt(stock) }),
        ...(isActive !== undefined && { isActive })
      }
    })

    res.json({
      message: 'Product updated successfully',
      product: updatedProduct
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.product.update({
      where: { id },
      data: { isActive: false }
    })

    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
