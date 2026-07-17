const express = require("express");

const {
  register,
  login,
} = require("../controllers/auth.controller");

const {
  validateRequest,
} = require("../middlewares/validate.middleware");

const {
  validateCredentials,
} = require("../validations/auth.validation");

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  validateRequest(["name", "email", "password", "role"]),
  validateCredentials,
  register
);

// POST /api/auth/login
router.post(
  "/login",
  validateRequest(["email", "password"]),
  validateCredentials,
  login
);

module.exports = router;