const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models'); // Sequelize User model

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// ------------------- REGISTER -------------------
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'student'
    });

    // Remove password before sending response
    const userResponse = {
      user_id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    res.json({ user: userResponse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not register user' });
  }
};

// ------------------- LOGIN -------------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    // Compare password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(400).json({ error: 'Invalid credentials' });

    // Create JWT
    const token = jwt.sign(
      {
        user_id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    // Send response
    const userResponse = {
      user_id: user.id,
      email: user.email,
      role: user.role,
      name: user.name
    };

    res.json({ token, user: userResponse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
};
