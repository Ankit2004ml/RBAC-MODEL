const jwt = require("jsonwebtoken");

// Function: generateToken
// Creates a JWT containing the user's MongoDB ID.
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    }
  );
};

module.exports = generateToken;