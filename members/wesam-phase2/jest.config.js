'use strict';

// Test configuration (CI-04). Coverage thresholds enforce QO-05 / QR-04.
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js', '!src/server.js', '!src/store/mongoStore.js'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text-summary', 'lcov'],
  coverageThreshold: {
    global: { lines: 80, branches: 70 },
  },
};
