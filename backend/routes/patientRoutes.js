import express from 'express';
import { getPatientHistory } from '../controllers/patientController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/history', protect, getPatientHistory);

export default router;
