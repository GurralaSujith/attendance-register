# Attendance Register

## Project Overview

Attendance Register is a backend application developed using Node.js, Express.js and MongoDB. It allows faculty members to create class sessions and manage student attendance.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- Postman

## Features

1. User registration and login.
2. Secure password hashing using bcrypt.
3. JWT-based authentication.
4. Role-based access control for students and faculty.
5. Faculty session management (Create, Read, Update and Delete).
6. Attendance marking for students.
7. Prevention of duplicate attendance records.
8. Attendance editing restricted to 24 hours after marking.
9. Faculty ownership verification for sessions.

## Project Structure

```text
attendance-register/
├── config/
│   └── db.js
├── controllers/
│   ├── attendanceController.js
│   ├── authController.js
│   ├── sessionController.js
│   └── userController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── Attendance.js
│   ├── Session.js
│   └── User.js
├── routers/
│   ├── attendanceRoutes.js
│   ├── authRoutes.js
│   ├── sessionRoutes.js
│   ├── testRoutes.js
│   └── userRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd attendance-register
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the development server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:5000
```

## API Endpoints

### User and Authentication

| Method | Endpoint              | Description     |
| ------ | --------------------- | --------------- |
| POST   | `/api/users/register` | Register a user |
| POST   | `/api/auth/login`     | Login           |

### Session Management

| Method | Endpoint            | Description      |
| ------ | ------------------- | ---------------- |
| POST   | `/api/sessions`     | Create a session |
| GET    | `/api/sessions`     | Get sessions     |
| PUT    | `/api/sessions/:id` | Update a session |
| DELETE | `/api/sessions/:id` | Delete a session |

### Attendance Management

| Method | Endpoint                              | Description            |
| ------ | ------------------------------------- | ---------------------- |
| POST   | `/api/attendance/sessions/:sessionId` | Mark attendance        |
| GET    | `/api/attendance/sessions/:sessionId` | Get session attendance |
| PUT    | `/api/attendance/:attendanceId`       | Update attendance      |

## Project Rules

- Only faculty members can create and manage their own sessions.
- Only the faculty assigned to a session can mark attendance.
- A student can have only one attendance record per session.
- Attendance can only be edited within 24 hours of initial marking.
- Sessions containing attendance records cannot be deleted.

## Testing

Postman is used to test the API endpoints, authentication, authorization, validation and attendance management.

## Database

MongoDB Atlas is used to store user details, session information and attendance records.
