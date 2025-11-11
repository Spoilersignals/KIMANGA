import { Router } from 'express';
import { getGarments, getGarmentById } from '../controllers/garment.controller';

const router = Router();

router.get('/', getGarments);
router.get('/:id', getGarmentById);

export default router;
