# Backend Internship Assignment API

A scalable Django REST Framework backend with JWT Authentication, Role-Based Access Control, CRUD APIs, Swagger Documentation, and PostgreSQL integration.

---

# Tech Stack

- Python
- Django
- Django REST Framework
- JWT Authentication
- PostgreSQL
- Swagger (drf-yasg)

---

# Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing

## Authorization
- Role-Based Access Control
- Admin can access all tasks
- Users can access only their own tasks

## Task Management
- Create Task
- Get All Tasks
- Get Single Task
- Update Task
- Delete Task

## Additional Features
- Swagger API Documentation
- Serializer Validation
- Protected APIs
- API Versioning
- PostgreSQL Database

---

# Project Structure

backend/

├── accounts/

├── tasks/

├── core/

├── manage.py

├── requirements.txt

└── README.md

---

# Setup Instructions

## clone the repository 
`` git clone "repo link" 
``

## move to backend folder
`` cd backend
``

## create virtual environment 
### windows
`` python -m venv env 
``
#### activate :- 
``env\Scripts\activate
``
### mac os / linux
``
python3 -m venv env
``
#### activate :-
`` source env/bin/activate
``

## install required dependencies 
`` pip install -r requirements.txt
``
## create postgree sql db
`` CREATE DATABASE internship_assignment;
``
### update db credentials in core/settings.py
``` DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'internship_assignment',
        'USER': 'postgres',
        'PASSWORD': 'yourpassword',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
 ```

## run migrations
`` python manage.py makemigrations
``

``python manage.py migrate
``
## create superuser
`` python manage.py createsuperuser
``
## run server
`` python manage.py runserver
``
## backend runs on : - 
`` http://127.0.0.1:8000/
``

## swagger documentation :-
`` http://127.0.0.1:8000/swagger/
``
## postman collection
``https://web.postman.co/workspace/My-Workspace~ecfe72ef-a62d-4685-8b9d-7c87c943eb60/collection/37495649-5db0fdbe-0046-4523-979c-a69a5e5ef421?action=share&source=copy-link&creator=37495649
``

## API Endpoints
#### authentication api 
``` 
| Method | Endpoint               |Description        |
| ------ | ---------------------- | ----------------- |
| POST   | /api/v1/auth/register/ | Register User     |
| POST   | /api/v1/login/         | Login User        |
| POST   | /api/v1/token/refresh/ | Refresh JWT Token |
```
#### task api
```
| Method | Endpoint            | Description     |
| ------ | ------------------- | --------------- |
| GET    | /api/v1/tasks/      | Get All Tasks   |
| POST   | /api/v1/tasks/      | Create Task     |
| GET    | /api/v1/tasks/<id>/ | Get Single Task |
| PUT    | /api/v1/tasks/<id>/ | Update Task     |
| PATCH  | /api/v1/tasks/<id>/ | Partial Update  |
| DELETE | /api/v1/tasks/<id>/ | Delete Task     |
```

## Jwt Authentication
### Login api response
```
 {
  "refresh": "refresh_token",
  "access": "access_token"
}
```

## Swagger authorisation

> Login using /api/v1/login/

> Copy access token

> Click Authorize in Swagger

> Enter : 
`` 
Bearer your_access_token
``
# Role-Based Access
## Admin User
> Can access all tasks

> Can update/delete all tasks

## Normal User

> Can access only own tasks

> Cannot access other users' tasks

## Security Features
> Password Hashing

> JWT Authentication

> Protected APIs

> Input Validation

> Role-Based Authorization

## Scalability Notes
> Modular app architecture

> JWT-based stateless authentication

> API versioning support

> PostgreSQL production-ready database

> Easily extendable for Redis/Docker/Microservices

## Author

> Harshit Sethi

> phone no - 7291886231

> email - harrysethi52@gmail.com 

