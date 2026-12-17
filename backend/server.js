const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const helmet = require('helmet');
const hpp = require('hpp');
const mongoose = require('mongoose');

const { connectDB, isDbConnected, getDbStatus } = require('./config/db');
const habitRoutes = require('./routes/habitRoutes');
const noteRoutes = require('./routes/noteRoutes');
const { generalLimiter } = require('./config/rateLimiter');

connectDB();

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5174,http://localhost:5173')
  .split(',')
  .map((item) => item.trim().replace(/\/$/, ''));

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '16kb' }));
app.use(hpp());
app.use(generalLimiter);

const requireDb = async (req, res, next) => {
  if (!isDbConnected()) {
    await connectDB();
  }
  if (!isDbConnected()) {
    const status = getDbStatus();
    return res.status(503).json({
      message: status.lastError || 'Database is not connected yet.',
    });
  }
  next();
};

const handleHealth = async (req, res) => {
  if (!isDbConnected()) {
    await connectDB();
  }

  if (!isDbConnected()) {
    const status = getDbStatus();
    return res.status(503).json({
      app: 'Mind Sync',
      status: 'degraded',
      database: 'disconnected',
      message: status.lastError || 'Database not connected yet.',
    });
  }

  try {
    await mongoose.connection.db.admin().ping();
    return res.json({
      app: 'Mind Sync',
      status: 'ok',
      database: 'connected',
      dbName: mongoose.connection.name,
    });
  } catch (error) {
    return res.status(503).json({
      app: 'Mind Sync',
      status: 'degraded',
      database: 'disconnected',
      message: error.message,
    });
  }
};

app.get('/health', handleHealth);
app.get('/api/health', handleHealth);

app.use('/api/habits', requireDb, habitRoutes);
app.use('/api/notes', requireDb, noteRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack || err.message);
  res.status(err.statusCode || 500).json({
    message:
      process.env.NODE_ENV === 'production'
        ? 'Something went wrong on the server'
        : err.message,
  });
});

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 5001;
  app.listen(PORT, () => {
    console.log(`Mind Sync backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
