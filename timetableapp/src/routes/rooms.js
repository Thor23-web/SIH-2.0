import { Router } from 'express';
import Room from '../models/Room.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const rooms = await Room.find().lean();
  res.json(rooms);
});

router.post('/', ensureAuth, async (req, res) => {
  const room = await Room.create(req.body);
  res.json(room);
});

router.put('/:id', ensureAuth, async (req, res) => {
  const updatedRoom = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedRoom);
});

router.delete('/:id', ensureAuth, async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
