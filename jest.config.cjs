module.exports = {
  testEnvironment: "jsdom",
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  testMatch: ["**/__tests__/**/*.test.js"],
  setupFilesAfterEnv: ["@testing-library/jest-dom"]
};
