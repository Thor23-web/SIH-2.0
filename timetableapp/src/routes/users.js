// src/routes/users.js
import { Router } from 'express';
import { hash } from 'bcrypt';
import User from '../models/User.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();

// Get all users (protected route)
router.get('/', ensureAuth, async (_req, res) => {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new user (hash password)
router.post('/', ensureAuth, async (req, res) => {
  const { email, name = '', role = 'student', password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  try {
    const passwordHash = await hash(password, 10);
    const user = await User.create({ email, name, role, passwordHash });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
