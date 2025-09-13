// src/routes/auth.js
import { Router } from 'express';
import { hash, compare } from 'bcrypt';
import User from '../models/User.js';

const router = Router();

// Signup route
router.post('/signup', async (req, res) => {
  const { email, password, name = '', role = 'student' } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  try {
    const passwordHash = await hash(password, 10);
    const user = await User.create({ email, name, role, passwordHash });
    res.json({ ok: true, id: user._id });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const match = await compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });

    req.session.user = { id: user._id, email: user.email, role: user.role, name: user.name };
    res.json({ ok: true, user: req.session.user });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Logout route
router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// Get current logged-in user
router.get('/me', (req, res) => {
  res.json({ user: req.session?.user || null });
});

export default router;
