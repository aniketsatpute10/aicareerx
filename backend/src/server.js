const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const connectDb = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const quizRoutes = require('./routes/quizRoutes');
const resumeRoutes = require('./routes/resumeRoutes');

const app = express();

// Disable etag-based 304 responses for APIs (avoids empty-body 304 issues with some clients)
app.set('etag', false);

// Middleware
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
console.log(`CORS allowed origin: ${FRONTEND_URL}`);
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

// API routes
// Always enable quiz routes and health check (they don't require DB)
app.use('/api/quiz', quizRoutes);
// Mount DB-backed routes as well — handlers will return 503 if DB isn't ready
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/resume', resumeRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Career Accelerator API running' });
});

// Connect DB and start server. If DB fails, start server with auth/history routes disabled.
const PORT = process.env.PORT || 5000;

// Track DB connection state on the app so routes can check it
app.locals.dbConnected = false;

connectDb()
  .then(() => {
    app.locals.dbConnected = true;
    startServer();
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    console.warn('⚠️  Starting server without MongoDB — auth/history routes will return 503');
    startServer();
  });

function startServer() {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`📝 Quiz questions are fetched directly from Gemini API`);
    if (!app.locals.dbConnected) console.log('⚠️  MongoDB not connected — auth and history routes will return 503');
  });
}

