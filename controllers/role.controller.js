const {
  createRole,
  getRoles,
  updateRole,
  deleteRole,
} = require("../services/role.service");

// Function: create
const create = async (req, res, next) => {
  try {
    const { name, permissions } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Role name is required",
      });
    }

    const role = await createRole({
      name,
      permissions,
    });

    return res.status(201).json({
      success: true,
      message: "Role created successfully",
      role,
    });
  } catch (error) {
    next(error);
  }
};

// Function: getAll
const getAll = async (req, res, next) => {
  try {
    const roles = await getRoles();

    return res.status(200).json({
      success: true,
      count: roles.length,
      roles,
    });
  } catch (error) {
    next(error);
  }
};

// Function: update
const update = async (req, res, next) => {
  try {
    const { name, permissions } = req.body;

    const role = await updateRole(req.params.id, {
      name,
      permissions,
    });

    return res.status(200).json({
      success: true,
      message: "Role updated successfully",
      role,
    });
  } catch (error) {
    next(error);
  }
};

// Function: remove
const remove = async (req, res, next) => {
  try {
    const result = await deleteRole(req.params.id);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getAll,
  update,
  remove,
};