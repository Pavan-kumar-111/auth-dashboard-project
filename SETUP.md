# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install MongoDB

#### macOS (using Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Ubuntu/Debian
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Windows
Download and install from: https://www.mongodb.com/try/download/community

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# IMPORTANT: Edit .env and set your own JWT_SECRET
# You can generate a random secret using:
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### 4. Start the Application

#### Terminal 1 - Start Backend
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

#### Terminal 2 - Start Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:5173

### 5. Create Your First Admin User

Option 1: Using cURL
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@test.com",
    "password": "admin123",
    "role": "admin"
  }'
```

Option 2: Using the Registration Form
1. Visit http://localhost:5173/register
2. Fill in the registration form
3. To create an admin, you'll need to modify the user's role in MongoDB after registration

### 6. Access the Application

1. Open browser: http://localhost:5173
2. Login with your credentials
3. Explore the dashboard!

## Default Test Accounts (After Setup)

After running the setup, you can create test accounts:

**Admin Account:**
- Email: admin@test.com
- Password: admin123
- Role: admin

**Regular User:**
- Email: user@test.com
- Password: user123
- Role: user

## Troubleshooting

### Can't connect to MongoDB?
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Port already in use?
Change the port in:
- Backend: `backend/.env` - Change PORT value
- Frontend: `frontend/vite.config.js` - Change server.port value

### Dependencies installation failed?
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Next Steps

1. Customize the JWT_SECRET in `.env`
2. Configure your MongoDB connection string
3. Explore the admin dashboard
4. Customize the DaisyUI theme
5. Add your own features!

## Production Deployment Checklist

- [ ] Change JWT_SECRET to a secure random string
- [ ] Use a production MongoDB database
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up environment variables on hosting platform
- [ ] Build and deploy frontend
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
