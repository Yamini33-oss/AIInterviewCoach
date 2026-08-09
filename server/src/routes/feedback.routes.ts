import { Router } from 'express';

export const feedbackRouter = Router();

// GET /api/feedback/:interviewId — retrieve feedback for an interview
feedbackRouter.get('/:interviewId', (req, res) => {
  res.json({
    interviewId: req.params.interviewId,
    message: 'Feedback endpoint — not implemented yet',
  });
});
