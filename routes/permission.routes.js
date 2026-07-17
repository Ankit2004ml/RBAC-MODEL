const express = require("express");

const {
  create,
  getAll,
} = require("../controllers/permission.controller");

const router = express.Router();

// API: POST /api/permissions
router.post("/", create);

// API: GET /api/permissions
router.get("/", getAll);

module.exports = router;