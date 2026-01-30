import express from 'express';
import {
    addDoctor,
    getAllDoctors,
    getDoctorById,
} from '../controllers/doctorController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addDoctor).get(getAllDoctors);
router.route('/:id').get(getDoctorById);

export default router;
