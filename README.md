# Clinical Trial Management System

A full-stack web application for managing clinical trials.

The application allows users to register and log in, view clinical trials, create new trials, update existing trials, and delete trials.

## Features

### Authentication

- User registration
- User login
- User logout
- Password hashing using bcrypt
- Session-based authentication using Passport.js

### Clinical Trial Management

- Create a clinical trial
- View all clinical trials
- Update a clinical trial
- Delete a clinical trial

### Trial Information

Each clinical trial contains:

- Trial Name
- Description
- Start Date
- End Date
- Status

Supported statuses:

- Planned
- Active
- Completed

## Tech Stack

### Frontend

- React.js
- Axios
- HTML/CSS

### Backend

- Node.js
- Express.js
- Passport.js
- Express Session
- bcryptjs

### Database

- MongoDB Atlas
- Mongoose

## Project Structure

```text
clinical-trial-system/
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── passport.js
│   │
│   ├── models/
│   │   ├── users.js
│   │   └── trial.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── trials.js
│   │
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── TrialForm.js
│   │   │
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   │
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd clinical-trial-system
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Do not commit the `.env` file to GitHub.

### 4. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend

From the `backend` folder:

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

### Start Frontend

From the `frontend` folder:

```bash
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |

### Clinical Trials

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/trials` | Get all trials |
| POST | `/api/trials` | Create a trial |
| PUT | `/api/trials/:id` | Update a trial |
| DELETE | `/api/trials/:id` | Delete a trial |

## Application Flow

```text
User
 │
 ▼
React Frontend
 │
 │ Axios
 ▼
Express REST API
 │
 ├── Passport Authentication
 │
 ▼
Mongoose
 │
 ▼
MongoDB Atlas
 │
 ▼
Response
 │
 ▼
React UI
```

## Authentication Flow

```text
Register
   ↓
Password hashed using bcrypt
   ↓
User stored in MongoDB
   ↓
Login
   ↓
Passport Local Strategy
   ↓
Session created
```

## Trial Management Flow

```text
Dashboard
   ↓
Axios Request
   ↓
Express Route
   ↓
Mongoose Model
   ↓
MongoDB
   ↓
Response
   ↓
React UI updated
```

## Testing

The following core functionality was tested successfully:

### Authentication

- [x] User registration
- [x] User login
- [x] User logout

### Clinical Trial CRUD

- [x] Create trial
- [x] Read/list trials
- [x] Update trial
- [x] Delete trial

### Frontend Integration

- [x] React frontend communicates with backend using Axios
- [x] Login redirects to dashboard
- [x] Registration redirects to login
- [x] Trial list loads from MongoDB
- [x] Create, update, and delete operations refresh the trial list

### Database

- [x] MongoDB Atlas connection verified
- [x] User data stored in MongoDB
- [x] Clinical trial data stored in MongoDB

## Security Considerations

- Passwords are hashed using bcrypt before storage.
- MongoDB credentials are stored in environment variables.
- `.env` is excluded from Git using `.gitignore`.
- Authentication uses Passport.js and Express sessions.

## Future Improvements

Possible future improvements include:

- Role-based access control
- Search and filtering of trials
- Pagination
- Better form validation
- Trial status dashboards and analytics
- Deployment to a cloud platform
- Automated testing
- Improved responsive design

## Conclusion

The Clinical Trial Management System provides a full-stack solution for user authentication and clinical trial management.

The application demonstrates React-based frontend development, REST API development using Express and Node.js, MongoDB database integration through Mongoose, Passport.js authentication, and Axios-based frontend-backend communication.
