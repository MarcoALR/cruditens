import { Router } from 'express';
import * as itemController from '../controllers/item.controller';

const router = Router();

router.get('/itens', itemController.index);
router.get('/itens/:id', itemController.show);
router.post('/itens', itemController.store);
router.put('/itens/:id', itemController.update);
router.delete('/itens/:id', itemController.destroy);

export default router;