const mongoose = require("mongoose");
const User = require("../models/user");
const Role = require("../models/role");
const generateToken = require("../utils/generateToken");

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

const registerUser = async ({ name, email, password, role }) => {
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
  });

  const token = generateToken(user._id);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
    token,
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({
    email: email.toLowerCase().trim(),
  }).select("+password");

  if (!user) {
    throw createError("Invalid email or password", 401);
  }

  if (user.status !== "active") {
    throw createError("Your account is inactive", 403);
  }

  const isPasswordMatched = await user.matchPassword(password);

  if (!isPasswordMatched) {
    throw createError("Invalid email or password", 401);
  }

  const token = generateToken(user._id);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
    token,
  };
};

const logoutUser = () => {
  return {
    message: "Logged out successfully. Remove the JWT from the client.",
  };
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
};