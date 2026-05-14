const express = require('express')
const morgan = require('morgan')
const helmet = require('helmet')
const cors = require('cors')
const postsRouter = require('./routes/posts')
const errorHandler = require('./middleware/errorHandler')

const app = express()

// Third-party middleware
app.use(morgan('dev'))
app.use(helmet())
app.use(cors())

// Built-in middleware
app.use(express.json())

// Routes
app.use('/api/v1/posts', postsRouter)

// Test route
app.get('/Merhawi', function(req, res) {
  res.json({ message: 'Blog API is running!' })
})

// Error handler — must be last

app.use(errorHandler)

module.exports = app