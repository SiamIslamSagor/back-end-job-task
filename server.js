import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config/index.js";

// ES modules __dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = config.server.port;

// basic middleware setup
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
import analysisRouter from "./routes/analysis.js";
app.use("/api/analysis", analysisRouter);

import elevenLabsRouter from "./routes/elevenlabs.js";
app.use("/api/elevenlabs", elevenLabsRouter);

// quick health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Job Task API is running" });
});

// catch-all error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({
    error: "Something went wrong!",
    message: err.message,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// for local development
// if (process.env.NODE_ENV !== "production") {
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//     console.log(`Health check: http://localhost:${PORT}/health`);
//   });
// }

export default app;
