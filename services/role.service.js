const Role = require("../models/role");

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Function: createRole
const createRole = async ({ name, permissions = [] }) => {
  const existingRole = await Role.findOne({
    name: name.trim(),
  });

  if (existingRole) {
    throw createError("Role already exists", 409);
  }

  const role = await Role.create({
    name: name.trim(),
    permissions,
  });

  await role.populate("permissions", "name description");

  return role;
};

// Function: getRoles
const getRoles = async () => {
  return Role.find()
    .populate("permissions", "name description")
    .sort({ createdAt: -1 });
};

// Function: updateRole
const updateRole = async (roleId, { name, permissions }) => {
  const role = await Role.findById(roleId);

  if (!role) {
    throw createError("Role not found", 404);
  }

  if (name !== undefined) {
    const existingRole = await Role.findOne({
      name: name.trim(),
      _id: { $ne: roleId },
    });

    if (existingRole) {
      throw createError("Another role already uses this name", 409);
    }

    role.name = name.trim();
  }

  if (permissions !== undefined) {
    role.permissions = permissions;
  }

  await role.save();

  await role.populate("permissions", "name description");

  return role;
};

// Function: deleteRole
const deleteRole = async (roleId) => {
  const role = await Role.findByIdAndDelete(roleId);

  if (!role) {
    throw createError("Role not found", 404);
  }

  return {
    message: "Role deleted successfully",
  };
};

module.exports = {
  createRole,
  getRoles,
  updateRole,
  deleteRole,
};