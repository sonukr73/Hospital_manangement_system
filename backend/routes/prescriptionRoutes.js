import express from 'express';
import {
    addPrescription,
    getPrescriptionById,
    getMyPrescriptions,
} from '../controllers/prescriptionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addPrescription);
router.route('/my').get(protect, getMyPrescriptions);
router.route('/:id').get(protect, getPrescriptionById);

export default router;
