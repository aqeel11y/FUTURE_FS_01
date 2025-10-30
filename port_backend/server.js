const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const contactRoute = require('./routes/contact')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=> console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error', err))

app.use('/api/contact', contactRoute)

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
