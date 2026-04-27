const prisma = require('../config/db');
const { sendCareerEmail } = require('../services/emailService');

const createCareerApplication = async (req, res) => {
  try {
    const { name, email, phone, position, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !position) {
      return res.status(400).json({ 
        message: 'Please provide all required fields: name, email, phone, position' 
      });
    }
    
    // Create career application in database
    const career = await prisma.career.create({
      data: {
        name,
        email,
        phone,
        position,
        message: message || '',
      }
    });
    
    // Send email to applicant and admin
    try {
      await sendCareerEmail({
        name,
        email,
        phone,
        position,
        message,
      });
    } catch (emailError) {
      console.error('Email send error:', emailError);
      // Don't fail the API call if email fails, just log it
    }
    
    res.status(201).json({
      success: true,
      message: 'Career application submitted successfully',
      career,
    });
  } catch (error) {
    console.error('Career application error:', error);
    res.status(500).json({ 
      message: 'Error submitting career application',
      error: error.message 
    });
  }
};

const getCareers = async (req, res) => {
  try {
    const careers = await prisma.career.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(careers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCareerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const career = await prisma.career.update({
      where: { id },
      data: { status }
    });
    
    res.json(career);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCareerApplication = async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.career.delete({
      where: { id }
    });
    
    res.json({ message: 'Career application deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCareerApplication,
  getCareers,
  updateCareerStatus,
  deleteCareerApplication,
};
