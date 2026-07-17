const allowedRoles = ["Super Admin", "Admin", "User"];

const isValidObjectId = (value) => {
  return typeof value === "string" && /^[a-f\d]{24}$/i.test(value);
};

const validateRoleFields = (roleData, isUpdate = false) => {
  const errors = [];
  const allowedFields = ["name", "permissions"];

  if (isUpdate) {
    const submittedFields = Object.keys(roleData);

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
    roleData.name !== undefined &&
    !allowedRoles.includes(roleData.name.trim())
  ) {
    errors.push(
      "Role name must be Super Admin, Admin, or User"
    );
  }

  if (roleData.permissions !== undefined) {
    if (!Array.isArray(roleData.permissions)) {
      errors.push("Permissions must be an array of permission IDs");
    } else if (
      !roleData.permissions.every(isValidObjectId)
    ) {
      errors.push("Each permission must be a valid permission ID");
    }
  }

  return errors;
};

// Function: validateCreateRole
const validateCreateRole = (req, res, next) => {
  const errors = validateRoleFields(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Role validation failed",
      errors,
    });
  }

  next();
};

// Function: validateUpdateRole
const validateUpdateRole = (req, res, next) => {
  const errors = validateRoleFields(req.body, true);

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Role validation failed",
      errors,
    });
  }

  next();
};

module.exports = {
  validateCreateRole,
  validateUpdateRole,
};