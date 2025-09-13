// src/routes/courses.js
import { Router } from 'express';
import multer from 'multer';
import { parse } from 'csv-parse/sync';
import Course from '../models/Course.js';
import { ensureAuth } from '../middleware/auth.js';

const router = Router();
const upload = multer();

// GET courses
router.get('/', ensureAuth, async (req, res) => {
  const { program, semester, faculty } = req.query;
  const filter = {};
  if (program && program !== 'All') filter.program = program;
  if (semester && semester !== 'All') filter.semester = semester;
  if (faculty && faculty !== 'All') filter.eligibleFaculty = faculty;

  const data = await Course.find(filter).lean();
  res.json(data);
});

// POST create course
router.post('/', ensureAuth, async (req, res) => {
  const body = req.body;
  const doc = await Course.create({
    code: body.code,
    name: body.name,
    program: body.program,
    semester: body.semester,
    periodsPerWeek: Number(body.periodsPerWeek),
    meetingLengthMin: Number(body.meetingLengthMin),
    type: body.type || 'lecture',
    batches: body.batches || [],
    eligibleFaculty: body.eligibleFaculty || []
  });
  res.json(doc);
});

// POST import CSV
router.post('/import', ensureAuth, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'CSV file required' });

  const text = req.file.buffer.toString('utf-8');
  const rows = parse(text, { columns: true, skip_empty_lines: true });

  const mapped = rows.map(r => ({
    code: r.code || r.Code || '',
    name: r.name || r.Name || '',
    program: r.program || r.Program || '',
    semester: r.semester || r.Semester || '',
    periodsPerWeek: Number(r.periodsPerWeek || r['Periods/week'] || 0),
    meetingLengthMin: Number(r.meetingLengthMin || r['Meeting length'] || 50),
    type: (r.type || 'lecture').toLowerCase()
  }));

  const inserted = await Course.insertMany(mapped);
  res.json({ inserted: inserted.length });
});

// PUT update course
router.put('/:id', ensureAuth, async (req, res) => {
  const updated = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE course
router.delete('/:id', ensureAuth, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
