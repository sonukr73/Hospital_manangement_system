import Bill from '../models/billModel.js';
import Appointment from '../models/appointmentModel.js';
import Doctor from '../models/doctorModel.js';

// @desc    Generate a Bill for an Completed Appointment
// @route   POST /api/bills
// @access  Private (Admin/Doctor)
const createBill = async (req, res) => {
    try {
        const { appointmentId, medicineCharges } = req.body;

        // 1. Find Appointment
        const appointment = await Appointment.findById(appointmentId);
        if (!appointment) {
            return res.status(404).json({ success: false, message: 'Appointment not found' });
        }

        if (appointment.status !== 'Completed') {
            return res.status(400).json({ success: false, message: 'Can only generate bill for completed appointments' });
        }

        // 2. Check if bill already exists
        const existingBill = await Bill.findOne({ appointmentId });
        if (existingBill) {
            return res.status(400).json({ success: false, message: 'Bill already generated for this appointment' });
        }

        // 3. Get Doctor Fees
        const doctor = await Doctor.findById(appointment.doctorId);
        const consultationFee = doctor.feesPerConsultation || 0;
        const totalAmount = consultationFee + (Number(medicineCharges) || 0);

        // 4. Create Bill
        const bill = await Bill.create({
            appointmentId,
            patientId: appointment.patientId, // Ensure this is User ID
            doctorId: appointment.doctorId,
            consultationFee,
            medicineCharges: Number(medicineCharges) || 0,
            totalAmount,
        });

        res.status(201).json({ success: true, data: bill });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get Bill by ID
// @route   GET /api/bills/:id
// @access  Private
const getBillById = async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id)
            .populate('patientId', 'name email')
            .populate('doctorId')
            .populate('appointmentId');

        if (bill) {
            res.json({ success: true, data: bill });
        } else {
            res.status(404).json({ success: false, message: 'Bill not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Pay Bill
// @route   PUT /api/bills/:id/pay
// @access  Private (Patient/Admin)
const updateBillStatus = async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id);

        if (bill) {
            bill.status = 'Paid';
            bill.paymentDate = Date.now();
            const updatedBill = await bill.save();
            res.json({ success: true, data: updatedBill });
        } else {
            res.status(404).json({ success: false, message: 'Bill not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get My Bills (Patient)
// @route   GET /api/bills/my
// @access  Private (Patient)
const getMyBills = async (req, res) => {
    try {
        const bills = await Bill.find({ patientId: req.user._id })
            .sort({ createdAt: -1 });
        res.json({ success: true, data: bills });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { createBill, getBillById, updateBillStatus, getMyBills };
