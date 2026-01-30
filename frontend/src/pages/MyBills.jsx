import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const MyBills = () => {
    const [bills, setBills] = useState([]);

    useEffect(() => {
        const fetchBills = async () => {
            try {
                const { data } = await api.get("/bills/my");
                if (data.success) {
                    setBills(data.data);
                }
            } catch (error) {
                toast.error("Failed to load bills");
            }
        };
        fetchBills();
    }, []);

    const payBill = async (id) => {
        try {
            await api.put(`/bills/${id}/pay`);
            toast.success("Bill Paid Successfully");
            // Refresh
            const { data } = await api.get("/bills/my");
            if (data.success) {
                setBills(data.data);
            }
        } catch (error) {
            toast.error("Payment failed");
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-blue-600">My Bills</h1>
            <div className="bg-white p-6 rounded shadow-md">
                {bills.length === 0 ? (
                    <p>No bills found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full table-auto">
                            <thead>
                                <tr className="bg-brand-light text-white text-left">
                                    <th className="px-6 py-3 rounded-tl-lg">Date</th>
                                    <th className="px-6 py-3">Doctor</th>
                                    <th className="px-6 py-3">Consultation</th>
                                    <th className="px-6 py-3">Medicines</th>
                                    <th className="px-6 py-3">Total</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 rounded-tr-lg">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bills.map((bill) => (
                                    <tr key={bill._id} className="border-b hover:bg-gray-50 transition">
                                        <td className="px-6 py-4">{new Date(bill.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 font-medium">Dr. {bill.doctorId?.userId?.name || 'Unknown'}</td>
                                        <td className="px-4 py-2">${bill.consultationFee}</td>
                                        <td className="px-4 py-2">${bill.medicineCharges}</td>
                                        <td className="px-4 py-2 font-bold">${bill.totalAmount}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-sm ${bill.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {bill.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2">
                                            {bill.status !== 'Paid' && (
                                                <button
                                                    onClick={() => payBill(bill._id)}
                                                    className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                                                >
                                                    Pay Now
                                                </button>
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

export default MyBills;
