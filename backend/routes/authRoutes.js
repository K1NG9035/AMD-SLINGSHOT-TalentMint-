const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Mock user database (replace with real database in production)
const mockUsers = {
  'student@talentmint.com': {
    id: 1,
    email: 'student@talentmint.com',
    password: 'password123', // In production, this would be hashed
    name: 'Student User',
    role: 'STUDENT',
  },
  'college@talentmint.com': {
    id: 2,
    email: 'college@talentmint.com',
    password: 'password123',
    name: 'College Placement Cell',
    role: 'COLLEGE',
  },
  'company@talentmint.com': {
    id: 3,
    email: 'company@talentmint.com',
    password: 'password123',
    name: 'Company HR',
    role: 'COMPANY',
  },
};

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    // Find user
    const user = mockUsers[email];

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_jwt_secret_key',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Login failed',
    });
  }
});

// Register endpoint (basic)
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name || !role) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    if (mockUsers[email]) {
      return res.status(400).json({
        success: false,
        message: 'User already exists',
      });
    }

    // In production, hash password and save to database
    const newUser = {
      id: Object.keys(mockUsers).length + 1,
      email,
      password,
      name,
      role,
    };

    mockUsers[email] = newUser;

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET || 'your_jwt_secret_key',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Registration failed',
    });
  }
});

module.exports = router;
