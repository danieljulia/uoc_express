import { describe, it, expect, beforeEach, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../app.js';
import Movie from '../../models/Movie.js';
import Genre from '../../models/Genre.js';
import Artist from '../../models/Artist.js';
import User from '../../models/User.js';
import jwt from 'jsonwebtoken';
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

describe('Movies Endpoints', () => {
  let adminToken;
  let userToken;
  let testUser;
  let testAdmin;
  let testGenre;
  let testArtist;
  let testMovie;

  beforeEach(async () => {
    // Limpiar colecciones
    await Movie.deleteMany({});
    await User.deleteMany({});
    await Genre.deleteMany({});
    await Artist.deleteMany({});

    // Crear admin
    testAdmin = await User.create({
      username: 'testadmin',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin'
    });
    adminToken = jwt.sign({ userId: testAdmin._id }, process.env.JWT_SECRET || 'test_secret', { expiresIn: '7d' });

    // Crear usuario
    testUser = await User.create({
      username: 'testuser',
      email: 'user@test.com',
      password: 'user123',
      role: 'user'
    });
    userToken = jwt.sign({ userId: testUser._id }, process.env.JWT_SECRET || 'test_secret', { expiresIn: '7d' });

    // Crear género
    testGenre = await Genre.create({ name: 'Action' });

    // Crear artista
    testArtist = await Artist.create({
      name: 'Test Director',
      roles: ['director']
    });

    // Crear película
    testMovie = await Movie.create({
      title: 'Test Movie',
      type: 'movie',
      synopsis: 'A test movie',
      releaseYear: 2020,
      duration: 120,
      genres: [testGenre._id],
      originalLanguage: 'English',
      directors: [testArtist._id],
      published: true,
      featured: true,
      createdBy: testUser._id
    });
  });

  describe('GET /api/movies', () => {
    it('should get all published movies', async () => {
      const response = await request(app)
        .get('/api/movies')
        .expect(200);

      expect(response.body.movies).toBeDefined();
      expect(Array.isArray(response.body.movies)).toBe(true);
    });

    it('should filter movies by type', async () => {
      const response = await request(app)
        .get('/api/movies?type=movie')
        .expect(200);

      response.body.movies.forEach(movie => {
        expect(movie.type).toBe('movie');
      });
    });

    it('should filter movies by year', async () => {
      const response = await request(app)
        .get('/api/movies?year=2020')
        .expect(200);

      response.body.movies.forEach(movie => {
        expect(movie.releaseYear).toBe(2020);
      });
    });
  });

  describe('GET /api/movies/featured', () => {
    it('should get featured movies', async () => {
      const response = await request(app)
        .get('/api/movies/featured')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      response.body.forEach(movie => {
        expect(movie.featured).toBe(true);
        expect(movie.published).toBe(true);
      });
    });
  });

  describe('GET /api/movies/:id', () => {
    it('should get movie by id', async () => {
      const response = await request(app)
        .get(`/api/movies/${testMovie._id}`)
        .expect(200);

      expect(response.body.title).toBe('Test Movie');
      expect(response.body._id.toString()).toBe(testMovie._id.toString());
    });

    it('should return 404 for non-existent movie', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      await request(app)
        .get(`/api/movies/${fakeId}`)
        .expect(404);
    });
  });

  describe('GET /api/movies/:id/similar', () => {
    it('should get similar movies', async () => {
      const response = await request(app)
        .get(`/api/movies/${testMovie._id}/similar`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /api/movies', () => {
    it('should create a new movie (authenticated user)', async () => {
      const newMovie = {
        title: 'New Test Movie',
        type: 'movie',
        synopsis: 'A new test movie',
        year: 2023,
        duration: 100,
        genres: [testGenre._id.toString()],
        language: 'English',
        tags: ['test'],
        directors: [testArtist._id.toString()],
        writers: [],
        cast: [],
        poster: 'https://example.com/poster.jpg',
        trailer: 'https://example.com/trailer'
      };

      const response = await request(app)
        .post('/api/movies')
        .set('Authorization', `Bearer ${userToken}`)
        .send(newMovie)
        .expect(201);

      expect(response.body.title).toBe('New Test Movie');
      expect(response.body.createdBy.toString()).toBe(testUser._id.toString());
    });

    it('should require authentication', async () => {
      await request(app)
        .post('/api/movies')
        .send({ title: 'Unauthorized' })
        .expect(401);
    });
  });

  describe('PUT /api/movies/:id', () => {
    it('should update movie (authenticated user)', async () => {
      const response = await request(app)
        .put(`/api/movies/${testMovie._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ title: 'Updated Movie' })
        .expect(200);

      expect(response.body.title).toBe('Updated Movie');
    });

    it('should require authentication', async () => {
      await request(app)
        .put(`/api/movies/${testMovie._id}`)
        .send({ title: 'Unauthorized' })
        .expect(401);
    });
  });

  describe('PATCH /api/movies/:id/status', () => {
    it('should update movie status (admin only)', async () => {
      const response = await request(app)
        .patch(`/api/movies/${testMovie._id}/status`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ published: false, featured: false })
        .expect(200);

      expect(response.body.published).toBe(false);
      expect(response.body.featured).toBe(false);
    });

    it('should require admin role', async () => {
      await request(app)
        .patch(`/api/movies/${testMovie._id}/status`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ published: false })
        .expect(403);
    });
  });

  describe('DELETE /api/movies/:id', () => {
    it('should delete movie (admin only)', async () => {
      const movieToDelete = await Movie.create({
        title: 'Movie to Delete',
        type: 'movie',
        synopsis: 'Will be deleted',
        releaseYear: 2023,
        duration: 90,
        genres: [testGenre._id],
        originalLanguage: 'English',
        published: true,
        createdBy: testUser._id
      });

      await request(app)
        .delete(`/api/movies/${movieToDelete._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      const deleted = await Movie.findById(movieToDelete._id);
      expect(deleted).toBeNull();
    });

    it('should require admin role', async () => {
      await request(app)
        .delete(`/api/movies/${testMovie._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(403);
    });
  });
});

