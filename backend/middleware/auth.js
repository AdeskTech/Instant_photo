const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const optionalAuth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
      req.user = decoded;
    }
  } catch (error) {
    // Token invalid but it's optional
  }
  next();
};

const isPhotographer = (req, res, next) => {
  if (req.user?.userType !== 'photographer') {
    return res.status(403).json({ error: 'Only photographers can access this resource' });
  }
  next();
};

module.exports = { auth, optionalAuth, isPhotographer };
