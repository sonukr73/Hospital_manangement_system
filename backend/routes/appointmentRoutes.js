import express from 'express';
import {
    bookAppointment,
    getMyAppointments,
    getAllAppointments,
    updateAppointmentStatus,
} from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protect, bookAppointment)
    .get(protect, getAllAppointments);

router.route('/my').get(protect, getMyAppointments);
router.route('/:id/status').put(protect, updateAppointmentStatus);

export default router;
