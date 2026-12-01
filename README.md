# Mentor and Student Management System

A REST API built using **Node.js, Express.js, and MongoDB** to manage mentors, students, mentor assignments, and previous mentor history.

## Tech Stack & Concepts
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## Features
- Create mentors and students
- Assign multiple students to a mentor
- Retrieve unassigned students
- Assign or change a student's mentor
- View students assigned to a mentor
- Track previous mentor history

## Project Structure
```text
student_management/
├── controllers/
├── models/
├── routers/
├── database/
├── index.js
├── .env
├── .gitignore
└── package.json
```

## Installation

1. Clone the repository:
```bash
git clone YOUR_REPOSITORY_URL
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Start the server:
```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/mentor` | Create mentor |
| POST | `/api/student` | Create student |
| PUT | `/api/mentor/:mentorId/assign-students` | Assign multiple students |
| GET | `/api/student/unassigned` | Get unassigned students |
| PUT | `/api/student/:studentId/assign-mentor` | Assign/change mentor |
| GET | `/api/mentor/:mentorId/students` | Get mentor's students |
| GET | `/api/student/:studentId/previous-mentor` | Get previous mentor history |

## Testing
All API endpoints were tested using Postman.

## Deployment
Backend deployment: Render
