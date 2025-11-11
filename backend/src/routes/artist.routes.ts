import { Router } from 'express';
import { getArtistDashboard, updateArtistProfile } from '../controllers/artist.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ARTIST', 'ADMIN'));

router.get('/dashboard', getArtistDashboard);
router.put('/profile', updateArtistProfile);

export default router;
