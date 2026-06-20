# Quick Start Guide

## Prerequisites Installation

### Windows

1. **Install Node.js**
   - Download from https://nodejs.org/
   - Choose LTS version
   - Run installer and follow prompts
   - Verify: `node --version && npm --version`

2. **Install MySQL**
   - Download from https://dev.mysql.com/downloads/mysql/
   - Run installer with default settings
   - Remember root password
   - Verify: `mysql --version`

### Mac

```bash
# Install Node.js using Homebrew
brew install node

# Install MySQL using Homebrew
brew install mysql

# Start MySQL service
brew services start mysql
```

### Linux (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MySQL
sudo apt-get install mysql-server

# Start MySQL service
sudo systemctl start mysql
```

## Quick Setup (5 minutes)

### 1. Clone Repository
```bash
git clone <repository-url>
cd project-root
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Create database
mysql -u root -p < ../backend/config/schema.sql
# Enter your MySQL root password when prompted

# Start server
npm start
```

Server starts on `http://localhost:5000`

### 3. Frontend Setup (New Terminal)
```bash
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start React app
npm start
```

App opens on `http://localhost:3000`

## Testing the Application

1. **Open Dashboard**
   - Navigate to http://localhost:3000
   - See all tasks displayed

2. **Create Task**
   - Click "Add Task" button
   - Fill in title and description (min 20 chars)
   - Select status
   - Click "Create Task"

3. **Filter Tasks**
   - Use filter buttons to view by status
   - Try "Pending", "In Progress", "Completed"

4. **Mark Complete**
   - Click "Mark Complete" on any task
   - Status updates to "Completed"

5. **Delete Task**
   - Click "Delete" button
   - Task removed from list

6. **Dark Mode**
   - Click moon/sun icon in top right
   - Theme switches to dark mode

## Useful Commands

### Frontend
```bash
npm start       # Start development server
npm build       # Build for production
npm test        # Run tests
```

### Backend
```bash
npm start       # Start server
npm run dev     # Start with auto-reload (requires nodemon)
npm test        # Run API tests
```

## Troubleshooting

### MySQL Connection Error
```bash
# Check if MySQL is running
# Windows
sc query mysql80

# Mac/Linux
sudo systemctl status mysql

# Or start MySQL
# Windows: Use MySQL Command Line Client
# Mac: brew services start mysql
# Linux: sudo systemctl start mysql
```

### Port Already in Use
```bash
# Kill process on port 3000 (Frontend)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Kill process on port 5000 (Backend)
# Same commands, replace 3000 with 5000
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### API Connection Error
- Verify backend is running on port 5000
- Check `.env` file in frontend folder
- Ensure `REACT_APP_API_URL=http://localhost:5000/api`

## Database Verification

```bash
# Connect to MySQL
mysql -u root -p

# Select database
USE task_management;

# View tables
SHOW TABLES;

# View tasks
SELECT * FROM tasks;

# Exit
EXIT;
```

## Next Steps

1. Explore the codebase
2. Read the full [README.md](./README.md) for complete documentation
3. Check [API Documentation](./README.md#-api-documentation)
4. Review [Contributing Guidelines](./CONTRIBUTING.md)
5. Make your first commit

Happy coding! 🚀
