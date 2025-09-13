import { Router } from 'express';
import Review from '../models/Review.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', ensureAuth, async (_req, res) => {
  const reviews = await Review.find().sort({ date: -1 }).lean();
  res.json(reviews);
});

router.post('/', ensureAuth, async (req, res) => {
  const review = await Review.create(req.body);
  res.json(review);
});

export default router;
