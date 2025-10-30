const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')
const nodemailer = require('nodemailer')
require('dotenv').config()

// create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body
    if(!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })

    // Save in DB
    const contact = new Contact({ name, email, message })
    await contact.save()

    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.TO_EMAIL,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    }
    await transporter.sendMail(mailOptions)

    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
