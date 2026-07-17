// Function: authorizeRoles
// Checks whether the logged-in user's role is allowed.
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "User authentication is required",
      });
    }

    const userRoleName = req.user.role.name;

    if (!allowedRoles.includes(userRoleName)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource",
      });
    }

    next();
  };
};

module.exports = {
  authorizeRoles,
};