const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Главный endpoint
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Node.js приложение успешно работает!",
    timestamp: new Date().toISOString(),
    status: "success",
    environment: process.env.NODE_ENV || "development",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString(),
  });
});

// Info endpoint
app.get("/info", (req, res) => {
  res.json({
    app: "My Node App",
    version: "1.0.0",
    author: "Paha1985",
    description: "Демонстрационное приложение для развертывания",
  });
});

// Users endpoint
app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Алексей", role: "admin" },
    { id: 2, name: "Мария", role: "user" },
    { id: 3, name: "Иван", role: "user" },
  ];
  res.json({ users });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
});
