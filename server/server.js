import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(helmet({
  crossOriginResourcePolicy: { policy: "same-origin" }
}));

const allowedOrigins = (process.env.ALLOWED_ORIGIN || "")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error("Origen no autorizado."));
  }
}));

app.use(express.json({ limit: "1mb" }));

app.use(express.static(
  path.join(__dirname, "../public")
));

app.get("/api/health", (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  res.json({
    name: "ChatBlox IA PRO",
    status: "online",
    apiConfigured: Boolean(apiKey),
    keyLength: apiKey?.length || 0
  });
});

app.use("/api/chat", chatRoutes);

app.get("*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../public/index.html")
  );
});

app.listen(PORT, () => {
  console.log(`ChatBlox IA: servidor iniciado en puerto ${PORT}`);
});
