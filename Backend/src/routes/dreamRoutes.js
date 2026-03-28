import { Router } from 'express';
import { getDreams, createDream } from '../controllers/dreamController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticateToken, getDreams);
router.post('/', authenticateToken, createDream);

export default router;
