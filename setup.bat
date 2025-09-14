@echo off
REM Movie Booking System Setup Script for Windows

echo 🎬 Movie Booking System Setup
echo ==============================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js (v16 or higher) first.
    pause
    exit /b 1
)

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Install dependencies
echo 📦 Installing dependencies...
call npm run install-all

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Create .env file if it doesn't exist
if not exist "backend\.env" (
    echo 📝 Creating environment configuration...
    copy "backend\env.example" "backend\.env"
    echo ✅ Environment configuration created
    echo ⚠️  Please review backend\.env file and update any settings if needed
) else (
    echo ✅ Environment configuration already exists
)

REM Start database
echo 🗄️  Starting PostgreSQL database...
docker-compose up -d

REM Wait for database to be ready
echo ⏳ Waiting for database to be ready...
timeout /t 15 /nobreak >nul

REM Check if database is ready
echo 🔍 Checking database connection...
cd backend
node -e "const { testConnection } = require('./config/database'); testConnection().then(() => { console.log('✅ Database is ready'); process.exit(0); }).catch((err) => { console.log('❌ Database connection failed:', err.message); process.exit(1); });"
if errorlevel 1 (
    echo ❌ Database setup failed
    pause
    exit /b 1
)
cd ..

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📋 Next steps:
echo 1. Start the application: npm run dev
echo 2. Open http://localhost:3000 in your browser
echo 3. Use these test accounts:
echo    - Admin: admin@moviebooking.com / password
echo    - User: john.doe@example.com / password
echo.
echo 🚀 Happy coding!
pause