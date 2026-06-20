# Task Management Portal - Full Stack Application

A comprehensive full-stack web application for managing project tasks with a modern React frontend and Node.js/Express backend.

## 📋 Features

### Core Features
- ✅ View all tasks in an interactive dashboard
- ✅ Create new tasks with validation
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Filter tasks by status (Pending, In Progress, Completed)

### UI/UX Features
- 🎨 Responsive design (mobile-friendly)
- 🌙 Dark mode toggle
- ⚡ Loading indicators while fetching data
- 📭 Empty state for no tasks
- 📊 Dashboard statistics (total, pending, in progress, completed tasks)

### Technical Features
- 🔒 Input validation and error handling
- 📱 Fully responsive across all devices
- 🎯 Clean code architecture with separation of concerns
- 📚 Comprehensive API documentation
- 🧪 Unit tests for backend APIs

## 🏗️ Project Structure

```
project-root/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.js
│   │   │   ├── TaskForm.js
│   │   │   ├── FilterBar.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── EmptyState.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   └── AddTask.js
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── Dashboard.css
│   │   │   ├── TaskCard.css
│   │   │   ├── TaskForm.css
│   │   │   ├── FilterBar.css
│   │   │   ├── LoadingSpinner.css
│   │   │   ├── EmptyState.css
│   │   │   ├── AddTask.css
│   │   │   └── Navbar.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── schema.sql
│   ├── controllers/
│   │   └── TaskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── .github/
├── .gitignore
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL (v5.7 or higher)
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your database credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=task_management
   DB_PORT=3306
   ```

4. **Setup database:**
   ```bash
   # Login to MySQL
   mysql -u root -p
   
   # Run the schema file
   source backend/config/schema.sql;
   ```

   OR use the SQL file directly with a MySQL client:
   ```bash
   mysql -u root -p < backend/config/schema.sql
   ```

5. **Start the backend server:**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

   The `.env` should contain:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server:**
   ```bash
   npm start
   ```

   Application will open on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Tasks
- **Endpoint:** `GET /tasks`
- **Description:** Retrieve all tasks
- **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "title": "Build Login Page",
        "description": "Create a responsive login page",
        "status": "Pending",
        "created_at": "2024-06-20T10:30:00Z"
      }
    ],
    "count": 1
  }
  ```

#### 2. Get Task by ID
- **Endpoint:** `GET /tasks/:id`
- **Description:** Retrieve a specific task by ID
- **Parameters:** `id` (integer)
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "title": "Build Login Page",
      "description": "Create a responsive login page",
      "status": "Pending",
      "created_at": "2024-06-20T10:30:00Z"
    }
  }
  ```

#### 3. Create Task
- **Endpoint:** `POST /tasks`
- **Description:** Create a new task
- **Request Body:**
  ```json
  {
    "title": "Build Login Page",
    "description": "Create a responsive login page with validation",
    "status": "Pending"
  }
  ```
- **Validation:**
  - `title`: Required, must not be empty
  - `description`: Required, minimum 20 characters
  - `status`: Must be one of: Pending, In Progress, Completed
- **Response:**
  ```json
  {
    "success": true,
    "message": "Task created successfully",
    "data": {
      "id": 1,
      "title": "Build Login Page",
      "description": "Create a responsive login page",
      "status": "Pending"
    }
  }
  ```

#### 4. Update Task Status
- **Endpoint:** `PUT /tasks/:id`
- **Description:** Update task status
- **Parameters:** `id` (integer)
- **Request Body:**
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Task updated successfully",
    "data": {
      "id": 1,
      "status": "Completed"
    }
  }
  ```

#### 5. Delete Task
- **Endpoint:** `DELETE /tasks/:id`
- **Description:** Delete a task
- **Parameters:** `id` (integer)
- **Response:**
  ```json
  {
    "success": true,
    "message": "Task deleted successfully",
    "data": {
      "id": 1
    }
  }
  ```

#### 6. Filter Tasks by Status
- **Endpoint:** `GET /tasks/filter?status=Pending`
- **Description:** Get tasks filtered by status
- **Query Parameters:** `status` (string: Pending, In Progress, Completed)
- **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "title": "Build Login Page",
        "description": "Create a responsive login page",
        "status": "Pending",
        "created_at": "2024-06-20T10:30:00Z"
      }
    ],
    "count": 1
  }
  ```

### Error Handling

All errors are returned with appropriate HTTP status codes and error messages:

```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error information (development only)"
}
```

Common error codes:
- `400`: Bad Request (validation error)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

## 🗄️ Database Design

### Tasks Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique task identifier |
| `title` | VARCHAR(255) | NOT NULL | Task title |
| `description` | TEXT | NOT NULL | Detailed task description |
| `status` | ENUM | NOT NULL, DEFAULT 'Pending' | Task status: Pending, In Progress, Completed |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Task creation date/time |

**Indexes:**
- `idx_status`: Optimizes filtering by status
- `idx_created_at`: Optimizes sorting by creation date

## 🎯 Validation & Error Handling

### Frontend Validation
- **Task Title**: Required, non-empty string
- **Description**: Required, minimum 20 characters
- **Status**: Must be one of the predefined values
- **Real-time validation feedback** with error messages
- **Loading states** during API calls
- **Error handling** for network failures

### Backend Validation
- **Input validation** on all endpoints
- **Status validation** against allowed values
- **NULL checks** for required fields
- **Comprehensive error responses** with meaningful messages
- **Database constraint** enforcement

## 🧪 Testing

### Running Backend Tests
```bash
cd backend
npm test
```

### Running Backend in Development
```bash
cd backend
npm run dev
```

## 💻 Code Quality

### Frontend Features
- Component-based architecture
- Reusable service layer for API calls
- Proper state management with React hooks
- Responsive CSS with media queries
- Clean code with comments and documentation

### Backend Features
- MVC architecture (Models, Views, Controllers)
- Separation of concerns
- Proper error handling middleware
- Connection pooling for database
- Environment-based configuration

## 🌙 Dark Mode

The application includes a built-in dark mode toggle that:
- Persists user preference in session (can be extended to localStorage)
- Applies to all components and pages
- Provides excellent contrast for accessibility
- Smooth transitions between themes

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

Media queries ensure optimal layout and spacing at all breakpoints.

## 🚀 Advanced Features (Optional Enhancements)

### Potential Enhancements
1. **User Authentication**
   - JWT token-based authentication
   - User registration and login
   - Protected routes

2. **Advanced Features**
   - Search functionality
   - Pagination with limit/offset
   - Sorting by created date or other fields
   - Dashboard statistics and analytics

3. **Testing**
   - Unit tests for controllers
   - Integration tests for APIs
   - Frontend component tests

4. **Performance**
   - API response caching
   - Database query optimization
   - Frontend code splitting

5. **Security**
   - Input sanitization
   - CORS configuration
   - Rate limiting
   - SQL injection prevention

## 📋 Assumptions

1. **Database**: MySQL is used as the primary database
2. **Node Version**: Node.js v14 or higher is installed
3. **Environment**: Development environment with localhost setup
4. **CORS**: Frontend and backend run on different ports (3000 and 5000)
5. **Time Zone**: Server uses UTC for timestamps
6. **Status Values**: Fixed enum values (Pending, In Progress, Completed)
7. **No Authentication**: Current implementation doesn't require user authentication
8. **Single Database**: All data stored in a single MySQL instance
9. **Stateless API**: Backend doesn't maintain user sessions
10. **Local Development**: Application runs on local machine with no remote deployment

## 🔄 Workflow

1. **Dashboard View**
   - User sees all tasks or filtered tasks
   - Can mark task as completed or delete
   - Can toggle dark mode

2. **Create Task Flow**
   - User clicks "Add Task" button
   - Fills form with validation feedback
   - Submits task
   - Returns to dashboard

3. **Filter/Search**
   - User selects status filter
   - Tasks update in real-time
   - Statistics update accordingly

## 📦 Dependencies

### Frontend
- **react**: UI library
- **react-dom**: DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API calls

### Backend
- **express**: Web framework
- **mysql2**: MySQL database driver
- **cors**: Enable CORS
- **body-parser**: Parse request bodies
- **dotenv**: Environment variable management
- **nodemon**: Development auto-reload

## 🐛 Troubleshooting

### Backend Issues

**Connection Error to Database**
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE task_management;`

**Port Already in Use**
- Change PORT in `.env` or kill existing process
- Use: `lsof -i :5000` (Mac/Linux) or `netstat -ano | findstr :5000` (Windows)

### Frontend Issues

**API Connection Error**
- Verify backend is running on `http://localhost:5000`
- Check `REACT_APP_API_URL` in `.env`
- Ensure CORS is enabled in backend

**Module Not Found**
- Run `npm install` in frontend directory
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

## 📝 Git Workflow

Example commits:
```
Initial project setup
Implemented task APIs
Added React Dashboard
Integrated frontend with backend
Added dark mode toggle
Updated README with API documentation
Added input validation
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as part of o2h Full Stack Application Developer Fresher Hiring Assessment.

---

**Happy Coding! 🚀**
