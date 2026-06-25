import express from 'express';
import cors from 'cors';
import quoteRoutes from './routes/quote.routes';
import { errorMiddleware } from './middleware/error.middleware';
import { loggerMiddleware } from './middleware/logger.middleware';
import { requestIdMiddleware } from './middleware/request-id.middleware';

const app = express();

app.use(express.json());
app.use(cors());

// Bonus Middlewares
app.use(requestIdMiddleware);
app.use(loggerMiddleware);

// Routes
app.use('/quotes', quoteRoutes);

// Global Error Handler
app.use(errorMiddleware);

export default app;