import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        bloodGroup: {
            type: String,
            required: true,
        },
        dob: {
            type: Date,
            required: true,
        },
        allergies: [
            {
                type: String,
            },
        ],
        medicalHistory: [
            {
                type: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
