import { Router } from 'express';
import { register, login, googleAuth, getCurrentUser, verifyEmail } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleAuth);
router.post('/verify-email', verifyEmail);
router.get('/me', authenticate, getCurrentUser);

export default router;
