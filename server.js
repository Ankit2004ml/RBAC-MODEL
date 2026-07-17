const dns = require("dns");
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const {
  errorHandler,
} = require("./middlewares/error.middleware");

const app = express();
dns.setServers(["1.1.1.1", "8.8.8.8"]); // Fix for DNS resolution issues in some environments

// Connect to MongoDB
connectDB();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health-check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RBAC API is running",
  });
});

// Register feature routes here
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/users", require("./routes/userRoutes"));
// app.use("/api/roles", require("./routes/roleRoutes"));
// app.use("/api/permissions", require("./routes/permissionRoutes"));

// Unknown-route handler
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/roles", require("./routes/role.routes"));
app.use("/api/permissions", require("./routes/permission.routes"));
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});