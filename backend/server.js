require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => res.json({ message: 'Employee Management API is running', status: 'ok' }));
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// Return JSON for malformed requests and unexpected Express errors.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ success: false, message: error.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
// Wait for MongoDB before accepting requests that depend on it.
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(() => process.exit(1));
