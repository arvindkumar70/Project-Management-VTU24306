const request = require('supertest');
const app = require('../server');

describe('Task API Endpoints', () => {
  let taskId;

  // Test GET all tasks
  describe('GET /api/tasks', () => {
    it('should return all tasks', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body).toHaveProperty('count');
    });
  });

  // Test POST create task
  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const newTask = {
        title: 'Test Task',
        description: 'This is a test task with sufficient description',
        status: 'Pending'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(newTask)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task created successfully');
      expect(response.body.data).toHaveProperty('id');
      
      taskId = response.body.data.id;
    });

    it('should reject task with empty title', async () => {
      const invalidTask = {
        title: '',
        description: 'This is a test task with sufficient description',
        status: 'Pending'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(invalidTask)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title');
    });

    it('should reject task with short description', async () => {
      const invalidTask = {
        title: 'Test Task',
        description: 'Short desc',
        status: 'Pending'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(invalidTask)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Description');
    });

    it('should reject task with invalid status', async () => {
      const invalidTask = {
        title: 'Test Task',
        description: 'This is a test task with sufficient description',
        status: 'InvalidStatus'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(invalidTask)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Invalid status');
    });
  });

  // Test GET task by ID
  describe('GET /api/tasks/:id', () => {
    it('should return a task by ID', async () => {
      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.id).toBe(taskId);
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .get('/api/tasks/99999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('not found');
    });
  });

  // Test PUT update task
  describe('PUT /api/tasks/:id', () => {
    it('should update task status', async () => {
      const response = await request(app)
        .put(`/api/tasks/${taskId}`)
        .send({ status: 'Completed' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('updated successfully');
      expect(response.body.data.status).toBe('Completed');
    });

    it('should reject invalid status', async () => {
      const response = await request(app)
        .put(`/api/tasks/${taskId}`)
        .send({ status: 'InvalidStatus' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Invalid status');
    });
  });

  // Test DELETE task
  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('deleted successfully');
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .delete('/api/tasks/99999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('not found');
    });
  });

  // Test GET tasks by status
  describe('GET /api/tasks/filter?status=Pending', () => {
    it('should return tasks filtered by status', async () => {
      const response = await request(app)
        .get('/api/tasks/filter')
        .query({ status: 'Pending' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should reject missing status parameter', async () => {
      const response = await request(app)
        .get('/api/tasks/filter')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  // Test health check
  describe('GET /api/health', () => {
    it('should return server health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body.message).toBe('Server is running');
    });
  });
});
