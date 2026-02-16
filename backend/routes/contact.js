const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();
const Contact = require('../models/Contact');

// Email validation regex
const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Setup email transporter (using Gmail or your preferred email service)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'keshavreddydookur@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password-here', // Use app-specific password
  },
});

// Get all messages
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Send contact message
router.post('/', async (req, res) => {
  // Validate email
  if (!isValidEmail(req.body.email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  // Validate required fields
  if (!req.body.name || !req.body.message) {
    return res.status(400).json({ message: 'Name and message are required' });
  }

  try {
    // Try to save to database if available, otherwise just acknowledge
    let newMessage = null;
    try {
      const contact = new Contact({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
      });
      newMessage = await contact.save();
    } catch (dbErr) {
      // Database not available, create mock response
      console.log('Database not available, processing without DB');
      newMessage = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
        _id: new Date().getTime(),
      };
    }

    // Send email to admin
    const mailOptions = {
      from: process.env.EMAIL_USER || 'keshavreddydookur@gmail.com',
      to: 'keshavreddydookur@gmail.com', // Your email
      subject: `New Contact Form Message from ${req.body.name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${req.body.name}</p>
        <p><strong>Email:</strong> ${req.body.email}</p>
        <p><strong>Message:</strong></p>
        <p>${req.body.message.replace(/\n/g, '<br>')}</p>
      `,
    };

    // Send email (non-blocking)
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log('Email send error:', error);
      } else {
        console.log('Email sent:', info.response);
      }
    });

    res.status(201).json({ message: 'Message sent successfully', data: newMessage });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Mark message as read
router.put('/:id', async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    message.read = true;
    const updatedMessage = await message.save();
    res.json(updatedMessage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete message
router.delete('/:id', async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json({ message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
