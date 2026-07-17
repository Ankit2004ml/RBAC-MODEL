const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../services/user.service");

// Function: create
const create = async (req, res, next) => {
  try {
    const { name, email, password, role, status } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password, and role are required",
      });
    }

    const user = await createUser({
      name,
      email,
      password,
      role,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

 // Function: getAll
const getAll = async (req, res, next) => {
  try {
    const users = await getUsers();

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};


// Function: getById
const getById = async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Function: update
const update = async (req, res, next) => {
  try {
    const user = await updateUser(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Function: remove
const remove = async (req, res, next) => {
  try {
    const result = await deleteUser(req.params.id);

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
  getById,
  update,
  remove,
};