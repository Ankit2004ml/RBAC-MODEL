# 🔐 Role-Based Access Control (RBAC) System

A scalable Role-Based Access Control (RBAC) system built using **Node.js**, **Express.js**, and **MongoDB**. This project demonstrates authentication, authorization, and role-based access management for different users.

---

# 📌 Features

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Role-Based Authorization
- Super Admin Role
- Admin Role
- User Role
- Protected Routes
- RESTful APIs
- MongoDB Database Integration
- Error Handling
- Input Validation

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- dotenv
- Express Validator

---

# 📂 Project Structure

```
RBAC-MODEL
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
├── validations/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/Ankit2004ml/RBAC-MODEL.git
```

## 2. Go to Project Folder

```bash
cd RBAC-MODEL
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Create a .env File

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

## 5. Start the Server

```bash
npm start
```

or

```bash
nodemon server.js
```

---

# 📡 API Endpoints

## Authentication

### Register User

```
POST /api/auth/register
```

### Login User

```
POST /api/auth/login
```

---

## User

### Get All Users

```
GET /api/users
```

### Get User By ID

```
GET /api/users/:id
```

### Update User

```
PUT /api/users/:id
```

### Delete User

```
DELETE /api/users/:id
```

---

## Roles

### Create Role

```
POST /api/roles
```

### Get Roles

```
GET /api/roles
```

### Update Role

```
PUT /api/roles/:id
```

### Delete Role

```
DELETE /api/roles/:id
```

---

## Permissions

### Create Permission

```
POST /api/permissions
```

### Get Permissions

```
GET /api/permissions
```

---

# 👤 Sample Users

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@example.com | Admin@123 |
| Admin | admin@example.com | Admin@123 |
| User | user@example.com | User@123 |

---

# 🔐 RBAC Workflow

```
User Login
      │
      ▼
JWT Token Generated
      │
      ▼
Token Verification
      │
      ▼
Check User Role
      │
      ▼
Check Permission
      │
      ▼
Allow / Deny API Access
```

---

# 📮 API Testing

You can test the APIs using:

- Postman
- Thunder Client
- Swagger (if implemented)

---

# 🧪 Testing Steps

1. Install dependencies.
2. Start MongoDB.
3. Run the application.
4. Register a new user.
5. Login using credentials.
6. Copy the JWT token.
7. Add the token in the Authorization header:

```
Bearer <your_token>
```

8. Access protected APIs.

---

# 📷 Screenshots

Add screenshots here:

- Registration API
- Login API
- MongoDB Database
- Postman API Testing
- Swagger Documentation (Optional)

---

# 📖 Future Enhancements

- Email Verification
- Refresh Token Authentication
- Forgot Password
- User Profile Management
- Dashboard
- Audit Logs
- Multi-Level Permissions

---

# 👨‍💻 Author

**Ankit Maity**

GitHub: https://github.com/Ankit2004ml

---

# 📄 License

This project is created for learning and internship purposes.
