import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import DoctorDashboard from "./DoctorDashboard";

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    if (user?.role === 'doctor') {
        return <DoctorDashboard />;
    }

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Welcome back, <span className="text-brand-DEFAULT">{user?.name}</span>
                </h1>
                <p className="text-gray-600 mt-2">Here is your health overview.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {user?.role === 'patient' && (
                    <>
                        <div
                            onClick={() => navigate("/book-appointment")}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition duration-200 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4 text-brand-DEFAULT">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800">Book Appointment</h3>
                            <p className="text-gray-500 text-sm mt-2">Schedule a visit with our top doctors.</p>
                        </div>

                        <div
                            onClick={() => navigate("/medical-records")}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition duration-200 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-full mb-4 text-primary-DEFAULT">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800">Medical Records</h3>
                            <p className="text-gray-500 text-sm mt-2">View your diagnosis and prescriptions.</p>
                        </div>

                        <div
                            onClick={() => navigate("/my-bills")}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition duration-200 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4 text-purple-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l2.385-1.966a.25.25 0 01.321 0l3.032 2.426a.25.25 0 00.31 0l3.111-2.669a.25.25 0 01.326.01L19 21z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800">My Bills</h3>
                            <p className="text-gray-500 text-sm mt-2">Track payments and invoices.</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
