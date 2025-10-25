const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');

// Import routes
const announcementRoutes = require('../src/routes/announcements');
const quizRoutes = require('../src/routes/quizzes');

// Create test app
const app = express();
app.use(express.json());
app.use('/api/announcements', announcementRoutes);
app.use('/api/quizzes', quizRoutes);

// Mock MongoDB connection for testing
jest.mock('mongoose', () => ({
  connect: jest.fn(),
  connection: {
    readyState: 1
  }
}));

describe('CRUD Operations Tests', () => {
  describe('Announcements CRUD', () => {
    test('GET /api/announcements should return announcements list', async () => {
      const response = await request(app)
        .get('/api/announcements')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('announcements');
      expect(response.body.data).toHaveProperty('pagination');
    });

    test('POST /api/announcements should create a new announcement', async () => {
      const announcementData = {
        title: 'Test Announcement',
        content: 'This is a test announcement content',
        author: 'Test Author',
        semester: 'Fall 2024',
        academicYear: '2024-2025',
        priority: 'medium',
        category: 'general'
      };

      const response = await request(app)
        .post('/api/announcements')
        .send(announcementData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.message).toBe('Announcement created successfully');
      expect(response.body.data).toHaveProperty('announcement');
    });

    test('POST /api/announcements should validate required fields', async () => {
      const invalidData = {
        title: '', // Empty title should fail validation
        content: 'Test content'
      };

      const response = await request(app)
        .post('/api/announcements')
        .send(invalidData)
        .expect(400);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Validation failed');
    });

    test('GET /api/announcements/urgent should return urgent announcements', async () => {
      const response = await request(app)
        .get('/api/announcements/urgent')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('announcements');
    });

    test('GET /api/announcements/categories should return categories', async () => {
      const response = await request(app)
        .get('/api/announcements/categories')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('categories');
    });
  });

  describe('Quizzes CRUD', () => {
    test('GET /api/quizzes should return quizzes list', async () => {
      const response = await request(app)
        .get('/api/quizzes')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('quizzes');
      expect(response.body.data).toHaveProperty('pagination');
    });

    test('POST /api/quizzes should create a new quiz', async () => {
      const quizData = {
        title: 'Test Quiz',
        description: 'This is a test quiz',
        instructor: 'Test Instructor',
        course: 'Test Course',
        courseCode: 'TEST101',
        semester: 'Fall 2024',
        academicYear: '2024-2025',
        duration: 60,
        totalPoints: 100,
        passingScore: 60,
        questions: [
          {
            questionText: 'What is 2+2?',
            questionType: 'multiple-choice',
            points: 10,
            options: [
              { text: '3', isCorrect: false },
              { text: '4', isCorrect: true },
              { text: '5', isCorrect: false }
            ]
          }
        ],
        scheduledStart: '2024-12-01T10:00:00Z',
        scheduledEnd: '2024-12-01T11:00:00Z',
        timeLimit: 60
      };

      const response = await request(app)
        .post('/api/quizzes')
        .send(quizData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.message).toBe('Quiz created successfully');
      expect(response.body.data).toHaveProperty('quiz');
    });

    test('POST /api/quizzes should validate required fields', async () => {
      const invalidData = {
        title: '', // Empty title should fail validation
        description: 'Test description'
      };

      const response = await request(app)
        .post('/api/quizzes')
        .send(invalidData)
        .expect(400);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Validation failed');
    });

    test('GET /api/quizzes/upcoming should return upcoming quizzes', async () => {
      const response = await request(app)
        .get('/api/quizzes/upcoming')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('quizzes');
    });

    test('GET /api/quizzes/active should return active quizzes', async () => {
      const response = await request(app)
        .get('/api/quizzes/active')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('quizzes');
    });

    test('GET /api/quizzes/types should return quiz types', async () => {
      const response = await request(app)
        .get('/api/quizzes/types')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('types');
    });

    test('GET /api/quizzes/difficulties should return difficulties', async () => {
      const response = await request(app)
        .get('/api/quizzes/difficulties')
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('difficulties');
    });
  });

  describe('Error Handling', () => {
    test('GET /api/announcements/invalid-id should return 400 for invalid ID', async () => {
      const response = await request(app)
        .get('/api/announcements/invalid-id')
        .expect(400);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Validation failed');
    });

    test('GET /api/quizzes/invalid-id should return 400 for invalid ID', async () => {
      const response = await request(app)
        .get('/api/quizzes/invalid-id')
        .expect(400);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Validation failed');
    });
  });
});

// Test data validation
describe('Data Validation Tests', () => {
  test('Announcement validation should reject invalid priority', async () => {
    const invalidData = {
      title: 'Test',
      content: 'Test content',
      author: 'Test Author',
      semester: 'Fall 2024',
      academicYear: '2024-2025',
      priority: 'invalid-priority' // Invalid priority
    };

    const response = await request(app)
      .post('/api/announcements')
      .send(invalidData)
      .expect(400);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Validation failed');
  });

  test('Quiz validation should reject invalid difficulty', async () => {
    const invalidData = {
      title: 'Test Quiz',
      description: 'Test description',
      instructor: 'Test Instructor',
      course: 'Test Course',
      courseCode: 'TEST101',
      semester: 'Fall 2024',
      academicYear: '2024-2025',
      duration: 60,
      totalPoints: 100,
      passingScore: 60,
      difficulty: 'invalid-difficulty', // Invalid difficulty
      questions: [],
      scheduledStart: '2024-12-01T10:00:00Z',
      scheduledEnd: '2024-12-01T11:00:00Z',
      timeLimit: 60
    };

    const response = await request(app)
      .post('/api/quizzes')
      .send(invalidData)
      .expect(400);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Validation failed');
  });

  test('Quiz validation should reject passing score > total points', async () => {
    const invalidData = {
      title: 'Test Quiz',
      description: 'Test description',
      instructor: 'Test Instructor',
      course: 'Test Course',
      courseCode: 'TEST101',
      semester: 'Fall 2024',
      academicYear: '2024-2025',
      duration: 60,
      totalPoints: 100,
      passingScore: 150, // Passing score > total points
      questions: [],
      scheduledStart: '2024-12-01T10:00:00Z',
      scheduledEnd: '2024-12-01T11:00:00Z',
      timeLimit: 60
    };

    const response = await request(app)
      .post('/api/quizzes')
      .send(invalidData)
      .expect(400);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toBe('Passing score cannot exceed total points');
  });
});
