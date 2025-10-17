#!/bin/bash

# Algorithm Energy Generator Startup Script

echo "🚀 Starting Algorithm Energy Generator..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Node.js version 14 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
else
    echo "✅ Dependencies already installed"
fi

# Create logs directory if it doesn't exist
mkdir -p logs

# Set environment variables
export NODE_ENV=${NODE_ENV:-development}
export PORT=${PORT:-3000}

echo "🔧 Environment: $NODE_ENV"
echo "🌐 Port: $PORT"

# Start the server
echo "🚀 Starting server..."
node server.js

# If the server exits, show exit code
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
    echo "❌ Server exited with code $EXIT_CODE"
    exit $EXIT_CODE
fi