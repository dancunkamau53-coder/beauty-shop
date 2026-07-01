const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true }
    })
    res.json(services)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.createService = async (req, res) => {
  try {
    const { name, description, price, duration, category, image } = req.body

    const service = await prisma.service.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        duration: parseInt(duration),
        category,
        image,
        isActive: true
      }
    })

    res.status(201).json({
      message: 'Service created successfully',
      service
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params
    const service = await prisma.service.findUnique({
      where: { id }
    })

    if (!service) {
      return res.status(404).json({ error: 'Service not found' })
    }

    res.json(service)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateService = async (req, res) => {
  try {
    const { id } = req.params
    const { name, description, price, duration, category, image, isActive } = req.body

    const updatedService = await prisma.service.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price && { price: parseFloat(price) }),
        ...(duration && { duration: parseInt(duration) }),
        ...(category && { category }),
        ...(image && { image }),
        ...(isActive !== undefined && { isActive })
      }
    })

    res.json({
      message: 'Service updated successfully',
      service: updatedService
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.service.update({
      where: { id },
      data: { isActive: false }
    })

    res.json({ message: 'Service deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
