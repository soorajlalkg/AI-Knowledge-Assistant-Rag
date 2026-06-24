import { Router } from 'express';

import uploadRoute from './uploadRoute';
import chatRoute from './chatRoute';

const router = Router();

router.use('/upload', uploadRoute);
router.use('/chat', chatRoute);

export default router;
