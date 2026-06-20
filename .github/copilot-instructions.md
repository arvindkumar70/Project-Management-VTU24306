# This file contains workspace-specific custom instructions for GitHub Copilot

## Project Context
- **Project**: Task Management Portal
- **Type**: Full-Stack Web Application
- **Frontend**: React.js with responsive design
- **Backend**: Node.js/Express with MySQL
- **Architecture**: REST API with MVC pattern

## Code Style Guidelines

### JavaScript/React
- Use functional components with React hooks
- Use meaningful variable names (camelCase)
- Add comments for complex logic
- Keep components focused and reusable
- Use axios for API calls through services

### CSS
- Organize styles by component
- Use mobile-first responsive design
- Include dark mode support
- Use consistent color scheme and spacing

### Backend
- Use MVC architecture (Models, Controllers, Routes)
- Implement proper error handling
- Validate input on all endpoints
- Use connection pooling for database

## Project Structure Rules

```
frontend/
├── components/     # Reusable React components
├── pages/         # Page components (Dashboard, AddTask)
├── services/      # API service layer (taskService.js)
├── styles/        # Component-specific CSS files
└── public/        # Static assets

backend/
├── config/        # Configuration files (database, schema)
├── controllers/   # Business logic (TaskController)
├── models/        # Database models (Task model)
├── routes/        # API routes (tasks.js)
└── server.js      # Express app initialization
```

## API Response Format

All API responses should follow this format:
```json
{
  "success": true/false,
  "data": {},
  "message": "",
  "error": ""
}
```

## Validation Rules

- Task Title: Required, non-empty
- Description: Required, minimum 20 characters
- Status: One of ["Pending", "In Progress", "Completed"]

## Commit Message Guidelines

Use descriptive commit messages:
- `Initial project setup`
- `Implemented task CRUD APIs`
- `Added React Dashboard page`
- `Integrated frontend with backend`
- `Added dark mode toggle`
- `Updated API documentation`

## Common Tasks

### To add a new API endpoint:
1. Add route in `backend/routes/tasks.js`
2. Add controller method in `backend/controllers/TaskController.js`
3. Add model method in `backend/models/Task.js`
4. Update API documentation in README.md

### To add a new component:
1. Create component in `frontend/src/components/`
2. Create accompanying CSS in `frontend/src/styles/`
3. Import and use in appropriate page
4. Add PropTypes or TypeScript annotations

### To modify database schema:
1. Update `backend/config/schema.sql`
2. Add migration or manual update instructions to README

## Testing

- Run backend tests: `cd backend && npm test`
- Frontend components should be testable with React Testing Library
- All API endpoints should have test coverage

## Documentation

- Keep README.md updated with setup and API documentation
- Add comments to complex functions
- Document environment variables in .env.example
- Update CONTRIBUTING.md for new guidelines

## Performance Considerations

- Use connection pooling for database
- Implement proper indexes for frequently queried fields
- Use loading states in UI
- Implement pagination for large datasets (future enhancement)

## Security Best Practices

- Validate all input on frontend and backend
- Prevent SQL injection using parameterized queries
- Enable CORS carefully
- Use environment variables for sensitive data
- Implement input sanitization

## References

- React Documentation: https://react.dev
- Express.js Guide: https://expressjs.com
- MySQL Best Practices: https://dev.mysql.com
- RESTful API Best Practices: https://restfulapi.net
