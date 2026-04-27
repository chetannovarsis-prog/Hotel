const nodemailer = require('nodemailer');

// Create transporter with Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send enquiry email
const sendEnquiryEmail = async (enquiryData) => {
  const { name, email, phone, eventType, message } = enquiryData;
  
  try {
    // Email to client
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'We Received Your Enquiry - Hotel Green',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #c5a059; margin: 0;">HOTEL GREEN</h1>
            <p style="color: #666; font-size: 12px; letter-spacing: 2px;">EVENTS & LUXURY STAY</p>
          </div>
          
          <div style="border: 1px solid #eee; padding: 20px; border-radius: 8px;">
            <h2 style="color: #111; margin-top: 0;">Thank You, ${name}!</h2>
            <p style="color: #666; font-size: 14px;">We've received your enquiry for <strong>${eventType}</strong>.</p>
            
            <div style="background: #fdfaf5; padding: 15px; border-left: 4px solid #c5a059; margin: 20px 0;">
              <p style="margin: 5px 0; color: #111;"><strong>Your Details:</strong></p>
              <p style="margin: 5px 0; color: #666; font-size: 13px;">Email: ${email}</p>
              <p style="margin: 5px 0; color: #666; font-size: 13px;">Phone: ${phone}</p>
            </div>
            
            <p style="color: #666; font-size: 14px;">Our team will review your enquiry and contact you within 24 hours to discuss your perfect celebration.</p>
            <p style="color: #666; font-size: 14px;"><strong>Best Regards,<br>Hotel Green Team</strong></p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #999; font-size: 12px;">
            <p>© 2024 Hotel Green. All rights reserved.</p>
          </div>
        </div>
      `,
    });
    
    // Email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Enquiry: ${eventType} - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #c5a059;">New Enquiry Received</h2>
          
          <div style="border: 1px solid #eee; padding: 15px; margin: 20px 0; border-radius: 8px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Event Type:</strong> ${eventType}</p>
            <p><strong>Message:</strong><br>${message}</p>
          </div>
          
          <p style="font-size: 12px; color: #999;">This is an automated email from Hotel Green booking system.</p>
        </div>
      `,
    });
    
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send email');
  }
};

// Send career application email
const sendCareerEmail = async (careerData) => {
  const { name, email, phone, position, message } = careerData;
  
  try {
    // Email to applicant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Career Application Received - Hotel Green',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #c5a059; margin: 0;">HOTEL GREEN</h1>
            <p style="color: #666; font-size: 12px; letter-spacing: 2px;">EVENTS & LUXURY STAY</p>
          </div>
          
          <div style="border: 1px solid #eee; padding: 20px; border-radius: 8px;">
            <h2 style="color: #111; margin-top: 0;">Thank You for Applying!</h2>
            <p style="color: #666; font-size: 14px;">We've received your application for the <strong>${position}</strong> position.</p>
            
            <div style="background: #fdfaf5; padding: 15px; border-left: 4px solid #c5a059; margin: 20px 0;">
              <p style="margin: 5px 0; color: #111;"><strong>Application Details:</strong></p>
              <p style="margin: 5px 0; color: #666; font-size: 13px;">Position: ${position}</p>
              <p style="margin: 5px 0; color: #666; font-size: 13px;">Email: ${email}</p>
              <p style="margin: 5px 0; color: #666; font-size: 13px;">Phone: ${phone}</p>
            </div>
            
            <p style="color: #666; font-size: 14px;">We appreciate your interest in joining our team. Our HR department will review your application and get back to you shortly.</p>
            <p style="color: #666; font-size: 14px;"><strong>Best Regards,<br>Hotel Green HR Team</strong></p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #999; font-size: 12px;">
            <p>© 2024 Hotel Green. All rights reserved.</p>
          </div>
        </div>
      `,
    });
    
    // Email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Career Application: ${position} - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #c5a059;">New Career Application</h2>
          
          <div style="border: 1px solid #eee; padding: 15px; margin: 20px 0; border-radius: 8px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Position:</strong> ${position}</p>
            <p><strong>Message:</strong><br>${message || 'No additional message'}</p>
          </div>
          
          <p style="font-size: 12px; color: #999;">This is an automated email from Hotel Green booking system.</p>
        </div>
      `,
    });
    
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send email');
  }
};

module.exports = {
  sendEnquiryEmail,
  sendCareerEmail,
};
