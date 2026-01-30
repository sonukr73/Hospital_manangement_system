import Appointment from '../models/appointmentModel.js';
import Prescription from '../models/prescriptionModel.js';
import Bill from '../models/billModel.js';

// @desc    Get complete medical history of patient
// @route   GET /api/patients/history
// @access  Private (Patient)
const getPatientHistory = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user._id })
            .populate('doctorId')
            .lean();

        // Get IDs to fetch related items
        const appointmentIds = appointments.map(a => a._id);

        const prescriptions = await Prescription.find({ appointmentId: { $in: appointmentIds } }).lean();
        const bills = await Bill.find({ appointmentId: { $in: appointmentIds } }).lean();

        // Combine and tag them
        const history = [
            ...appointments.map(a => ({ ...a, type: 'Appointment', date: a.date })),
            ...prescriptions.map(p => ({ ...p, type: 'Prescription', date: p.createdAt })), // usage of createdAt as date
            ...bills.map(b => ({ ...b, type: 'Bill', date: b.createdAt }))
        ];

        // Sort by date descending (newest first)
        history.sort((a, b) => new Date(b.date) - new Date(a.date));

        res.json({ success: true, data: history });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

export { getPatientHistory };
