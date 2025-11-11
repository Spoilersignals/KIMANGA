import { Router } from 'express';
import {
  getTemplates,
  getTemplateById,
  createTemplate,
  downloadTemplate,
} from '../controllers/template.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getTemplates);
router.get('/:id', getTemplateById);
router.post('/', authenticate, authorize('ARTIST', 'ADMIN'), createTemplate);
router.post('/:id/download', authenticate, downloadTemplate);

export default router;
