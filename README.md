# Hospital Management System - MERN Stack

A professional full-stack Hospital Management System built with MongoDB, Express.js, React, and Node.js featuring modern UI/UX design.

## ✨ Key Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (Admin, Doctor, Patient)
- Password encryption with bcryptjs
- Protected routes and API endpoints

### 👨‍⚕️ Doctor Dashboard
- Real-time appointment management
- Patient information overview with avatars
- Add diagnosis and prescriptions
- Appointment status tracking (Pending, Confirmed, Completed)
- Statistics dashboard with appointment metrics
- Toast notifications for actions

### 🏥 Patient Dashboard
- Book appointments with available doctors
- View appointment history with status
- Cancel pending appointments
- View prescriptions and diagnoses
- Doctor selection with specialization
- Date and time picker for appointments

### 👑 Admin Dashboard
- System statistics overview (Patients, Doctors, Appointments)
- User management with search and filters
- View and manage user inquiries
- Delete users functionality
- Real-time data updates
- Role-based user filtering

### 🗺️ Interactive Features
- Hospital location maps using Leaflet
- Click markers for hospital details
- Responsive map interface

### 📧 Inquiry System
- Public contact form
- Admin inquiry management
- Status tracking (New, In-Progress, Resolved)
- Email and phone contact collection

### 🎨 Modern UI/UX
- Gradient backgrounds and cards
- Smooth animations and transitions
- Icon integration (React Icons)
- Toast notifications for user feedback
- Responsive design for all devices
- Avatar components for users
- Status badges with color coding
- Empty state designs

### ⚡ Real-Time Updates
- Socket.io integration
- Live appointment notifications
- Instant dashboard updates

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Socket.io for real-time updates
- bcryptjs for password hashing

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- React Leaflet for maps
- Socket.io client

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_management
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on http://localhost:3000

## Default User Roles

Create users via the registration page or API:

- **Admin**: Full system access
- **Doctor**: Manage appointments, add prescriptions
- **Patient**: Book appointments, view medical records

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get user profile
- PUT `/api/auth/profile` - Update profile

### Appointments
- POST `/api/appointments` - Create appointment
- GET `/api/appointments` - Get appointments
- PUT `/api/appointments/:id` - Update appointment
- DELETE `/api/appointments/:id` - Delete appointment

### Admin
- GET `/api/admin/users` - Get all users
- GET `/api/admin/users/:role` - Get users by role
- PUT `/api/admin/users/:id` - Update user
- DELETE `/api/admin/users/:id` - Delete user
- GET `/api/admin/stats` - Get dashboard statistics

### Inquiries
- POST `/api/inquiries` - Create inquiry
- GET `/api/inquiries` - Get all inquiries (Admin only)
- PUT `/api/inquiries/:id` - Update inquiry (Admin only)

### Locations
- GET `/api/locations` - Get hospital locations
- POST `/api/locations` - Create location (Admin only)
- PUT `/api/locations/:id` - Update location (Admin only)

## Project Structure

```
HM SYSTEM/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── appointmentController.js
│   │   ├── adminController.js
│   │   ├── inquiryController.js
│   │   └── locationController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Appointment.js
│   │   ├── Inquiry.js
│   │   └── HospitalLocation.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── inquiryRoutes.js
│   │   └── locationRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── HospitalMap.js
│   │   │   └── InquiryForm.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── DoctorDashboard.js
│   │   │   └── PatientDashboard.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Features in Detail

### Admin Dashboard
- View system statistics (patients, doctors, appointments)
- Manage all users (create, update, delete)
- Handle user inquiries
- Real-time appointment updates

### Doctor Dashboard
- View assigned appointments
- Confirm/cancel appointments
- Add diagnosis and prescriptions
- Real-time notifications

### Patient Dashboard
- Book appointments with doctors
- View appointment history
- See prescriptions and diagnoses
- Track appointment status

### Interactive Maps
- View hospital locations on map
- Click markers for hospital details
- Integrated with Leaflet.js

### Inquiry System
- Public inquiry form
- Admin can view and respond
- Status tracking (new, in-progress, resolved)

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Protected API routes
- Secure HTTP headers

## Future Enhancements

- Email notifications
- Payment integration
- Medical records upload
- Video consultation
- SMS reminders
- Advanced analytics

## License

MIT License
