import { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

import Spinner from "../components/Spinner";

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: "",
        date: "",
        time: "",
    });

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await api.get("/doctors");
                if (data.success) {
                    setDoctors(data.data);
                } else {
                    toast.error(data.message || "Failed to load doctors");
                }
            } catch (error) {
                toast.error("Failed to load doctors");
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await api.post("/appointments", formData);
            toast.success("Appointment Booked Successfully!");
            navigate("/dashboard");
        } catch (error) {
            toast.error(error.response?.data?.message || "Booking Failed");
        }
    };

    if (loading) return <Spinner />;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden md:flex">
                <div className="md:w-1/2 bg-brand-DEFAULT p-8 text-white flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-4">Book an Appointment</h2>
                    <p className="opacity-90 mb-6">Schedule a consultation with our experienced doctors. We are here to help you feel better.</p>
                    <div className="mt-auto">
                        <p className="text-sm opacity-75">MediCare+ Hospital</p>
                    </div>
                </div>

                <div className="md:w-1/2 p-8">
                    <form onSubmit={submitHandler} className="space-y-6">
                        {/* Doctor Selection */}
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Select Doctor</label>
                            <select
                                className="w-full border-gray-300 border rounded-lg p-3 focus:ring-2 focus:ring-brand-light focus:border-brand-DEFAULT transition"
                                value={formData.doctorId}
                                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                                required
                            >
                                <option value="">-- Choose a Doctor --</option>
                                {doctors.map((doc) => (
                                    <option key={doc._id} value={doc._id}>
                                        Dr. {doc.userId?.name} ({doc.specialization})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date Selection */}
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Date</label>
                            <input
                                type="date"
                                className="w-full border-gray-300 border rounded-lg p-3 focus:ring-2 focus:ring-brand-light focus:border-brand-DEFAULT transition"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>

                        {/* Time Selection */}
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Time</label>
                            <input
                                type="time"
                                className="w-full border-gray-300 border rounded-lg p-3 focus:ring-2 focus:ring-brand-light focus:border-brand-DEFAULT transition"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-brand-DEFAULT text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-dark transition duration-200 transform hover:scale-[1.02] shadow-md"
                        >
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
