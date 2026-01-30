import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const MedicalRecords = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await api.get("/patients/history");
                if (data.success) {
                    setHistory(data.data);
                }
            } catch (error) {
                toast.error("Failed to load medical records");
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-blue-600">Medical History</h1>

            <div className="relative border-l-4 border-brand-light ml-4">
                {history.length === 0 && <p className="ml-6 text-gray-500">No medical records found.</p>}

                {history.map((item, index) => (
                    <div key={index} className="mb-8 ml-6">
                        <div className="absolute w-4 h-4 bg-brand-DEFAULT rounded-full -left-2.5 border border-white"></div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition">
                            <div className="flex justify-between items-center mb-3">
                                <span className={`font-bold text-xs uppercase px-2 py-1 rounded-full ${item.type === 'Appointment' ? 'bg-blue-100 text-blue-800' :
                                    item.type === 'Prescription' ? 'bg-teal-100 text-teal-800' :
                                        'bg-purple-100 text-purple-800'
                                    }`}>
                                    {item.type}
                                </span>
                                <span className="text-gray-500 text-sm">
                                    {new Date(item.date).toDateString()}
                                </span>
                            </div>

                            <div className="mt-2">
                                {item.type === 'Appointment' && (
                                    <>
                                        <p className="font-semibold">Dr. {item.doctorId?.userId?.name || 'Doctor'}</p>
                                        <p className="text-gray-600">Status: {item.status}</p>
                                    </>
                                )}
                                {item.type === 'Prescription' && (
                                    <>
                                        <p className="font-semibold">Medicines Prescribed:</p>
                                        <ul className="list-disc ml-5">
                                            {item.medicines.map((med, i) => (
                                                <li key={i}>{med.name} ({med.dosage})</li>
                                            ))}
                                        </ul>
                                        {item.instructions && <p className="mt-1 text-sm italic">Note: {item.instructions}</p>}
                                    </>
                                )}
                                {item.type === 'Bill' && (
                                    <>
                                        <p className="font-semibold">Invoice: ${item.totalAmount}</p>
                                        <p className="text-gray-600">Status: {item.status}</p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MedicalRecords;
