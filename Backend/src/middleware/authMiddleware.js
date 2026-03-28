import jwt from 'jsonwebtoken';
import { findById } from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: 'User not found for token' });
    }
    req.user = { userId: decoded.userId, email: user.email };
    if (!req.user) {
      return res.status(401).json({ message: 'User not found for token' });
    }
    next();
  } catch (err) {
    console.error('JWT error:', err.message);
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};
