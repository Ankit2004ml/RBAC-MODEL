// Function: validateEmail
const validateEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return (
    typeof email === "string" &&
    emailPattern.test(email.trim())
  );
};

// Function: validatePassword
const validatePassword = (password) => {
  return (
    typeof password === "string" &&
    password.length >= 6
  );
};

// Function: validateCredentials
// Middleware for validating email and password in request body.
const validateCredentials = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!validateEmail(email)) {
    errors.push("Please provide a valid email address");
  }

  if (!validatePassword(password)) {
    errors.push("Password must contain at least 6 characters");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

module.exports = {
  validateEmail,
  validatePassword,
  validateCredentials,
};