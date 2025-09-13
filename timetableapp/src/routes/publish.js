import { Router } from 'express';
import Announcement from '../models/Announcement.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.post('/publish', ensureAuth, async (_req, res) => {
  // mark current timetable as published; implementation depends on versioning needs
  res.json({ ok: true });
});

router.post('/announce', ensureAuth, async (req, res) => {
  const { text, audiences } = req.body;
  const announcement = await Announcement.create({ text, audiences });
  res.json(announcement);
});

export default router;

