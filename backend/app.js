// app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');       // your Sequelize instance

// import models
const User = require('./models/User');
const Assignment = require('./models/Assignment');
const Group = require('./models/Group');
const Submission = require('./models/Submission');

const authRouter = require('./routes/auth');
const assignmentRouter = require('./routes/assignments');
const groupRouter = require('./routes/groups');
const submissionRouter = require('./routes/submissions');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Test route
app.get('/api/auth/test', (req, res) => res.json({ message: 'API is working' }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/assignments', authMiddleware, assignmentRouter);
app.use('/api/groups', authMiddleware, groupRouter);
app.use('/api/submissions', authMiddleware, submissionRouter);

const PORT = process.env.PORT || 5000;

// ---------- ADD THIS: Sequelize sync ----------
db.sync({ alter: true })  // alter:true updates tables if needed
  .then(() => console.log("✅ Tables created or updated"))
  .catch(err => console.error("❌ DB sync error:", err));

// ---------- START SERVER ----------
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
