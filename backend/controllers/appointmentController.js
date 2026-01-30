import Appointment from '../models/appointmentModel.js';

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time } = req.body;

        // Check if the doctor is already booked at this time
        const existingAppointment = await Appointment.findOne({
            doctorId,
            date,
            time,
            status: { $ne: 'Cancelled' } // Allow booking if previous was cancelled
        });

        if (existingAppointment) {
            return res.status(400).json({ success: false, message: 'Time slot already booked' });
        }

        const appointment = await Appointment.create({
            patientId: req.user._id,
            doctorId,
            date,
            time,
        });

        if (appointment) {
            res.status(201).json({ success: true, data: appointment });
        } else {
            res.status(400).json({ success: false, message: 'Invalid appointment data' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get my appointments (Patient & Doctor)
// @route   GET /api/appointments/my
// @access  Private
const getMyAppointments = async (req, res) => {
    try {
        let appointments;

        if (req.user.role === 'patient') {
            appointments = await Appointment.find({ patientId: req.user._id })
                .populate('doctorId')
                .populate('patientId', 'name email phone gender') // Added populate patientId for context if needed
                .sort({ date: -1 });
        } else if (req.user.role === 'doctor') {
            // Find the doctor profile associated with this user
            const doctor = await Doctor.findOne({ userId: req.user._id });
            if (!doctor) {
                return res.status(404).json({ success: false, message: 'Doctor profile not found' });
            }
            appointments = await Appointment.find({ doctorId: doctor._id })
                .populate('patientId', 'name email phone gender dob')
                .sort({ date: -1 });
        } else {
            return res.status(400).json({ success: false, message: 'Not authorized' });
        }

        res.json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update appointment status (Doctor)
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor)
const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findById(req.params.id);

        if (appointment) {
            appointment.status = status;
            const updatedAppointment = await appointment.save();
            res.json({ success: true, data: updatedAppointment });
        } else {
            res.status(404).json({ success: false, message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all appointments (Admin)
// @route   GET /api/appointments
// @access  Private (Admin)
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({})
            .populate('patientId', 'name email')
            .populate('doctorId');
        res.json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


export {
    bookAppointment,
    getMyAppointments,
    getAllAppointments,
    updateAppointmentStatus
};
