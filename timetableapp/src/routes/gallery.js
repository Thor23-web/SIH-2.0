import { Router } from 'express';
import TimetableOption from '../models/TimetableOption.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const options = await TimetableOption.find().lean();
  res.json(options);
});

router.post('/generate', ensureAuth, async (_req, res) => {
  // stub generator to populate 3 options as in gallery
  const base = [
    { label: 'Timetable Option 1', score: 95, instructorSatisfaction: 98, roomUtilization: 92, studentPreference: 85, notes: ['High instructor satisfaction'] },
    { label: 'Timetable Option 2', score: 92, instructorSatisfaction: 90, roomUtilization: 88, studentPreference: 95, notes: ['Fewer morning classes'] },
    { label: 'Timetable Option 3', score: 89, instructorSatisfaction: 80, roomUtilization: 98, studentPreference: 75, notes: ['More back-to-back classes'] }
  ];

  await TimetableOption.deleteMany({});
  await TimetableOption.insertMany(base);
  res.json({ generated: base.length });
});

export default router;
