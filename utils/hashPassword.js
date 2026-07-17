const bcrypt = require("bcryptjs");

// Function: hashPassword
// Use when registering or creating a user.
const hashPassword = async (plainPassword) => {
  const saltRounds = 10;
  return bcrypt.hash(plainPassword, saltRounds);
};

// Function: comparePassword
// Use during login to verify the entered password.
const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};

module.exports = {
  hashPassword,
  comparePassword,
};