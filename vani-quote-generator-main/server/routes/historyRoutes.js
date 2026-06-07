import express from 'express';
import { getHistory, getHistoryById, deleteHistory } from '../controllers/historyController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getHistory);
router.get('/:id', authMiddleware, getHistoryById);
router.delete('/:id', authMiddleware, deleteHistory);

export default router;
