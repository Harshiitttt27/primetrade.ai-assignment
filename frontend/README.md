# Frontend - Task Management System (React)

This is the frontend of the Task Management System built using **React.js**. It handles authentication, task management, and dashboard UI and connects to a Django REST API backend.

---

## 🚀 Tech Stack

- React.js
- React Router DOM
- Axios (API calls)
- CSS (index.css)
- JWT Authentication

---



## Project Structure

```
frontend/
│
├── public/
├── src/
│ ├── pages/
│ │ ├── Login.js
│ │ ├── Register.js
│ │ └── Dashboard.js
│ │
│ ├── api.js
│ ├── index.css
│ ├── App.js
│ └── index.js
│
├── package.json
└── README.md
```
##  Setup Instructions
#### go to frontend directory :-
```
cd frontend
```
### install dependencies
```
npm install
```
### run frontend
```
npm start
```
#### frontend will run at :-
```
http://localhost:3000/
```
## Pages Overview
## Login Page (Login.js)
> User login form

> Calls login API

> Stores JWT token in localStorage

## Register Page (Register.js)
> New user registration

> Sends data to backend API

> Redirects to login after success

##  Dashboard Page (Dashboard.js)

> Shows user tasks

> Create / update / delete tasks

> Protected route (requires login)


## API Configuration (api.js)

> Handles all backend API calls:

> Login API

> Register API

> Task APIs (GET, POST, PUT, DELETE)

## Styling

Global styles are defined in : 
`` index.css
``
## Backend Requirement

Make sure backend is running : 
`` http://127.0.0.1:8000/
``

## Author
> Harshit Sethi

> phone no - 7291886231

> email - harrysethi52@gmail.com 

