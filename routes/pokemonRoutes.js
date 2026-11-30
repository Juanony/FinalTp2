import { Router } from 'express';
import pokemonController from '../controllers/pokemonController.js';

const router = Router();

router.get('/csv', pokemonController.generarCsv);

export default router;
