# MediCare+ | Hospital Management System
### Final Year Project - MERN Stack

![MediCare+ Banner](https://via.placeholder.com/1000x300?text=MediCare+Hospital+Management+System)

## 🏥 Project Overview
**MediCare+** is a comprehensive, web-based Hospital Management System designed to streamline healthcare operations. It bridges the gap between doctors and patients by offering digital appointment booking, medical record management, and billing services.

This project was built to demonstrate a production-ready Full Stack application with secure authentication, role-based access control, and a responsive UI.

## 🚀 Usage Features
-   **Patient Portal**: Register, Book Appointments, View Medical History, Pay Bills.
-   **Doctor Dashboard**: View Daily Schedule, Manage Appointments, Prescribe Medicine.
-   **Admin Control**: Manage Users, Doctors, and System Settings.
-   **Security**: JWT Authentication (HttpOnly Cookies), Password Hashing (Bcrypt).

## 🛠 Tech Stack
| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | Fast, component-based UI |
| **Styling** | Tailwind CSS | Modern, utility-first styling |
| **Backend** | Node.js + Express | Scalable REST API |
| **Database** | MongoDB Atlas | Cloud NoSQL Database |
| **Auth** | JWT + Cookie | Secure constraints-based auth |

## 📂 Folder Structure
```bash
Hospital_Management_System/
├── backend/            # API, Models, Controllers, Config
│   ├── config/         # DB Connection
│   ├── controllers/    # Logic for routes
│   ├── middleware/     # Auth & Error middlewares
│   ├── models/         # Mongoose Schemas
│   ├── routes/         # API Routes
│   └── server.js       # Entry point
├── frontend/           # React App
│   ├── src/
│   │   ├── components/ # Reusable UI components (Navbar, Layout)
│   │   ├── context/    # Global State (AuthContext)
│   │   ├── pages/      # Views (Dashboard, Login, Booking)
│   │   └── main.jsx    # Entry point
└── README.md           # Documentation
```

## ⚙️ Setup & Installation
Follow these steps to run the project locally.

### 1. Backend Setup
```bash
cd backend
npm install
# Create .env file with:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔗 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/users/login` | Authenticate User |
| **POST** | `/api/users/register` | Register New Patient |
| **GET** | `/api/doctors` | List All Doctors |
| **POST** | `/api/appointments` | Book Appointment |
| **GET** | `/api/patients/history` | Get Medical Records |

## 👨‍💻 Author
**Sonu Kumar**
*Final Year Version - 2026*
