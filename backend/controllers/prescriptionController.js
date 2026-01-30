import Prescription from '../models/prescriptionModel.js';
import Appointment from '../models/appointmentModel.js';

// @desc    Create new prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
const addPrescription = async (req, res) => {
    try {
        const { appointmentId, medicines, instructions } = req.body;

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            res.status(404).json({ success: false, message: 'Appointment not found' });
            return;
        }

        if (appointment.status === 'Cancelled') {
            res.status(400).json({ success: false, message: 'Cannot prescribe for cancelled appointment' });
            return;
        }

        const prescription = await Prescription.create({
            appointmentId,
            medicines,
            instructions,
        });

        if (prescription) {
            // Auto-complete the appointment
            appointment.status = 'Completed';
            await appointment.save();

            res.status(201).json({ success: true, data: prescription });
        } else {
            res.status(400).json({ success: false, message: 'Invalid prescription data' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get prescription by ID
// @route   GET /api/prescriptions/:id
// @access  Private
const getPrescriptionById = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id).populate({
            path: 'appointmentId',
            populate: { path: 'patientId doctorId', select: 'name email specialization' }
        });

        if (prescription) {
            res.json({ success: true, data: prescription });
        } else {
            res.status(404).json({ success: false, message: 'Prescription not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get prescriptions for a specific patient (History)
// @route   GET /api/prescriptions/patient/:patientId
// @access  Private (Doctor/Admin/Patient)
const getMyPrescriptions = async (req, res) => {
    try {
        // Complex query: Find appointments of this user first
        const appointments = await Appointment.find({ patientId: req.user._id });
        const appointmentIds = appointments.map(a => a._id);

        const prescriptions = await Prescription.find({ appointmentId: { $in: appointmentIds } })
            .populate({
                path: 'appointmentId',
                populate: { path: 'doctorId', select: 'specialization' }
            });

        res.json({ success: true, data: prescriptions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { addPrescription, getPrescriptionById, getMyPrescriptions };
