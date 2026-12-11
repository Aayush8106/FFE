import { Router } from 'express';
import type { Router as ExpressRouter } from 'express';
import { createFolderController , listFoldersController } from '../controllers/folder.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';

const router: ExpressRouter = Router();

router.post('/', requireAuth, createFolderController);
router.get('/', requireAuth, listFoldersController);

export default router;