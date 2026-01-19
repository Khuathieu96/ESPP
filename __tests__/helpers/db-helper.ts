import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: MongoMemoryServer | null = null;

/**
 * Connect to in-memory MongoDB instance for testing
 */
export async function connectTestDB() {
  try {
    // Close any existing connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    // Create new in-memory server
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    // Connect to in-memory database
    await mongoose.connect(uri);

    console.log('✓ Connected to test database');
  } catch (error) {
    console.error('Failed to connect to test database:', error);
    throw error;
  }
}

/**
 * Disconnect from MongoDB and stop the server
 */
export async function disconnectTestDB() {
  try {
    // Disconnect mongoose
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    // Stop in-memory server
    if (mongoServer) {
      await mongoServer.stop();
      mongoServer = null;
    }

    console.log('✓ Disconnected from test database');
  } catch (error) {
    console.error('Failed to disconnect from test database:', error);
    throw error;
  }
}

/**
 * Clear all collections in the test database
 * Call this in afterEach() to ensure test isolation
 */
export async function clearTestDB() {
  try {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
      await collections[key].deleteMany({});
    }

    // Optional: Log for debugging
    // console.log('✓ Cleared test database');
  } catch (error) {
    console.error('Failed to clear test database:', error);
    throw error;
  }
}

/**
 * Drop all collections (more thorough cleanup)
 * Use this when you need to reset database schema/indexes
 */
export async function dropTestDB() {
  try {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
      await collections[key].drop();
    }

    console.log('✓ Dropped all collections');
  } catch (error) {
    console.error('Failed to drop collections:', error);
    throw error;
  }
}
