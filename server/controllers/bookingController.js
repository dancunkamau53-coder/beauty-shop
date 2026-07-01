const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: true,
        service: true,
        stylist: true
      }
    })
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.createBooking = async (req, res) => {
  try {
    const { serviceId, stylistId, bookingDate, startTime, endTime, notes } = req.body
    const userId = req.userId

    const booking = await prisma.booking.create({
      data: {
        userId,
        serviceId,
        stylistId,
        bookingDate: new Date(bookingDate),
        startTime,
        endTime,
        notes,
        status: 'pending',
        totalPrice: 0 // Will be calculated based on service
      },
      include: {
        service: true
      }
    })

    res.status(201).json({
      message: 'Booking created successfully',
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        user: true,
        service: true,
        stylist: true,
        payment: true
      }
    })

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    res.json(booking)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateBooking = async (req, res) => {
  try {
    const { id } = req.params
    const { status, notes } = req.body

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(notes && { notes })
      }
    })

    res.json({
      message: 'Booking updated successfully',
      booking: updatedBooking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.booking.delete({
      where: { id }
    })

    res.json({ message: 'Booking deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
