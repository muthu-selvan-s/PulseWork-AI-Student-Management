import mongoose from "mongoose";

// Connect to MongoDB test database
export const connectTestDB = async () => {
  const mongoURI =
    process.env.TEST_MONGO_URI || "mongodb://127.0.0.1:27017";

  await mongoose.connect(mongoURI, {
    dbName: "pulsework_test",
    serverSelectionTimeoutMS: 10000
  });

  console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
  await mongoose.connection.dropDatabase();
};

// Disconnect after all tests
export const closeTestDB = async () => {
  await mongoose.disconnect();
  console.log("Test database disconnected");
};