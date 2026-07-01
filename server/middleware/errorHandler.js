const errorHandler = (err, req, res, next) => {
  console.error(err)

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.message
    })
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: 'Unauthorized'
    })
  }

  if (err.message.includes('file type')) {
    return res.status(400).json({
      error: err.message
    })
  }

  res.status(500).json({
    error: 'Internal Server Error'
  })
}

module.exports = errorHandler
