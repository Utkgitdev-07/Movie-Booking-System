#!/bin/bash

# Movie Booking System Setup Script
echo "🎬 Movie Booking System Setup"
echo "=============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm run install-all

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating environment configuration..."
    cp backend/env.example backend/.env
    
    # Generate a random JWT secret
    JWT_SECRET=$(openssl rand -base64 32 2>/dev/null || echo "your_super_secret_jwt_key_here_make_it_long_and_random")
    sed -i.bak "s/your_super_secret_jwt_key_here/$JWT_SECRET/g" backend/.env
    rm backend/.env.bak 2>/dev/null || true
    
    echo "✅ Environment configuration created"
    echo "⚠️  Please review backend/.env file and update any settings if needed"
else
    echo "✅ Environment configuration already exists"
fi

# Start database
echo "🗄️  Starting PostgreSQL database..."
docker-compose up -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Check if database is ready
echo "🔍 Checking database connection..."
cd backend && node -e "
const { testConnection } = require('./config/database');
testConnection().then(() => {
  console.log('✅ Database is ready');
  process.exit(0);
}).catch((err) => {
  console.log('❌ Database connection failed:', err.message);
  process.exit(1);
});
" && cd ..

if [ $? -ne 0 ]; then
    echo "❌ Database setup failed"
    exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Start the application: npm run dev"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Use these test accounts:"
echo "   - Admin: admin@moviebooking.com / password"
echo "   - User: john.doe@example.com / password"
echo ""
echo "🚀 Happy coding!"