# Full Stack Task Management System

This is a full-stack web application built using **Django REST Framework (Backend)** and **React.js (Frontend)**.  
It provides a complete task management system with authentication, role-based access, and full CRUD functionality.

---

## Project Overview

The system allows users to:

- Register and login securely using JWT authentication
- Create, view, update, and delete tasks
- Access protected routes based on authentication
- Manage tasks with role-based permissions (Admin/User)

---

##  Architecture

This project follows a **monorepo structure**:

- **Backend** → Django REST API (handles authentication, business logic, and database)
- **Frontend** → React.js application (handles UI and client-side logic)

---

## Key Features

### Authentication
- JWT-based login system
- Secure token handling
- Protected API routes

### Task Management
- Create tasks
- View task list
- Update tasks
- Delete tasks
- User-specific task access

### Role-Based Access
- Admin can access all tasks
- Users can only access their own tasks

---

## API Documentation

Backend APIs are documented using:

- Swagger UI → `/swagger/`


---

##  Project Structure
> backend/ → Django REST Framework backend

> frontend/ → React.js frontend

## 
---

## Communication Flow

- Frontend communicates with backend using REST APIs
- Authentication handled via JWT tokens
- Axios used for API requests
- Protected routes secured using token validation

---

## Purpose of Project

This project was built as part of a backend/frontend internship assignment to demonstrate:

- Full-stack development skills
- REST API design
- Authentication & authorization
- Frontend-backend integration
- Clean monorepo architecture

---

##  Author

**Harshit Sethi**

---

##  Note

Detailed setup instructions and running steps are available in:

- `backend/README.md`
- `frontend/README.md`
