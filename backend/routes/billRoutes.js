import express from 'express';
import {
    createBill,
    getBillById,
    updateBillStatus,
    getMyBills
} from '../controllers/billController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createBill);
router.route('/my').get(protect, getMyBills);
router.route('/:id').get(protect, getBillById);
router.route('/:id/pay').put(protect, updateBillStatus);

export default router;
