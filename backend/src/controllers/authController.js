const jwt = require('jsonwebtoken');
const User = require('../models/User');
const memoryAuthService = require('../services/memoryAuthService');

function generateToken(user) {
  return jwt.sign({ id: user._id || user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
}

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Use in-memory service if MongoDB is not available
    if (!req.app.locals.dbConnected) {
      const user = await memoryAuthService.signup(name, email, password, role);
      const token = generateToken(user);
      return res.status(201).json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    }

    // Use MongoDB when available
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password, role });
    const token = generateToken(user);

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Use in-memory service if MongoDB is not available
    if (!req.app.locals.dbConnected) {
      const user = await memoryAuthService.login(email, password);
      const token = generateToken(user);
      return res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    }

    // Use MongoDB when available
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

