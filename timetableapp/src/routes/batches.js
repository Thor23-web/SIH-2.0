// src/routes/batches.js
import { Router } from 'express';
import Batch from '../models/Batch.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

// Get all batches
router.get('/', ensureAuth, async (_req, res) => {
  const batches = await Batch.find().lean();
  res.json(batches);
});

// Create a new batch
router.post('/', ensureAuth, async (req, res) => {
  const batch = await Batch.create(req.body);
  res.json(batch);
});

// Update a batch
router.put('/:id', ensureAuth, async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(batch);
});

// Delete a batch
router.delete('/:id', ensureAuth, async (req, res) => {
  await Batch.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
