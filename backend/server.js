const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Start server first, then try MongoDB connection
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// MongoDB connection (non-blocking)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    console.log('Server is running but database operations will fail until MongoDB is connected');
    console.log('Please check your MongoDB Atlas IP whitelist settings');
  });