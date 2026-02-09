# Auth Dashboard - Full Stack Authentication System

A complete full-stack authentication system with role-based access control, built with React, Node.js, Express, MongoDB, and DaisyUI.

## 🚀 Features

- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control**: User and Admin roles with protected routes
- **User Management**: Complete CRUD operations for managing users (Admin only)
- **Beautiful UI**: Modern, responsive interface built with DaisyUI and Tailwind CSS
- **Profile Management**: Users can update their profile information and change passwords
- **Dashboard Analytics**: Admin dashboard with user statistics
- **Token Refresh**: Automatic token validation and refresh
- **Protected Routes**: Frontend and backend route protection based on user roles

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository or extract the project

```bash
cd auth-dashboard-project
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration
# Important: Change JWT_SECRET to a secure random string
```

**Backend .env Configuration:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auth-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Frontend .env Configuration:**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux with systemd
sudo systemctl start mongod

# Or run MongoDB directly
mongod
```

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📁 Project Structure

```
auth-dashboard-project/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── userController.js  # User management logic
│   ├── middleware/
│   │   ├── auth.js            # Authentication middleware
│   │   └── errorHandler.js   # Error handling middleware
│   ├── models/
│   │   └── User.js            # User model schema
│   ├── routes/
│   │   ├── authRoutes.js      # Authentication routes
│   │   └── userRoutes.js      # User management routes
│   ├── utils/
│   │   └── jwt.js             # JWT utility functions
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Main server file
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx     # Navigation component
    │   │   └── PrivateRoute.jsx # Route protection
    │   ├── context/
    │   │   └── AuthContext.jsx # Authentication context
    │   ├── pages/
    │   │   ├── Home.jsx       # Landing page
    │   │   ├── Login.jsx      # Login page
    │   │   ├── Register.jsx   # Registration page
    │   │   ├── Dashboard.jsx  # User dashboard
    │   │   ├── AdminDashboard.jsx # Admin panel
    │   │   └── Profile.jsx    # Profile management
    │   ├── services/
    │   │   ├── authService.js # Auth API calls
    │   │   └── userService.js # User API calls
    │   ├── utils/
    │   │   └── api.js         # Axios configuration
    │   ├── App.jsx            # Main app component
    │   ├── main.jsx           # Entry point
    │   └── index.css          # Global styles
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## 🔐 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |
| PUT | `/profile` | Update user profile | Private |

### User Management Routes (`/api/users`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all users | Admin |
| GET | `/:id` | Get user by ID | Admin |
| PUT | `/:id` | Update user | Admin |
| DELETE | `/:id` | Delete user | Admin |
| GET | `/stats/dashboard` | Get dashboard stats | Admin |

## 👤 User Roles

### User Role
- Access to personal dashboard
- View and edit own profile
- Change password

### Admin Role
- All user permissions
- Access to admin dashboard
- View all users
- Create, update, and delete users
- View system statistics

## 🎨 DaisyUI Themes

The application supports multiple DaisyUI themes. You can change the theme in `index.html`:

Available themes:
- light (default)
- dark
- cupcake
- corporate
- synthwave
- cyberpunk

To change theme, update the `data-theme` attribute:
```html
<html lang="en" data-theme="dark">
```

## 🧪 Testing the Application

### 1. Create an Admin User

You can create an admin user through the registration endpoint with the role parameter:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### 2. Test User Flow

1. **Register**: Visit `http://localhost:5173/register`
2. **Login**: Use your credentials at `http://localhost:5173/login`
3. **Dashboard**: Access your user dashboard
4. **Profile**: Update your profile information
5. **Admin Panel**: If admin, access user management

## 🔧 Configuration

### JWT Configuration

Edit `backend/.env`:
- `JWT_SECRET`: Change to a strong, random string
- `JWT_EXPIRE`: Token expiration time (e.g., '7d', '24h')

### Database Configuration

Edit `backend/.env`:
- `MONGODB_URI`: Your MongoDB connection string

### CORS Configuration

Edit `backend/server.js` to configure allowed origins:
```javascript
cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
})
```

## 🚀 Production Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Update `NODE_ENV` to `production`
3. Use a production-grade MongoDB instance
4. Enable HTTPS
5. Set proper CORS origins

### Frontend Deployment

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to your hosting platform (Vercel, Netlify, etc.)
3. Update the `VITE_API_URL` to your production backend URL

## 🛡️ Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Protected API routes with middleware
- Role-based access control
- Input validation
- XSS protection
- CORS configuration
- HTTP-only cookies (can be enabled)

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT implementation
- bcryptjs - Password hashing
- cors - CORS middleware
- dotenv - Environment variables
- express-validator - Input validation

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- daisyui - UI components
- tailwindcss - CSS framework
- react-icons - Icon library
- vite - Build tool

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB port (default: 27017)

### CORS Errors
- Check `CLIENT_URL` in backend `.env`
- Verify frontend is running on the correct port

### JWT Token Issues
- Ensure `JWT_SECRET` is set in `.env`
- Check token expiration settings
- Clear browser localStorage and re-login

## 📧 Support

For issues and questions, please create an issue in the repository.

## 🎉 Acknowledgments

- DaisyUI for beautiful UI components
- Tailwind CSS for utility-first CSS
- React and Node.js communities
