import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import 'colors';
import User from "./models/userModel.js";
import Doctor from "./models/doctorModel.js";
import Patient from "./models/patientModel.js";
import Appointment from "./models/appointmentModel.js";
import MedicalRecord from "./models/medicalRecordModel.js";
import Bill from "./models/billModel.js"; // Ensure this matches the updated model
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Bill.deleteMany();
        await MedicalRecord.deleteMany();
        await Appointment.deleteMany();
        await Patient.deleteMany();
        await Doctor.deleteMany();
        await User.deleteMany();

        console.log("Data Destroyed...".red.inverse);

        // Create Users
        const users = await User.insertMany([
            {
                name: "Admin User",
                email: "admin@example.com",
                password: "password123",
                role: "admin",
                phone: "1234567890",
                gender: "Male",
            },
            {
                name: "John Doe",
                email: "patient1@example.com",
                password: "password123",
                role: "patient",
                phone: "0987654321",
                gender: "Male",
            },
            {
                name: "Jane Smith",
                email: "patient2@example.com",
                password: "password123",
                role: "patient",
                phone: "1122334455",
                gender: "Female",
            },
            {
                name: "Dr. Alice Williams",
                email: "doctor1@example.com",
                password: "password123",
                role: "doctor",
                phone: "5566778899",
                gender: "Female",
            },
            {
                name: "Dr. Bob Brown",
                email: "doctor2@example.com",
                password: "password123",
                role: "doctor",
                phone: "6677889900",
                gender: "Male",
            },
            {
                name: "Dr. Charlie Davis",
                email: "doctor3@example.com",
                password: "password123",
                role: "doctor",
                phone: "7788990011",
                gender: "Male",
            },
            {
                name: "Dr. Diana Evans",
                email: "doctor4@example.com",
                password: "password123",
                role: "doctor",
                phone: "8899001122",
                gender: "Female",
            },
            {
                name: "Dr. Ethan Foster",
                email: "doctor5@example.com",
                password: "password123",
                role: "doctor",
                phone: "9900112233",
                gender: "Male",
            },
        ]);

        const adminUser = users[0];
        const patient1 = users[1];
        const patient2 = users[2];
        const doctorUser1 = users[3];
        const doctorUser2 = users[4];
        const doctorUser3 = users[5];
        const doctorUser4 = users[6];
        const doctorUser5 = users[7];

        // Create Doctors Profiles
        const doctors = await Doctor.insertMany([
            {
                userId: doctorUser1._id,
                specialization: "Cardiologist",
                experience: 10,
                feesPerConsultation: 100,
                availability: [{ day: "Monday", startTime: "09:00", endTime: "17:00" }],
            },
            {
                userId: doctorUser2._id,
                specialization: "Dermatologist",
                experience: 8,
                feesPerConsultation: 80,
                availability: [{ day: "Tuesday", startTime: "10:00", endTime: "18:00" }],
            },
            {
                userId: doctorUser3._id,
                specialization: "Pediatrician",
                experience: 12,
                feesPerConsultation: 90,
                availability: [{ day: "Wednesday", startTime: "09:00", endTime: "14:00" }],
            },
            {
                userId: doctorUser4._id,
                specialization: "Orthopedist",
                experience: 15,
                feesPerConsultation: 120,
                availability: [{ day: "Thursday", startTime: "11:00", endTime: "19:00" }],
            },
            {
                userId: doctorUser5._id,
                specialization: "Neurologist",
                experience: 20,
                feesPerConsultation: 150,
                availability: [{ day: "Friday", startTime: "08:00", endTime: "16:00" }],
            },
        ]);

        // Create Appointments
        await Appointment.insertMany([
            {
                patientId: patient1._id,
                doctorId: doctors[0]._id, // Note: Appointment schema might expect Doctor ID (Profile) or User ID? 
                // Checks Schema: doctorId: ref "Doctor". So it expects Doctor Profile ID. Correct.
                date: new Date(),
                time: "10:00",
                status: "Scheduled",
            },
            {
                patientId: patient2._id,
                doctorId: doctors[1]._id,
                date: new Date(new Date().setDate(new Date().getDate() + 1)),
                time: "11:00",
                status: "Pending",
            },
        ]);

        console.log("Data Imported!".green.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Bill.deleteMany();
        await MedicalRecord.deleteMany();
        await Appointment.deleteMany();
        await Patient.deleteMany();
        await Doctor.deleteMany();
        await User.deleteMany();

        console.log("Data Destroyed!".red.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

if (process.argv[2] === "-d") {
    destroyData();
} else {
    importData();
}
