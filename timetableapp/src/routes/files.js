import { Router } from 'express';
import multer from 'multer';

const router = Router();
const upload = multer();

router.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File required' });
  res.json({ ok: true, filename: req.file.originalname, size: req.file.size });
});

export default router;

