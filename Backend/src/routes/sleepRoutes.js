import { Router } from 'express';
import { getSleepLogs, createSleepLog } from '../controllers/sleepController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticateToken, getSleepLogs);
router.post('/', authenticateToken, createSleepLog);

export default router;
