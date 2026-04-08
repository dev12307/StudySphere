# Study Sphere

Study Sphere is a MERN stack application designed to facilitate the sharing of study materials among students.

## Features

- **User Roles**: Separate interfaces for Users and Admins.
- **Authentication**: Secure login and registration.
- **Admin Dashboard**: Add subjects and upload materials (papers, assignments, etc.).
- **User Dashboard**: Search for subjects and view available materials.
- **Responsive Design**: Built with Bootstrap for a mobile-friendly experience.

## Tech Stack

- **Frontend**: React, Vite, Bootstrap, React Router, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose

## Setup Instructions

1.  **Clone the repository**
2.  **Install Backend Dependencies**:
    ```bash
    cd backend
    npm install
    ```
3.  **Install Frontend Dependencies**:
    ```bash
    cd frontend
    npm install
    ```
4.  **Configure Environment**:
    - Create a `.env` file in `backend/` with:
        ```pokemon
        PORT=5000
        MONGO_URI=your_mongodb_connection_string
        ```
5.  **Run the Application**:
    - Start Backend: `cd backend && npm start` (or `npm run dev`)
    - Start Frontend: `cd frontend && npm run dev`

## Usage

- **Register**: Create a new account.
- **Login**: Access your dashboard.
- **Admin**: Log in with an admin account (role needs to be set in DB manually or via enabled UI) to manage content.
