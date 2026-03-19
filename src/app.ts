import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import noticeRoutes from './routes/noticeRoutes';
import categoryRoutes from './routes/categoryRoutes';
import userRoutes from './routes/userRoutes';
import { getDashboardStats, exportNoticesToCSV } from './controllers/dashboardController';
import { authenticate, authorize } from './middleware/authMiddleware';

const app: Application = express();

// Middleware
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: 'http://localhost:4200', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Admin dashboard routes (Protected)
app.get('/api/dashboard/stats', authenticate, authorize(['admin', 'publisher']), getDashboardStats);
app.get('/api/dashboard/export', authenticate, authorize(['admin']), exportNoticesToCSV);

// Routes
app.use('/api/notices', noticeRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);

// Basic error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

export default app;
