module.exports = {
  parser: 'babel-eslint',
  extends: [
    "react-app",
    "react-app/jest"
  ],
  rules: {
    complexity: ["error", 5]
  }
};
