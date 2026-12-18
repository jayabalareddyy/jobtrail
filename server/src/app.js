import express from 'express';
import routes from './routes.js';

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api/applications', routes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Express 5 forwards errors thrown in async handlers to this middleware.
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ error: message });
  }
  if (err.name === 'CastError') return res.status(400).json({ error: `Invalid ${err.path}` });
  if (err.status < 500) return res.status(err.status).json({ error: 'Invalid request body' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

export default app;
