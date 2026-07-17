const Permission = require("../models/permission");

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Function: createPermission
const createPermission = async ({ name, description }) => {
  const existingPermission = await Permission.findOne({
    name: name.trim(),
  });

  if (existingPermission) {
    throw createError("Permission already exists", 409);
  }

  const permission = await Permission.create({
    name: name.trim(),
    description,
  });

  return permission;
};

// Function: getPermissions
const getPermissions = async () => {
  return Permission.find().sort({ createdAt: -1 });
};

// Function: updatePermission
const updatePermission = async (permissionId, { name, description }) => {
  const permission = await Permission.findById(permissionId);

  if (!permission) {
    throw createError("Permission not found", 404);
  }

  if (name !== undefined) {
    const existingPermission = await Permission.findOne({
      name: name.trim(),
      _id: { $ne: permissionId },
    });

    if (existingPermission) {
      throw createError(
        "Another permission already uses this name",
        409
      );
    }

    permission.name = name.trim();
  }

  if (description !== undefined) {
    permission.description = description;
  }

  await permission.save();

  return permission;
};

module.exports = {
  createPermission,
  getPermissions,
  updatePermission,
};