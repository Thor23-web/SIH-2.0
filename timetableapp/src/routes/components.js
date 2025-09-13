// src/routes/components.js
import { Router } from 'express';
import { join } from 'path';
import { existsSync, readFileSync } from 'fs';

const router = Router();

router.get('/:name', (req, res) => {
  // Sanitize filename to prevent directory traversal
  const safe = req.params.name.replace(/[^a-zA-Z0-9._-]/g, '');
  const filePath = join(__dirname, '../../public/partials', safe);

  if (!existsSync(filePath)) {
    return res.status(404).end('Not found');
  }

  const content = readFileSync(filePath, 'utf-8');
  res.send(content);
});

export default router;
