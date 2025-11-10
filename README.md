# Project Overview and Setup Guide

This is a full-stack web application built using the MERN (MongoDB, Express, React, Node.js) stack. The project enables users to sign up, log in, view available donation causes, donate securely, and track progress in real time. It implements JWT-based authentication and provides a modern, responsive frontend built with React and Vite.

# Project Overview
The NGO Donation Portal allows users to:
Create an account and log in securely.
Browse donation causes dynamically fetched from the backend.
Contribute to causes and view real-time progress updates.
Access protected routes only when authenticated.
Manage session state using JWT authentication.

# Tech Stack
# Frontend
React 18 with Vite for fast build and development
React Router DOM for navigation
Context API for authentication state management
Axios for API requests
Custom CSS for responsive UI design

# Backend (Node.js + Express + MongoDB)
Express.js for building REST APIs
MongoDB with Mongoose for database operations
JWT for authentication and authorization
Environment variable configuration via dotenv

# Setup Guide
Step 1: Clone the Repository
Clone the repository from GitHub using the command:
git clone https://github.com/MahekShah12/fullstack-auth-app.git
Then navigate to the project directory using:
cd fullstack-auth-app

Step 2: Install Dependencies
For the backend, open a terminal and run the following commands to install dependencies: cd backend, npm install
Next, install dependencies for the frontend by running: cd ../frontend npm install

Step 3: Configure Environment Variables
Create a file named .env inside the backend directory and add the following details: 
PORT=5000 
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Step 4: Run the Application
To start the backend server, use: cd backend, npm start
To start the frontend application, use: cd ../frontend, npm run dev
Once both are running, open your browser and visit:
http://localhost:5173

# Features
User authentication with JWT
Secure registration and login system
Protected routes for logged-in users
Real-time donation progress updates
Responsive user interface
Logout and session handling

# Tools Used
React + Vite
Node.js + Express
MongoDB + Mongoose
Axios
JSON Web Token (JWT)
dotenv

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
