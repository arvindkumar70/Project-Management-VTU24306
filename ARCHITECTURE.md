# Architecture & Design Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│  (React.js - Port 3000)                                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Pages:                                              │  │
│  │  - Dashboard (View & Filter Tasks)                   │  │
│  │  - AddTask (Create New Task)                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓ (Axios HTTP)                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Components:                                         │  │
│  │  - TaskCard, TaskForm, FilterBar, LoadingSpinner   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Services:                                           │  │
│  │  - taskService.js (API Integration Layer)           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             ↓ REST API
┌─────────────────────────────────────────────────────────────┐
│                      Backend Layer                           │
│  (Node.js/Express - Port 5000)                             │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes Layer (routes/tasks.js)                     │  │
│  │  - GET /tasks (all tasks)                           │  │
│  │  - POST /tasks (create)                             │  │
│  │  - PUT /tasks/:id (update)                          │  │
│  │  - DELETE /tasks/:id (delete)                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers Layer (controllers/TaskController.js)  │  │
│  │  - Business Logic                                    │  │
│  │  - Input Validation                                 │  │
│  │  - Error Handling                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Models Layer (models/Task.js)                      │  │
│  │  - Database Operations                              │  │
│  │  - Query Building                                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             ↓ MySQL Driver
┌─────────────────────────────────────────────────────────────┐
│                      Data Layer                              │
│  (MySQL - Port 3306)                                        │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Database: task_management                          │  │
│  │  Table: tasks                                        │  │
│  │  - id (INT, PK, AI)                                 │  │
│  │  - title (VARCHAR)                                  │  │
│  │  - description (TEXT)                               │  │
│  │  - status (ENUM)                                    │  │
│  │  - created_at (TIMESTAMP)                           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow & Component Architecture

### Frontend Component Hierarchy
- App (Router)
  - Dashboard Page
    - FilterBar
    - Statistics Cards
    - TaskCard (repeated)
  - AddTask Page
    - TaskForm

### Backend Request Flow
Routes → Controllers → Models → Database

## Key Design Patterns

### Frontend
- Container/Presentational component pattern
- Custom hooks for logic reuse
- Service layer for API abstraction

### Backend
- MVC (Model-View-Controller) architecture
- Repository pattern for data access
- Middleware for cross-cutting concerns

## Security Measures

1. Input validation on all endpoints
2. Parameterized database queries
3. CORS configuration
4. Environment-based secrets
5. Error handling without data leakage

---

For detailed information, see README.md and QUICKSTART.md
