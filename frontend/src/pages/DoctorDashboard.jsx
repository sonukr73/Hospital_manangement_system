import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthContext from "../context/AuthContext";
import { toast } from "react-toastify";

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data } = await api.get("/appointments/my");
            if (data.success) {
                setAppointments(data.data);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to load appointments");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/appointments/${id}/status`, { status });
            toast.success(`Appointment marked as ${status}`);
            fetchAppointments(); // Refresh list
        } catch (error) {
            toast.error("Update failed");
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-blue-600">Doctor Dashboard</h1>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">My Appointments</h2>
                {appointments.length === 0 ? (
                    <p className="text-gray-500">No appointments scheduled.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full table-auto">
                            <thead>
                                <tr className="bg-brand-light text-white text-left">
                                    <th className="px-6 py-3 rounded-tl-lg">Patient</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Time</th>
                                    <th className="px-6 py-3">Current Status</th>
                                    <th className="px-6 py-3 rounded-tr-lg">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((apt) => (
                                    <tr key={apt._id} className="border-b">
                                        <td className="px-4 py-2 font-medium">{apt.patientId?.name}</td>
                                        <td className="px-4 py-2">{new Date(apt.date).toLocaleDateString()}</td>
                                        <td className="px-4 py-2">{apt.time}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-sm ${apt.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                                apt.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {apt.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2">
                                            {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                                                <div className="space-x-2">
                                                    <button
                                                        onClick={() => navigate(`/prescribe/${apt._id}`)}
                                                        className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                                                    >
                                                        Prescribe
                                                    </button>
                                                    <button
                                                        onClick={() => updateStatus(apt._id, 'Cancelled')}
                                                        className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DoctorDashboard;
