const jwt = require('jsonwebtoken');
require('dotenv').config();

const jsontoken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_KEY || 'fallbackJWTSecret',  // ✅ fallback
    { expiresIn: '1h' }
  );
};

module.exports = { jsontoken };
