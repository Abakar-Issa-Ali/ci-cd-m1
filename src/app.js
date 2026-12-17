const express = require("express");
const app = express();

function addition(a, b) {
  return a + b;
}

app.get("/", (req, res) => {
  res.json({
    message: "Bonjour depuis le projet CI/CD M1 !",
    env: process.env.APP_ENV || "dev",           // dev ou prod (choisi par Docker)
    version: process.env.APP_VERSION || "local",
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = { app, addition };