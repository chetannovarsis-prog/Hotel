const jwt = require('jsonwebtoken');
const prisma = require('../config/db');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      console.log('DEBUG: Verifying token with secret:', process.env.JWT_SECRET ? 'PRESENT' : 'MISSING');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('DEBUG: Token decoded successfully, User ID:', decoded.id);

      req.user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: { id: true, name: true, email: true, role: true }
      });

      if (!req.user) {
        console.error('DEBUG: User not found in database for decoded ID');
        return res.status(401).json({ message: 'User not found' });
      }

      console.log('DEBUG: User authenticated:', req.user.email, 'Role:', req.user.role);
      next();
    } catch (error) {
      console.error('DEBUG: JWT Verification Error:', error.name, '-', error.message);
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Session expired. Please log in again.' });
      }
      return res.status(401).json({ message: 'Authentication failed. Please log in again.' });
    }
  }

  if (!token) {
    console.warn('DEBUG: No token provided in Authorization header');
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const admin = (req, res, next) => {
  if (req.user && (req.user.role === 'ADMIN' || req.user.role === 'SUPER_ADMIN')) {
    next();
  } else {
    console.error('DEBUG: Access denied. User role:', req.user?.role);
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

const superAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'SUPER_ADMIN') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a super admin' });
  }
};

module.exports = { protect, admin, superAdmin };
