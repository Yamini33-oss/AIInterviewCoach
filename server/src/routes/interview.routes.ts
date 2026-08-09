import { Router } from 'express';

export const interviewRouter = Router();

// GET /api/interviews/:id — retrieve an interview session
interviewRouter.get('/:id', (req, res) => {
  res.json({
    id: req.params.id,
    message: 'Interview session endpoint — not implemented yet',
  });
});

// POST /api/interviews — start a new interview session
interviewRouter.post('/', (req, res) => {
  res.json({
    message: 'Start interview endpoint — not implemented yet',
    body: req.body,
  });
});
