import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema(
    {
        appointmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
            required: true,
        },
        medicines: [
            {
                name: { type: String, required: true },
                dosage: { type: String, required: true },
                frequency: { type: String, required: true },
                days: { type: String, required: true },
            },
        ],
        instructions: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

const Prescription = mongoose.model("Prescription", prescriptionSchema);
export default Prescription;
