const mongoose = require("mongoose");
const User = require("../models/user");
const Role = require("../models/role");

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const resolveRoleId = async (roleInput) => {
  if (!roleInput) {
    throw createError("Role is required", 400);
  }

  if (mongoose.Types.ObjectId.isValid(roleInput)) {
    return roleInput;
  }

  const roleNameMap = {
    super_admin: "Super Admin",
    admin: "Admin",
    user: "User",
  };

  const normalizedRoleName =
    roleNameMap[String(roleInput).toLowerCase()] || roleInput;

  const role = await Role.findOne({ name: normalizedRoleName });

  if (!role) {
    throw createError(`Role "${roleInput}" not found`, 400);
  }

  return role._id;
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const createUser = async ({ name, email, password, role, status }) => {
  const existingUser = await User.findOne({
    email: email.toLowerCase().trim(),
  });

  if (existingUser) {
    throw createError("User already exists with this email", 409);
  }

  const roleId = await resolveRoleId(role);

  const user = await User.create({
    name,
    email,
    password,
    role: roleId,
    status: status || "active",
  });

  return formatUser(user);
};

const getUsers = async () => {
  const users = await User.find()
    .populate("role", "name")
    .sort({ createdAt: -1 });

  return users.map(formatUser);
};

const getUserById = async (userId) => {
  const user = await User.findById(userId).populate("role", "name");

  if (!user) {
    throw createError("User not found", 404);
  }

  return formatUser(user);
};

const updateUser = async (userId, updateData) => {
  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw createError("User not found", 404);
  }

  const allowedFields = ["name", "email", "password", "role", "status"];

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      user[field] =
        field === "email"
          ? updateData[field].toLowerCase().trim()
          : updateData[field];
    }
  });

  if (updateData.role) {
    user.role = await resolveRoleId(updateData.role);
  }

  await user.save();

  await user.populate("role", "name");

  return formatUser(user);
};

const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw createError("User not found", 404);
  }

  return {
    message: "User deleted successfully",
  };
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};