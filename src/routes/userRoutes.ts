import { Router } from 'express';
import { login, register } from '../controllers/userController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

// Public
router.post('/login', login);

// Admin-only (Authenticated)
router.post('/register', authenticate, authorize(['admin']), register);

// Get current user (Authenticated)
router.get('/me', authenticate, (req: any, res) => {
  res.json(req.user);
});

export default router;
