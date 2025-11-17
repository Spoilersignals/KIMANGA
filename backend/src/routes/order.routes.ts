import { Router } from 'express';
import {
  getOrders,
  getOrderById,
  createOrder,
  approveOrder,
  trackOrder,
  confirmPayment,
} from '../controllers/order.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/', createOrder);
router.put('/:id/approve', approveOrder);
router.get('/:id/track', trackOrder);
router.post('/:id/confirm-payment', confirmPayment);

export default router;
