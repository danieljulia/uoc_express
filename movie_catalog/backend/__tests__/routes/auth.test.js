import { describe, it, expect, beforeEach, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../app.js';
import User from '../../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/movies_catalog_test';

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(MONGODB_URI);
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});

describe('Auth Endpoints', () => {
  beforeEach(async () => {
    // Limpiar usuarios antes de cada test
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'newuser',
          email: 'newuser@test.com',
          password: 'password123'
        })
        .expect(201);

      expect(response.body.token).toBeDefined();
      expect(response.body.user.username).toBe('newuser');
      expect(response.body.user.email).toBe('newuser@test.com');
    });

    it('should not register duplicate email', async () => {
      // Limpiar primero
      await User.deleteMany({});
      
      await User.create({
        username: 'existing',
        email: 'existing@test.com',
        password: 'password123'
      });

      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'newuser',
          email: 'existing@test.com',
          password: 'password123'
        })
        .expect(400);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // Asegurar limpieza antes de crear
      await User.deleteMany({});
      
      await User.create({
        username: 'testuser',
        email: 'test@test.com',
        password: 'password123'
      });
    });

    it('should login with valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@test.com',
          password: 'password123'
        })
        .expect(200);

      expect(response.body.token).toBeDefined();
      expect(response.body.user.email).toBe('test@test.com');
    });

    it('should not login with invalid credentials', async () => {
      await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@test.com',
          password: 'wrongpassword'
        })
        .expect(401);
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should require authentication', async () => {
      await request(app)
        .post('/api/auth/logout')
        .expect(401);
    });
  });
});

