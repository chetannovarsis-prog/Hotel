const prisma = require('../config/db');
const { sendEnquiryEmail } = require('../services/emailService');

// --- EVENT CONTROLLER ---
const getEvents = async (req, res) => {
  try {
    console.log('DEBUG: GET /api/events hit');
    const events = await prisma.event.findMany();
    console.log(`DEBUG: Successfully fetched ${events.length} events`);
    res.json(events);
  } catch (error) {
    console.error('DEBUG: Prisma error in getEvents:', error.message);
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { type, title, description, images, venues, capacity } = req.body;
    const event = await prisma.event.create({
      data: { type, title, description, images, venues, capacity }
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

    // Send email to user and admin
    if (email) {
      try {
        await sendEnquiryEmail({
          name,
          email,
          phone,
          eventType,
          message,
        });
      } catch (emailError) {
        console.error('Email send error:', emailError);
        // Don't fail the API call if email fails
      }
    }

    res.status(201).json(enquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEnquiries = async (req, res) => {
  try {
    console.log('DEBUG: Fetching enquiries from database...');
    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' }
    });
    console.log(`DEBUG: Successfully fetched ${enquiries.length} enquiries.`);
    res.json(enquiries);
  } catch (error) {
    console.error('DEBUG: Prisma Error fetching enquiries:', error.message);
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

const deleteEnquiry = async (req, res) => {
  try {
    await prisma.enquiry.delete({ where: { id: req.params.id } });
    res.json({ message: 'Enquiry deleted' });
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
  updateEnquiryStatus,
  deleteEnquiry
};
