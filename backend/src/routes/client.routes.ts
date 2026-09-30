import { Router } from 'express';
import * as clientController from '../controllers/client.controller';

const router = Router();

router.get('/clientes', clientController.index);
router.get('/clientes/:id', clientController.show);
router.post('/clientes', clientController.store);
router.put('/clientes/:id', clientController.update);
router.delete('/clientes/:id', clientController.destroy);

export default router;