
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/myapp')
  .then(() => console.log('MongoDB Connected!'))
  .catch(err => console.log(err));

// User model
const User = mongoose.model('User', {
  name: String,
  email: { type: String, unique: true },
  password: String
});

// Registration API
app.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'Email already registered'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: 'Registration successful!'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Registration failed'
    });
  }
});

// Login API
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'change-this-development-secret',
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login successful!',
      token,
      name: user.name
    });

  } catch (error) {
    res.status(500).json({
      message: 'Login failed'
    });
  }
});

// Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
