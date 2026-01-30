import Doctor from '../models/doctorModel.js';
import User from '../models/userModel.js';

// @desc    Add a new doctor (Admin only)
// @route   POST /api/doctors
// @access  Private/Admin
const addDoctor = async (req, res) => {
    try {
        const {
            userId,
            specialization,
            experience,
            feesPerConsultation,
            availability,
        } = req.body;

        // Check if user exists and is a doctor
        const user = await User.findById(userId);
        if (!user || user.role !== 'doctor') {
            return res.status(400).json({ success: false, message: 'User not found or is not a doctor' });
        }

        const doctor = await Doctor.create({
            userId,
            specialization,
            experience,
            feesPerConsultation,
            availability,
        });

        res.status(201).json({ success: true, data: doctor });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find({}).populate('userId', 'name email phone');
        res.json({ success: true, data: doctors });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).populate(
            'userId',
            'name email phone'
        );

        if (doctor) {
            res.json({ success: true, data: doctor });
        } else {
            res.status(404).json({ success: false, message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { addDoctor, getAllDoctors, getDoctorById };
