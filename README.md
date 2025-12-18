# 📄 Document Pod Backend

A secure, scalable Node.js backend API for managing personal documents with authentication, cloud storage, and robust security practices.

This backend powers a Document Vault–style application, allowing users to upload, view, download, and delete their documents securely.

## 🚀 Features

### 🔐 User Authentication
- JWT-based signup & login
- Protected routes with middleware

### 📄 Document Management
- Upload documents
- View & download files
- Update document metadata (rename, category)
- Delete documents securely

### ☁️ Cloud Storage
- Cloudinary integration
- Temporary local storage with automatic cleanup

### 🛡️ Security
- Rate limiting (auth & upload protection)
- Password hashing with bcrypt
- Input validation
- Ownership-based access control

### 🗄️ Database
- MongoDB with Mongoose ODM
- User–document relationship mapping

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| File Upload | Multer |
| Cloud Storage | Cloudinary |
| Security | bcryptjs, express-rate-limit |
| Validation | express-validator |

## 📂 Project Structure

```
backend/
├── config/
│   ├── cloudinary.js      # Cloudinary configuration
│   └── db.js              # MongoDB connection
├── middleware/
│   ├── errorHandler.js    # Error handling middleware
│   ├── fetchUser.js       # JWT authentication middleware
│   ├── rateLimiter.js     # Rate limiting middleware
│   └── upload.js          # File upload middleware
├── routes/
│   ├── auth.js            # Authentication routes
│   └── files.js           # File management routes
├── schema/
│   ├── Files.js           # File schema
│   └── User.js            # User schema
├── uploads/               # Temporary file storage
├── .env                   # Environment variables
├── .gitignore            # Git ignore rules
├── index.js              # Main server file
└── package.json          # Dependencies
```

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone <repository-url>
cd backend
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Environment configuration
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=development

MONGODBURI=mongodb://localhost:27017/documentPOD

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4️⃣ Start MongoDB
Make sure MongoDB is running locally or provide a cloud URI.

### 5️⃣ Run the server
```bash
# Development
npm run dev

# Production
npm start
```

## 🚀 Deploy to Render

### Prerequisites
- GitHub repository with your code
- MongoDB Atlas account (for cloud database)
- Cloudinary account

### Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

3. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `document-pod-backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

4. **Environment Variables**
   Add these in Render dashboard:
   ```
   NODE_ENV=production
   JWT_SECRET=your_secure_jwt_secret
   MONGODBURI=your_mongodb_atlas_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy your app
   - Get your live URL: `https://your-app-name.onrender.com`

### MongoDB Atlas Setup
1. Create account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create cluster → Get connection string
3. Add to Render environment variables

### Live API Base URL
```
https://your-app-name.onrender.com
```

## 🔌 API Endpoints

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/createuser` | Register new user | ❌ |
| POST | `/login` | Login user | ❌ |
| GET | `/fetchuser` | Get logged-in user | ✅ |

### 📄 File Management (`/api/files`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/upload` | Upload document | ✅ |
| GET | `/getfiles` | Get all user documents | ✅ |
| DELETE | `/delete/:id` | Delete file | ✅ |

## 🧪 Example Requests

### 📌 Register User
```bash
POST /api/auth/createuser
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 📌 Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 📌 Upload File
```bash
POST /api/files/upload
Headers:
auth-token: <JWT_TOKEN>

Form Data:
file: <file>
title: "Aadhaar Card" (optional)
category: "Document" (optional)
```

## 🔐 Security Measures

- **JWT Authentication** for all protected routes
- **Rate Limiting**
  - Auth routes: limited login attempts
  - Upload routes: controlled upload frequency
- **Password Hashing** using bcrypt
- **File Validation**
  - Allowed types: PDF, JPG, PNG
- **Ownership Checks**
  - Users can access only their own files



## ☁️ File Storage Strategy

- Files are temporarily stored in `uploads/`
- Uploaded to Cloudinary
- Local files are deleted immediately
- Cloudinary URLs used for view & download

## 🗄️ Database Schema

### 👤 User
```javascript
{
  name: String,
  email: String,
  password: String,
  date: Date
}
```

### 📄 File
```javascript
{
  user: ObjectId,
  filename: String,
  filetype: String,
  fileUrl: String,
  category: String,
  publicId: String,
  fileSize: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🌐 Live Demo

**API Base URL**: `https://document-pod-backend.onrender.com`

**Test the API**:
- Health Check: `GET /`
- Register: `POST /api/auth/createuser`
- Login: `POST /api/auth/login`

## 👨💻 Author

**Aditya Kumar Singh**  
Backend & Full-Stack Developer | BE CSE Student

🎓 **Chandigarh University**  
💻 **Skills**: Node.js, Express, MongoDB, JWT, Cloudinary, React, JavaScript

📧 **Email**: 2604aditya@gmail.com  
🌐 **GitHub**: https://github.com/Aditya-Kumar-Singh-007  
🔗 **Portfolio**: https://iamadityakumarsingh.netlify.app

*Built to explore secure backend design, document storage systems, and real-world API architecture.*

## 📜 License

This project is licensed under the ISC License.