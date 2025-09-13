import { Router } from 'express';
import TimeSlot from '../models/TimeSlot.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const slots = await TimeSlot.find().lean();
  res.json(slots);
});

router.post('/', ensureAuth, async (req, res) => {
  const slot = await TimeSlot.create(req.body);
  res.json(slot);
});

router.put('/:id', ensureAuth, async (req, res) => {
  const updatedSlot = await TimeSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedSlot);
});

router.delete('/:id', ensureAuth, async (req, res) => {
  await TimeSlot.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

router.post('/seed-default-10', ensureAuth, async (_req, res) => {
  const defaults = [
    ['08:00','08:50'], ['09:00','09:50'], ['10:00','10:50'], ['11:00','11:50'], ['12:00','12:50'],
    ['13:00','13:50'], ['14:00','14:50'], ['15:00','15:50'], ['16:00','16:50'], ['17:00','17:50']
  ].map(([start, end]) => ({ start, end, activeDays: ['Mon','Tue','Wed','Thu','Fri'] }));
  
  await TimeSlot.deleteMany({});
  await TimeSlot.insertMany(defaults);
  
  res.json({ ok: true, count: 10 });
});

export default router;
