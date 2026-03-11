## Mentora Backend Assignment

A simplified backend for a mentorship platform where parents, students, and mentors interact.

This project implements authentication, lesson management, student creation, booking system, session management, and an LLM-based text summarization endpoint.

##Tech Stack

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

bcrypt (password hashing)

dotenv (environment variables)

express-rate-limit

OpenAI API (LLM summarization)

## Project Structure
mentora-backend
│
├── controllers
│   ├── authController.js
│   ├── studentController.js
│   ├── lessonController.js
│   ├── bookingController.js
│   ├── sessionController.js
│   └── llmController.js
│
├── middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models
│   ├── User.js
│   ├── Student.js
│   ├── Lesson.js
│   ├── Booking.js
│   └── Session.js
│
├── routes
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── lessonRoutes.js
│   ├── bookingRoutes.js
│   ├── sessionRoutes.js
│   └── llmRoutes.js
│
├── server.js
├── package.json
├── .env
└── README.md

## Installation

1) Clone the repository

2) git clone <your-repo-url>
cd mentora-backend

3) Install dependencies

4) npm install
Environment Variables

5) Create a .env file in the root directory.

Example:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_api_key

## Running the Server

Start the development server:

npm start

Server will run at:

http://localhost:5000

*** Authentication APIs ***
1) Signup
POST /auth/signup

Example body:

{
"name": "Parent1",
"email": "parent@test.com",
"password": "123456",
"role": "parent"
}

Allowed roles:

parent

mentor

2) Login
POST /auth/login

Example body:

{
"email":"parent@test.com",
"password":"123456"
}

3) Get Current User
GET /auth/me

Header:

Authorization: Bearer <token>
Student APIs (Parent Only)
Create Student
POST /students

Body:

{
"name":"Student1",
"age":12
}
4) Get Students
GET /students

Returns all students belonging to the parent.

Lesson APIs (Mentor Only)
Create Lesson
POST /lessons

Body:

{
"title":"Math Basics",
"description":"Introduction to algebra"
}
5) Booking System

Parents can assign a student to a lesson.

Create Booking
POST /bookings

Body:

{
"studentId":"student_id",
"lessonId":"lesson_id"
}
Session APIs

Each lesson can contain multiple sessions.

6) Create Session
POST /sessions

Body:

{
"lessonId":"lesson_id",
"date":"2026-03-10",
"topic":"Algebra",
"summary":"Introduction to algebra equations"
}
Get Lesson Sessions
GET /sessions/lesson/:lessonId

7) LLM Summarization API

Endpoint:

POST /llm/summarize

Request body:

{
"text": "Long text to summarize..."
}

Validation rules:

Text must exist

Minimum 50 characters

Maximum 10,000 characters

Response:

{
"summary": "Concise summary of the text",
"model": "gpt-4o-mini"
}
Rate Limiting

The LLM endpoint is protected with rate limiting:

20 requests per minute
Security

## This project implements:

JWT Authentication

Password hashing with bcrypt

Environment variable protection

Rate limiting

Role-based authorization
