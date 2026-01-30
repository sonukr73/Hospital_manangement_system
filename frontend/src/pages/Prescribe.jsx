import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

const Prescribe = () => {
    const { appointmentId } = useParams();
    const navigate = useNavigate();

    const [medicines, setMedicines] = useState([
        { name: "", dosage: "", frequency: "1-0-1", days: "3" }
    ]);
    const [instructions, setInstructions] = useState("");

    const handleMedicineChange = (index, field, value) => {
        const newMedicines = [...medicines];
        newMedicines[index][field] = value;
        setMedicines(newMedicines);
    };

    const addMedicine = () => {
        setMedicines([...medicines, { name: "", dosage: "", frequency: "", days: "" }]);
    };

    const removeMedicine = (index) => {
        const newMedicines = [...medicines];
        newMedicines.splice(index, 1);
        setMedicines(newMedicines);
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post("/prescriptions", {
                appointmentId,
                medicines,
                instructions
            });
            if (data.success) {
                toast.success("Prescription Sent!");
                navigate("/dashboard");
            } else {
                toast.error(data.message || "Failed to send prescription");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send prescription");
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6 text-blue-600">Write Prescription</h1>

            <form onSubmit={submitHandler} className="bg-white p-6 rounded shadow-md">
                <h3 className="font-bold mb-4">Medicines</h3>

                {medicines.map((med, index) => (
                    <div key={index} className="flex gap-2 mb-4">
                        <input
                            placeholder="Medicine Name"
                            className="border p-2 rounded flex-1"
                            value={med.name}
                            onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                            required
                        />
                        <input
                            placeholder="Dosage (e.g. 500mg)"
                            className="border p-2 rounded w-32"
                            value={med.dosage}
                            onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                            required
                        />
                        <input
                            placeholder="Freq (1-0-1)"
                            className="border p-2 rounded w-24"
                            value={med.frequency}
                            onChange={(e) => handleMedicineChange(index, "frequency", e.target.value)}
                            required
                        />
                        <input
                            placeholder="Days"
                            className="border p-2 rounded w-20"
                            value={med.days}
                            onChange={(e) => handleMedicineChange(index, "days", e.target.value)}
                            required
                        />
                        {medicines.length > 1 && (
                            <button type="button" onClick={() => removeMedicine(index)} className="text-red-500 font-bold px-2">X</button>
                        )}
                    </div>
                ))}

                <button type="button" onClick={addMedicine} className="bg-gray-200 px-4 py-2 rounded text-sm mb-6">
                    + Add Medicine
                </button>

                <div className="mb-6">
                    <label className="block font-bold mb-2">Instructions / Diagnosis</label>
                    <textarea
                        className="w-full border p-2 rounded h-24"
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        placeholder="e.g. Drink plenty of water. diagnosis: Viral Fever."
                    ></textarea>
                </div>

                <button type="submit" className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700">
                    Submit Prescription
                </button>
            </form>
        </div>
    );
};

export default Prescribe;
