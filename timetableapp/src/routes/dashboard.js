// src/routes/dashboard.js
import { Router } from 'express';
import DashboardStat from '../models/DashboardStat.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

router.get('/stats', ensureAuth, async (_req, res) => {
  let one = await DashboardStat.findOne().lean();
  if (!one) {
    one = await DashboardStat.create({
      room_utilization: 75,
      pending_approvals: 3,
      generated_options: 12
    });
  }
  res.json(one);
});

export default router;
