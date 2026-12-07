import express from 'express';
import {
  createPopulation,
  deletePopulation,
  getPopulation,
  updatePopulation,
} from '../controller/populationController.js';

const router = express.Router();

router.get('/population', getPopulation);
router.post('/create-population', createPopulation);
router.delete('/delete-population', deletePopulation);
router.put('/update-population', updatePopulation);

export default router;