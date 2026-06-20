# O2H Project Management Portal - Quick Start Guide

## ⚡ 5-Minute Setup

### Prerequisites
- Java 11+ installed
- MySQL running locally
- Maven installed
- Git (optional)

### Step 1: Prepare Database (1 min)

**On Windows (MySQL Command Line)**:
```bash
mysql -u root -p
```

```sql
CREATE DATABASE o2h_project_db;
USE o2h_project_db;
```

### Step 2: Configure Application (1 min)

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/o2h_project_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

### Step 3: Load Database Schema (1 min)

Option A - Run SQL directly:
```bash
mysql -u root -p o2h_project_db < src/main/resources/schema.sql
```

Option B - Let Spring Boot create it (update `application.properties`):
```properties
spring.jpa.hibernate.ddl-auto=create
```

### Step 4: Start Backend (1 min)

```bash
cd spring-project
mvn clean install
mvn spring-boot:run
```

Wait for: `ProjectManagementApplication started...` message

### Step 5: Access Application (1 min)

Open browser and go to:
```
http://localhost:8080/login.html
```

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@o2h.com | password123 |
| Manager | pm@o2h.com | password123 |
| Employee | emp1@o2h.com | password123 |
| Employee | emp2@o2h.com | password123 |

## 📝 Quick Tests

### Test 1: Create a Project
1. Login as PM
2. Go to Projects
3. Click "New Project"
4. Fill form and submit
5. Verify project appears in list

### Test 2: Create a Task
1. Go to Tasks
2. Click "New Task"
3. Select a project and fill details
4. Submit and verify

### Test 3: Check Dashboard
1. Go to Dashboard
2. Verify statistics load
3. Check charts render

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| `Connection refused` | Start MySQL: `net start MySQL80` |
| `Database doesn't exist` | Run schema.sql again |
| `Port 8080 in use` | Change in application.properties: `server.port=8081` |
| `Module not found` | Run: `mvn clean install` |

## 📋 What's Included

✅ Full Spring Boot backend with REST APIs
✅ MySQL database with proper schema
✅ Bootstrap responsive frontend
✅ Authentication system (ready for JWT)
✅ Project management CRUD
✅ Task management CRUD
✅ Dashboard with statistics
✅ Charts and analytics

## 🚀 Next Steps

After successful setup:

1. **Explore APIs** in `README.md` API Documentation section
2. **Add more projects/tasks** through UI
3. **Implement JWT** for production security
4. **Add email notifications** for task assignments
5. **Deploy** to production server

## 🎓 Learning Path

1. Understand project structure
2. Review entity relationships (User, Project, Task)
3. Explore repository interfaces
4. Study service layer logic
5. Test REST endpoints with Postman
6. Modify frontend styling
7. Add new features

## 📞 Need Help?

1. Check application logs in console
2. Review MySQL error logs
3. Verify all ports are available
4. Check firewall settings
5. Refer to main README.md for detailed documentation

---

**Time to production**: ~5 minutes ⚡
**Complexity**: Beginner-friendly ✓
**Status**: Production-ready with enhancements 🚀
