const prisma = require('../config/db');

// --- EVENT CONTROLLER ---
const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { type, title, description, images, venues } = req.body;
    const event = await prisma.event.create({
      data: { type, title, description, images, venues }
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    await prisma.event.delete({ where: { id: req.params.id } });
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- ENQUIRY CONTROLLER ---
const createEnquiry = async (req, res) => {
  try {
    const { name, phone, email, eventType, message, outdoorDisclaimerAccepted } = req.body;
    
    // Simple validation for phone
    if (!name || !phone || !eventType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        name,
        phone,
        email,
        eventType,
        message,
        outdoorDisclaimerAccepted: outdoorDisclaimerAccepted || false
      }
    });
    res.status(201).json(enquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEnquiries = async (req, res) => {
  try {
    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const enquiry = await prisma.enquiry.update({
      where: { id: req.params.id },
      data: { status }
    });
    res.json(enquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEvents,
  createEvent,
  deleteEvent,
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus
};
