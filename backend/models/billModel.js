import mongoose from "mongoose";

const billSchema = new mongoose.Schema(
    {
        appointmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
            required: true,
        },
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true,
        },
        consultationFee: {
            type: Number,
            required: true,
        },
        medicineCharges: {
            type: Number,
            default: 0,
        },
        totalAmount: {
            type: Number,
            required: true,
        },
        status: {
            type: String, // 'Pending', 'Paid'
            default: 'Pending',
        },
        paymentDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

const Bill = mongoose.model("Bill", billSchema);
export default Bill;
