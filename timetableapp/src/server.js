// src/server.js
import 'dotenv/config';
import { join } from 'path';
import express, { json, urlencoded } from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';

// ES modules don't have __dirname, so define it:
const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, '..');

import connectDB from './config/db.js';
import { sessionMiddleware } from './config/session.js';

// Import routes (ES module style)
import authRoutes from './routes/auth.js';
import coursesRoutes from './routes/courses.js';
import roomsRoutes from './routes/rooms.js';
import facultyRoutes from './routes/faculty.js';
import batchesRoutes from './routes/batches.js';
import timeslotsRoutes from './routes/timeslots.js';
import timetableRoutes from './routes/timetable.js';
import dashboardRoutes from './routes/dashboard.js';
import galleryRoutes from './routes/gallery.js';
import reviewsRoutes from './routes/reviews.js';
import publishRoutes from './routes/publish.js';
import filesRoutes from './routes/files.js';
import componentsRoutes from './routes/components.js';

const app = express();
const isProd = process.env.NODE_ENV === 'production';

// Middleware
app.use(helmet());
app.use(morgan('dev'));
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());
app.use(sessionMiddleware({
  mongoUrl: process.env.MONGO_URI,
  secret: process.env.SESSION_SECRET,
  isProd
}));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/rooms', roomsRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/batches', batchesRoutes);
app.use('/api/timeslots', timeslotsRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/publish', publishRoutes);
app.use('/api/files', filesRoutes);
app.use('/api/components', componentsRoutes);

// Static frontend
app.use(express.static(join(__dirname, '../public')));

// SPA-like fallbacks
app.get([
  '/', '/login.html', '/signup.html', '/dashboard.html', '/course.html', '/rooms.html',
  '/faculty.html', '/batches.html', '/timeslots.html', '/timetable.html',
  '/studentview.html', '/review.html', '/gallery.html', '/compare.html'
], (req, res) => {
  res.sendFile(join(__dirname, '../public', req.path.replace(/^\//, '') || 'index.html'));
});

const PORT = process.env.PORT || 3000;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Failed to connect to MongoDB:', err.message);
  });
