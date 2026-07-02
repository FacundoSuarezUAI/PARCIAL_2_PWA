import { Router } from 'express';
import * as productoController from '../controllers/producto.controller.js';

const router = Router();

router.get('/', productoController.obtenerTodos);
router.get('/:id', productoController.obtenerPorId);
router.post('/', productoController.crear);
router.delete('/:id', productoController.eliminar);

export default router;