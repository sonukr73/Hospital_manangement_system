import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    withCredentials: true, // Important: Sends cookies (JWT) with requests
    headers: {
        "Content-Type": "application/json",
    },
});

// Add a response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Not authorized - clear local storage and redirect to login
            localStorage.removeItem("userInfo");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;
