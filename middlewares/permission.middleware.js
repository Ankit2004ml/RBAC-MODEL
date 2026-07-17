// Function: authorizePermissions
// Checks whether the logged-in user has the required permission.
const authorizePermissions = (...requiredPermissions) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "User authentication is required",
      });
    }

    // Super Admin can access every protected permission route.
    if (req.user.role.name === "Super Admin") {
      return next();
    }

    const userPermissions = (req.user.role.permissions || []).map(
      (permission) => permission.name
    );

    const hasPermission = requiredPermissions.every((permission) =>
      userPermissions.includes(permission)
    );

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        message: "You do not have the required permission",
      });
    }

    next();
  };
};

module.exports = {
  authorizePermissions,
};