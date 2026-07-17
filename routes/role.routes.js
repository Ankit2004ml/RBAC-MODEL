const express = require("express");

const {
  create,
  getAll,
  update,
  remove,
} = require("../controllers/role.controller");

const {
  validateCreateRole,
  validateUpdateRole,
} = require("../validations/role.validation");

const router = express.Router();

// API: POST /api/roles
router.post("/", validateCreateRole, create);


// API: GET /api/roles
router.get("/", getAll);

// API: PUT /api/roles/:id
router.put("/:id", validateUpdateRole, update);

// API: DELETE /api/roles/:id
router.delete("/:id", remove);

module.exports = router;