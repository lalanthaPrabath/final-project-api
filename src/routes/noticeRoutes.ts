import { Router } from 'express';
import { getNotices, getNoticeById, createNotice, updateNotice, deleteNotice } from '../controllers/noticeController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

// Public
router.get('/', getNotices);
router.get('/:id', getNoticeById);

// Admin-only (Authenticated)
router.post('/', authenticate, authorize(['admin', 'publisher']), createNotice);
router.put('/:id', authenticate, authorize(['admin', 'publisher']), updateNotice);
router.delete('/:id', authenticate, authorize(['admin']), deleteNotice);

export default router;
