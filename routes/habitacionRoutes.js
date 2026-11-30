import { Router } from 'express';
import habitacionController from '../controllers/habitacionController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/', habitacionController.crear);
router.get('/', habitacionController.listar);
router.get('/:id', habitacionController.obtenerPorId);
router.put('/:id', authMiddleware, habitacionController.actualizar);
router.delete('/:id', authMiddleware, habitacionController.eliminar);

export default router;
