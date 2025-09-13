import { Router } from 'express';
import Faculty from '../models/Faculty.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const faculties = await Faculty.find().lean();
  res.json(faculties);
});

router.post('/', ensureAuth, async (req, res) => {
  const newFaculty = await Faculty.create(req.body);
  res.json(newFaculty);
});

router.put('/:id', ensureAuth, async (req, res) => {
  const updatedFaculty = await Faculty.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedFaculty);
});

router.delete('/:id', ensureAuth, async (req, res) => {
  await Faculty.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
