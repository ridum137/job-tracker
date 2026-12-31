# JobTracker – MERN Stack Application

A full-stack job application tracking system built using the MERN stack. JobTracker helps users organize, manage, and track their job applications from a single dashboard.

## Live Demo

[View JobTracker](https://job-tracker-5-9lio.onrender.com/)

## Tech Stack

- **Frontend:** React.js, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **API Testing:** Postman
- **Deployment:** Render
- **Version Control:** Git & GitHub

## Features

- Add new job applications.
- View and manage saved applications.
- Edit existing application details.
- Delete job applications.
- Store application data in MongoDB.
- REST API integration between frontend and backend.

## Project Structure

```text
job-tracker/
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
└── backend/
    ├── routes/
    ├── models/
    ├── server.js
    └── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ridum137/job-tracker.git
cd job-tracker
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## What I Learned

- Building REST APIs using Express.js.
- Connecting MongoDB Atlas with a Node.js backend.
- Integrating React frontend with backend APIs.
- Performing CRUD operations.
- Deploying a full-stack application using Render.

## Author

**Ridum Sharma**

[GitHub Profile](https://github.com/ridum137)
