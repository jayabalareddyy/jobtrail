import { Router } from 'express';
import Application, { STATUSES } from './Application.js';

const router = Router();

// Copy only editable fields, so clients cannot set _id or timestamps.
function pickFields(body = {}) {
  const fields = ['company', 'role', 'status', 'appliedOn', 'notes', 'jobUrl'];
  return Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
}

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const notFound = (res) => res.status(404).json({ error: 'Application not found' });

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (STATUSES.includes(status)) filter.status = status;
  if (typeof search === 'string' && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: pattern }, { role: pattern }];
  }
  res.json(await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pickFields(req.body)));
});

router.patch('/:id', async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    new: true,
    runValidators: true,
  });
  return updated ? res.json(updated) : notFound(res);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  return deleted ? res.status(204).end() : notFound(res);
});

export default router;
