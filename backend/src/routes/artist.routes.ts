import { Router } from 'express';
import { getArtistDashboard, updateArtistProfile, getArtistOrders, getArtistOrderById } from '../controllers/artist.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ARTIST', 'ADMIN'));

router.get('/dashboard', getArtistDashboard);
router.put('/profile', updateArtistProfile);
router.get('/orders', getArtistOrders);
router.get('/orders/:id', getArtistOrderById);

export default router;
