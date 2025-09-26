const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../../config/env');

const generateToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, jwtSecret, { expiresIn: '7d' });
};

const verifyToken = (token) => {
  return jwt.verify(token, jwtSecret);
};

module.exports = { generateToken, verifyToken };