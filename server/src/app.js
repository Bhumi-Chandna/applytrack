import express from 'express';
import Application from './Application.js';

const app = express();
app.use(express.json());

// Accept only known fields, so clients cannot set _id or timestamps
const FIELDS = ['company', 'role', 'status', 'deadline', 'link', 'notes'];
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

const found = (res, doc) =>
  doc ? res.json(doc) : res.status(404).json({ error: 'Application not found' });

app.get('/api/applications', async (req, res) => {
  res.json(await Application.find().sort({ createdAt: -1 }));
});

app.post('/api/applications', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

app.put('/api/applications/:id', async (req, res) => {
  const options = { new: true, runValidators: true };
  found(res, await Application.findByIdAndUpdate(req.params.id, pick(req.body), options));
});

app.delete('/api/applications/:id', async (req, res) => {
  found(res, await Application.findByIdAndDelete(req.params.id));
});

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Express 5 forwards errors from async handlers to this function
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(err.errors).map((e) => e.message).join(', ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid id or value' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

export default app;
