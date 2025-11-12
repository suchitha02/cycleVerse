// Test setup file
const mongoose = require("mongoose");

// Mock mongoose connection
jest.mock("mongoose", () => ({
  connect: jest.fn().mockResolvedValue({}),
  connection: {
    host: "localhost",
  },
  model: jest.fn(),
  Schema: jest.fn(() => ({
    index: jest.fn(),
    pre: jest.fn(),
    methods: {},
    statics: {},
    virtual: jest.fn(() => ({
      ref: jest.fn(),
      localField: jest.fn(),
      foreignField: jest.fn(),
      match: jest.fn(),
    })),
  })),
  Types: {
    ObjectId: jest.fn(),
  },
}));

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Set test environment variables
process.env.NODE_ENV = "test";
process.env.MONGODB_URI = "mongodb://localhost:27017/bike-builder-test";

// Global test timeout
jest.setTimeout(30000);
