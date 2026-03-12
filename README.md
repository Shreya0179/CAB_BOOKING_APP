# UCAB – Cab Booking Application

UCAB is a simple cab booking web application built using the **MERN stack (MongoDB, Express.js, React.js, Node.js)**.
The application allows users to register, log in, view available cabs, book rides, and check their booking history.

This project demonstrates how a full-stack web application can be built using modern JavaScript technologies with authentication, API development, and database integration.


## 🚀 Features

* User Registration and Login
* Secure Authentication using JWT
* View Available Cabs
* Book a Cab
* View Booking History (My Bookings)
* Password encryption using bcryptjs
* MongoDB database integration


## 🛠 Tech Stack

### Frontend

* React.js
* HTML
* CSS
* Bootstrap
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication


## 📂 Project Structure

CAB_BOOKING_APP
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middlewares
│   └── server.js
│
├── README.md
└── .gitignore


## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

git clone https://github.com/Shreya0179/CAB_BOOKING_APP.git


### 2️⃣ Install backend dependencies

cd server
npm install

Run backend server

node server.js


### 3️⃣ Install frontend dependencies

cd client
npm install

Run frontend

npm run dev


## 🔐 Environment Variables

Create a `.env` file inside the **server folder** and add the following:

MONGO_URI=your_mongodb_connection_string
PORT=8000
JWT_SECRET=your_secret_key


## 📌 Outcome

This project helps understand how to build a **full-stack web application using the MERN stack** including authentication, database operations, API development, and frontend-backend integration.


## 👨‍💻 Team Members

* Shreya (Team Lead)
* Shreya Maurya
* Shreya Yadav
* Shreya Gupta


## 📖 Learning Objectives

* Understanding MERN stack architecture
* Implementing REST APIs using Express.js
* Managing data with MongoDB
* Building dynamic UI using React.js
* Implementing authentication using JWT
