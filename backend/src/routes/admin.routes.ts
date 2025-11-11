import { Router } from 'express';
import {
  getUsers,
  getAllOrders,
  updateOrderStatus,
  getReports,
  createGarment,
  updateGarment,
  deleteGarment,
} from '../controllers/admin.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/users', getUsers);
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.get('/reports', getReports);
router.post('/garments', createGarment);
router.put('/garments/:id', updateGarment);
router.delete('/garments/:id', deleteGarment);

export default router;
