import 'dotenv/config';
import express from 'express';
import { healthRouter } from './routes/health';
import { employeesRouter } from './routes/employees';
import { notificationsRouter } from './routes/notifications';
import { requestLogger } from './middleware/logger';
import { apiKeyAuth } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const port = process.env.PORT ?? 3000;

// Parse JSON request bodies so req.body is available in route handlers
app.use(express.json());

// Log every request — uncomment the next line when you reach Phase 2 and complete the logger
// app.use(requestLogger);

// Mount routes that don't require API key (health check is public)
app.use(healthRouter);

// All /api/* routes — uncomment the next line when you implement auth (Phase 3)
// app.use('/api', apiKeyAuth);

app.use('/api/employees', employeesRouter);
app.use('/api', notificationsRouter);

// Global error handler — uncomment the next line when you implement it (Phase 3)
// app.use(errorHandler);

app.listen(port, () => {
  console.log(`Employee Hub API running at http://localhost:${port}`);
  console.log(`Health check: http://localhost:${port}/health`);
});
