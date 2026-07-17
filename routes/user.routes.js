const express = require("express");

const {
  create,
  getAll,
  getById,
  update,
  remove,
} = require("../controllers/user.controller");

const {
  validateRequest,
} = require("../middlewares/validate.middleware");

const {
  validateCreateUser,
  validateUpdateUser,
} = require("../validations/user.validation");

const router = express.Router();

// GET /api/users
router.get("/", getAll);

// GET /api/users/:id
router.get("/:id", getById);

// POST /api/users
router.post(
  "/",
  validateRequest(["name", "email", "password", "role"]),
  validateCreateUser,
  create
);

// PUT /api/users/:id
router.put("/:id", validateUpdateUser, update);

// DELETE /api/users/:id
router.delete("/:id", remove);

module.exports = router;