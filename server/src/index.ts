import express, { type Request, type Response } from 'express';
import cors from 'cors';
import { interviewRouter } from './routes/interview.routes.js';
import { feedbackRouter } from './routes/feedback.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import { notFoundHandler } from './middleware/notFound.middleware.js';

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'intervue-api' });
});

app.use('/api/interviews', interviewRouter);
app.use('/api/feedback', feedbackRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`InterVue API listening on :${PORT}`);
});

export default app;
