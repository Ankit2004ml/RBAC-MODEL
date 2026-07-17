const {
  validateEmail,
  validatePassword,
} = require("./auth.validation");

const validStatuses = ["active", "inactive"];

const isValidObjectId = (value) => {
  return typeof value === "string" && /^[a-f\d]{24}$/i.test(value);
};

const validateUserFields = (userData, isUpdate = false) => {
  const errors = [];
  const allowedFields = ["name", "email", "password", "role", "status"];

  if (isUpdate) {
    const submittedFields = Object.keys(userData);

    if (submittedFields.length === 0) {
      errors.push("Provide at least one field to update");
    }

    submittedFields.forEach((field) => {
      if (!allowedFields.includes(field)) {
        errors.push(`Cannot update field: ${field}`);
      }
    });
  }

  if (
    userData.name !== undefined &&
    (typeof userData.name !== "string" || userData.name.trim().length < 2)
  ) {
    errors.push("Name must contain at least 2 characters");
  }

  if (userData.email !== undefined && !validateEmail(userData.email)) {
    errors.push("Please provide a valid email address");
  }

  if (
    userData.password !== undefined &&
    !validatePassword(userData.password)
  ) {
    errors.push("Password must contain at least 6 characters");
  }

  if (userData.role !== undefined && !isValidObjectId(userData.role)) {
    errors.push("Role must be a valid role ID");
  }

  if (
    userData.status !== undefined &&
    !validStatuses.includes(userData.status)
  ) {
    errors.push("Status must be either active or inactive");
  }

  return errors;
};

// Function: validateCreateUser
const validateCreateUser = (req, res, next) => {
  const errors = validateUserFields(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "User validation failed",
      errors,
    });
  }

  next();
};

// Function: validateUpdateUser
const validateUpdateUser = (req, res, next) => {
  const errors = validateUserFields(req.body, true);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "User validation failed",
      errors,
    });
  }

  next();
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
};