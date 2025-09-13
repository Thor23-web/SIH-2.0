import { Router } from 'express';
import Timetable from '../models/Timetable.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const data = await Timetable.find()
    .populate('course')
    .populate('room')
    .populate('timeslot')
    .lean();
  res.json(data);
});

router.post('/', ensureAuth, async (req, res) => {
  const { day, course, room, timeslot, faculty, batch } = req.body;
  const owner = req.session.user.id;
  const doc = await Timetable.create({ day, course, room, timeslot, faculty, batch, owner });
  res.json(doc);
});

export default router;
