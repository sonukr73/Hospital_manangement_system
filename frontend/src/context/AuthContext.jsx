import { createContext, useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in (optional: verify with backend or check local state)
    // Since we use HttpOnly cookies, we can't read the token, but we can store user info in localStorage 
    // OR verify with an API call like /api/users/profile on mount.
    // For simplicity + security, we'll rely on local user info + API error handling.

    useEffect(() => {
        const storedUser = localStorage.getItem("userInfo");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post("/users/login", { email, password });
            if (data.success) {
                setUser(data.data);
                localStorage.setItem("userInfo", JSON.stringify(data.data));
                toast.success("Login Successful");
                return true;
            } else {
                toast.error(data.message || "Login Failed");
                return false;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login Failed");
            return false;
        }
    };

    const register = async (userData) => {
        try {
            const { data } = await api.post("/users/register", userData);
            if (data.success) {
                setUser(data.data);
                localStorage.setItem("userInfo", JSON.stringify(data.data));
                toast.success("Registration Successful");
                return true;
            } else {
                toast.error(data.message || "Registration Failed");
                return false;
            }
        } catch (error) {
            console.error("Registration Error:", error); // DEBUG LOG
            console.error("Response Data:", error.response?.data); // DEBUG LOG
            toast.error(error.response?.data?.message || "Registration Failed");
            return false;
        }
    };

    const logout = async () => {
        try {
            await api.post("/users/logout");
            setUser(null);
            localStorage.removeItem("userInfo");
            toast.success("Logged out");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
