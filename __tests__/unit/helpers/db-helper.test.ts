import { connectTestDB, disconnectTestDB, clearTestDB } from '../helpers/db-helper';
import mongoose from 'mongoose';

/**
 * Test database helper utilities
 */

describe('Database Helper Utilities', () => {
  describe('connectTestDB', () => {
    it('should connect to in-memory MongoDB', async () => {
      await connectTestDB();

      expect(mongoose.connection.readyState).toBe(1); // 1 = connected

      await disconnectTestDB();
    }, 30000); // Increase timeout for MongoDB Memory Server
  });

  describe('clearTestDB', () => {
    beforeAll(async () => {
      await connectTestDB();
    });

    afterAll(async () => {
      await disconnectTestDB();
    });

    it('should clear all collections', async () => {
      // Create a test collection with data
      const TestModel = mongoose.model('Test', new mongoose.Schema({ name: String }));
      await TestModel.create({ name: 'test' });

      // Verify data exists
      let count = await TestModel.countDocuments();
      expect(count).toBe(1);

      // Clear database
      await clearTestDB();

      // Verify data is cleared
      count = await TestModel.countDocuments();
      expect(count).toBe(0);
    }, 30000);
  });
});
