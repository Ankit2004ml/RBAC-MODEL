const {
  createPermission,
  getPermissions,
  updatePermission,
} = require("../services/permission.service");

// Function: create
const create = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Permission name is required",
      });
    }

    const permission = await createPermission({
      name,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Permission created successfully",
      permission,
    });
  } catch (error) {
    next(error);
  }
};

// Function: getAll
const getAll = async (req, res, next) => {
  try {
    const permissions = await getPermissions();

    return res.status(200).json({
      success: true,
      count: permissions.length,
      permissions,
    });
  } catch (error) {
    next(error);
  }
};

// Function: update
const update = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const permission = await updatePermission(req.params.id, {
      name,
      description,
    });

    return res.status(200).json({
      success: true,
      message: "Permission updated successfully",
      permission,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getAll,
  update,
};